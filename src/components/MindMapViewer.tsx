'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { BranchMeta, CourseData, DrawerTab, MindMapNode } from '@/types/course';
import { usePreferences } from '@/components/PreferencesProvider';
import { UI_STRINGS } from '@/lib/i18n';
import { getMasteryStorageKey } from '@/data/courses';
import { getStoredStringArray, setStoredStringArray } from '@/lib/storage';
import { normalizeSearchText } from '@/lib/text';
import { computeTreeLayout, H_GAP, indexCourseTree } from '@/lib/tree';

interface MindMapViewerProps {
  course: CourseData;
}

const MASTERY_EVENT = 'kuliah-mastery-change';

function subscribeMastery(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(MASTERY_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(MASTERY_EVENT, callback);
  };
}

export function MindMapViewer({ course }: MindMapViewerProps) {
  const { lang, setLang, isDark, toggleTheme } = usePreferences();
  const t = UI_STRINGS[lang];

  // Index tree once per course
  const { nodeMap, parentMap, flatNodes, indexedNodes } = useMemo(
    () => indexCourseTree(course.tree),
    [course.tree]
  );

  const branchMap = useMemo(() => {
    const map = new Map<string, BranchMeta>();
    for (const b of course.branches) map.set(b.id, b);
    return map;
  }, [course.branches]);

  const initialExpanded = useMemo(() => {
    const ids = new Set<string>([course.tree.id]);
    course.tree.children?.forEach((c) => ids.add(c.id));
    return ids;
  }, [course.tree]);

  // Core viewer state
  const [expandedIds, setExpandedIds] = useState<Set<string>>(initialExpanded);
  const masteryStorageKey = getMasteryStorageKey(course.slug);
  const masteryJson = useSyncExternalStore(
    subscribeMastery,
    () => JSON.stringify(getStoredStringArray(masteryStorageKey)),
    () => '[]'
  );
  const masteredIds = useMemo(
    () => new Set<string>(JSON.parse(masteryJson) as string[]),
    [masteryJson]
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<DrawerTab>(lang === 'ar' ? 'ar' : 'all');
  const [showBilingualSub, setShowBilingualSub] = useState<boolean>(lang === 'id');
  const [isOutlineMode, setIsOutlineMode] = useState<boolean>(false);

  // Search state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);

  // Header dynamic height (ResizeObserver -> prevents drawer/canvas clipping on tablet!)
  const headerRef = useRef<HTMLElement | null>(null);
  const [headerHeight, setHeaderHeight] = useState<number>(64);

  // Canvas pan/zoom state
  const canvasRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const drawerBodyRef = useRef<HTMLDivElement | null>(null);

  const [transform, setTransform] = useState<{ x: number; y: number; scale: number }>({
    x: 40,
    y: 40,
    scale: 0.88,
  });
  const transformRef = useRef(transform);
  useEffect(() => {
    transformRef.current = transform;
  }, [transform]);

  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
  }>({ active: false, startX: 0, startY: 0 });

  const pinchRef = useRef<{
    active: boolean;
    startDist: number;
    startScale: number;
    midX: number;
    midY: number;
    startX: number;
    startY: number;
  }>({
    active: false,
    startDist: 0,
    startScale: 1,
    midX: 0,
    midY: 0,
    startX: 0,
    startY: 0,
  });

  // Sync default subtitle & tab when language changes
  const handleSwitchLang = (nextLang: 'ar' | 'id') => {
    setLang(nextLang);
    setShowBilingualSub(nextLang === 'id');
    setActiveTab(nextLang === 'ar' ? 'ar' : 'all');
  };

  // Measure header height dynamically via ResizeObserver
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => setHeaderHeight(Math.ceil(el.getBoundingClientRect().height));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Compute non-overlapping RTL layout
  const layout = useMemo(
    () => computeTreeLayout(course.tree, expandedIds, showBilingualSub, masteredIds),
    [course.tree, expandedIds, showBilingualSub, masteredIds]
  );

  // Search results (normalized Arabic + stripped HTML + includes arSummary)
  const searchMatches = useMemo(() => {
    const q = normalizeSearchText(searchQuery);
    if (!q) return [];
    return indexedNodes
      .filter((item) => item.searchHaystack.includes(q))
      .map((item) => item.node);
  }, [indexedNodes, searchQuery]);

  const searchMatchIds = useMemo(
    () => new Set(searchMatches.map((m) => m.id)),
    [searchMatches]
  );

  const expandPathTo = useCallback(
    (nodeId: string, baseSet?: Set<string>) => {
      const next = new Set(baseSet ?? expandedIds);
      let curr = parentMap.get(nodeId);
      while (curr) {
        next.add(curr);
        curr = parentMap.get(curr);
      }
      return next;
    },
    [expandedIds, parentMap]
  );

  // Handle search input change + auto-expand matching branches
  const handleSearchChange = (rawValue: string) => {
    setSearchQuery(rawValue);
    setSearchOpen(Boolean(rawValue.trim()));
    const q = normalizeSearchText(rawValue);
    if (!q) return;
    const matches = indexedNodes.filter((item) => item.searchHaystack.includes(q));
    if (matches.length === 0) return;
    setExpandedIds((prev) => {
      let changed = false;
      const next = new Set(prev);
      for (const m of matches) {
        let curr = parentMap.get(m.node.id);
        while (curr) {
          if (!next.has(curr)) {
            next.add(curr);
            changed = true;
          }
          curr = parentMap.get(curr);
        }
      }
      return changed ? next : prev;
    });
  };

  // Fit to screen helper
  const fitToScreen = useCallback(
    (overrideW?: number, overrideH?: number) => {
      const container = canvasRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const stageW = overrideW ?? layout.stageWidth;
      const stageH = overrideH ?? layout.stageHeight;
      if (rect.width <= 0 || rect.height <= 0) return;

      const scaleX = (rect.width - 60) / stageW;
      const scaleY = (rect.height - 80) / stageH;
      const nextScale = Math.min(Math.max(Math.min(scaleX, scaleY), 0.35), 1.05);
      const nextX = (rect.width - stageW * nextScale) / 2;
      const nextY = (rect.height - stageH * nextScale) / 2;
      setTransform({ x: nextX, y: nextY, scale: nextScale });
    },
    [layout.stageWidth, layout.stageHeight]
  );

  // Initial fit on mount only (avoids resetting user zoom on mobile keyboard/address bar resize)
  const didInitFit = useRef(false);
  useEffect(() => {
    if (!didInitFit.current && !isOutlineMode) {
      didInitFit.current = true;
      fitToScreen();
    }
  }, [fitToScreen, isOutlineMode]);

  // Center on a specific node, accounting for RTL/LTR drawer side and actual lg/sm width
  const centerOnNode = useCallback(
    (nodeId: string) => {
      const pos = layout.positions.get(nodeId);
      const container = canvasRef.current;
      if (!pos || !container) return;
      const rect = container.getBoundingClientRect();
      const drawerW =
        window.innerWidth >= 1024 ? 540 : window.innerWidth >= 640 ? 480 : 0;
      const nextScale = Math.max(transformRef.current.scale, 0.85);
      const visibleW = rect.width - drawerW;
      // In RTL mode drawer opens on the LEFT; in LTR mode drawer opens on the RIGHT
      const centerX = lang === 'ar' ? drawerW + visibleW / 2 : visibleW / 2;
      const nextX = centerX - (pos.x + pos.width / 2) * nextScale;
      const nextY = rect.height / 2 - (pos.y + pos.height / 2) * nextScale;
      setTransform({ x: nextX, y: nextY, scale: nextScale });
    },
    [layout.positions, lang]
  );

  // Zoom-to-cursor on mouse wheel
  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = container.getBoundingClientRect();
      const cursorX = e.clientX - rect.left;
      const cursorY = e.clientY - rect.top;

      setTransform((prev) => {
        const delta = e.deltaY > 0 ? -0.09 : 0.09;
        const nextScale = Math.min(Math.max(prev.scale + delta, 0.3), 1.8);
        const ratio = nextScale / prev.scale;
        const nextX = cursorX - (cursorX - prev.x) * ratio;
        const nextY = cursorY - (cursorY - prev.y) * ratio;
        return { x: nextX, y: nextY, scale: nextScale };
      });
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, []);

  // Mouse pan listeners
  const handleMouseDown = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('.mind-node') || target.closest('#canvas-controls')) return;
    dragRef.current = {
      active: true,
      startX: e.clientX - transformRef.current.x,
      startY: e.clientY - transformRef.current.y,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!dragRef.current.active) return;
      setTransform((prev) => ({
        ...prev,
        x: e.clientX - dragRef.current.startX,
        y: e.clientY - dragRef.current.startY,
      }));
    };
    const handleMouseUp = () => {
      dragRef.current.active = false;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Touch pan (1 finger) & Pinch-to-Zoom (2 fingers)
  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('#canvas-controls')) return;

    if (e.touches.length === 2) {
      dragRef.current.active = false;
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const rect = canvasRef.current?.getBoundingClientRect();
      const midX = (t1.clientX + t2.clientX) / 2 - (rect?.left ?? 0);
      const midY = (t1.clientY + t2.clientY) / 2 - (rect?.top ?? 0);
      pinchRef.current = {
        active: true,
        startDist: Math.max(dist, 1),
        startScale: transformRef.current.scale,
        midX,
        midY,
        startX: transformRef.current.x,
        startY: transformRef.current.y,
      };
      return;
    }

    if (e.touches.length === 1 && !target.closest('.mind-node')) {
      dragRef.current = {
        active: true,
        startX: e.touches[0].clientX - transformRef.current.x,
        startY: e.touches[0].clientY - transformRef.current.y,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (pinchRef.current.active && e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const nextScale = Math.min(
        Math.max(pinchRef.current.startScale * (dist / pinchRef.current.startDist), 0.3),
        1.8
      );
      const ratio = nextScale / pinchRef.current.startScale;
      const nextX = pinchRef.current.midX - (pinchRef.current.midX - pinchRef.current.startX) * ratio;
      const nextY = pinchRef.current.midY - (pinchRef.current.midY - pinchRef.current.startY) * ratio;
      setTransform({ x: nextX, y: nextY, scale: nextScale });
      return;
    }

    if (dragRef.current.active && e.touches.length === 1) {
      setTransform((prev) => ({
        ...prev,
        x: e.touches[0].clientX - dragRef.current.startX,
        y: e.touches[0].clientY - dragRef.current.startY,
      }));
    }
  };

  const handleTouchEnd = () => {
    dragRef.current.active = false;
    pinchRef.current.active = false;
  };

  // Close search dropdown on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  // Scroll drawer to top on node/tab change
  useEffect(() => {
    if (drawerBodyRef.current) {
      drawerBodyRef.current.scrollTop = 0;
    }
  }, [selectedNodeId, activeTab]);

  // Toggle branch expand/collapse
  const toggleBranch = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    const all = new Set<string>();
    flatNodes.forEach((n) => {
      if (n.children && n.children.length > 0) all.add(n.id);
    });
    setExpandedIds(all);
    setTimeout(() => fitToScreen(), 20);
  };

  const collapseAll = () => {
    setExpandedIds(new Set([course.tree.id]));
    setTimeout(() => fitToScreen(), 20);
  };

  // Mastery toggle
  const toggleMastery = (nodeId: string) => {
    const next = new Set(masteredIds);
    if (next.has(nodeId)) next.delete(nodeId);
    else next.add(nodeId);
    setStoredStringArray(masteryStorageKey, Array.from(next));
    window.dispatchEvent(new Event(MASTERY_EVENT));
  };

  // Prev / Next navigation
  const selectedIndex = selectedNodeId
    ? flatNodes.findIndex((n) => n.id === selectedNodeId)
    : -1;

  const navigateRelative = useCallback(
    (step: number) => {
      if (selectedIndex < 0) return;
      const target = flatNodes[selectedIndex + step];
      if (!target) return;
      setExpandedIds((prev) => expandPathTo(target.id, prev));
      setSelectedNodeId(target.id);
      setTimeout(() => centerOnNode(target.id), 30);
    },
    [selectedIndex, flatNodes, expandPathTo, centerOnNode]
  );

  // Keyboard shortcuts (Esc, /, ArrowLeft/ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeTag = (document.activeElement?.tagName ?? '').toLowerCase();
      const isTyping = activeTag === 'input' || activeTag === 'textarea';

      if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        else if (selectedNodeId) setSelectedNodeId(null);
        return;
      }

      if (e.key === '/' && !isTyping) {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      if (!isTyping && selectedNodeId) {
        if (e.key === 'ArrowRight') {
          navigateRelative(lang === 'ar' ? -1 : 1);
        } else if (e.key === 'ArrowLeft') {
          navigateRelative(lang === 'ar' ? 1 : -1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, selectedNodeId, lang, navigateRelative]);

  // Derived data for rendering
  const selectedNode = selectedNodeId ? nodeMap.get(selectedNodeId) ?? null : null;
  const totalCount = flatNodes.length;
  const masteredCount = masteredIds.size;
  const progressPct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

  const getBranchColor = (branchId: string) =>
    branchMap.get(branchId)?.hex ?? branchMap.get('root')?.hex ?? '#1e3a5f';

  const getBranchLabel = (branchId: string) => {
    const meta = branchMap.get(branchId) ?? branchMap.get('root');
    if (!meta) return '';
    return lang === 'ar' ? meta.arLabel : meta.idLabel;
  };

  // Collect visible nodes & SVG paths
  const visibleNodes: MindMapNode[] = [];
  const svgPaths: { key: string; d: string; color: string }[] = [];

  function collectVisible(node: MindMapNode) {
    visibleNodes.push(node);
    const hasChildren = Boolean(node.children && node.children.length > 0);
    if (hasChildren && expandedIds.has(node.id)) {
      const pPos = layout.positions.get(node.id);
      if (pPos) {
        const x1 = pPos.x;
        const y1 = pPos.y + pPos.height / 2;
        const cOffset = H_GAP * 0.55;
        node.children!.forEach((child) => {
          const cPos = layout.positions.get(child.id);
          if (cPos) {
            const x2 = cPos.x + cPos.width;
            const y2 = cPos.y + cPos.height / 2;
            svgPaths.push({
              key: `${node.id}->${child.id}`,
              d: `M ${x1} ${y1} C ${x1 - cOffset} ${y1}, ${x2 + cOffset} ${y2}, ${x2} ${y2}`,
              color: getBranchColor(child.branch),
            });
          }
          collectVisible(child);
        });
      }
    }
  }
  collectVisible(course.tree);

  // Drawer positioning: left in RTL (avoids covering root node on right), right in LTR
  const isRtl = lang === 'ar';
  const drawerDesktopSide = isRtl
    ? 'sm:left-0 sm:right-auto sm:border-r sm:border-l-0'
    : 'sm:right-0 sm:left-auto sm:border-l sm:border-r-0';
  const drawerClosedTransform = isRtl
    ? 'translate-y-full sm:translate-y-0 sm:-translate-x-full'
    : 'translate-y-full sm:translate-y-0 sm:translate-x-full';

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 select-none">
      {/* ==================== TOP HEADER & TOOLBAR ==================== */}
      <header
        ref={headerRef}
        id="top-header"
        className="no-print fixed top-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 shadow-sm"
      >
        <div className="max-w-full mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* Brand, Back to Portal & Progress */}
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href="/"
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 transition shrink-0 flex items-center gap-1"
              title={t.backToPortal}
            >
              <span>{isRtl ? '→' : '←'}</span>
              <span className="hidden sm:inline">{t.backToPortal}</span>
            </Link>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-ar-title font-bold text-sm sm:text-base text-[#1e3a5f] dark:text-sky-300 truncate">
                  {lang === 'ar' ? course.arTitle : course.idTitle}
                </h1>
                <span className="hidden xl:inline-block text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                  {t.semesterLabel(course.semester)}
                  {course.examTag ? ` • ${course.examTag}` : ''}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <div className="w-24 sm:w-32 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">
                  {t.progressLabel(masteredCount, totalCount, progressPct)}
                </span>
              </div>
            </div>
          </div>

          {/* Instant Search Bar */}
          <div
            ref={searchBoxRef}
            className="relative flex-1 max-w-md min-w-[200px] order-3 lg:order-2"
          >
            <div className="relative flex items-center">
              <svg
                className="w-4 h-4 text-slate-400 absolute start-3 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onFocus={() => searchQuery.trim() && setSearchOpen(true)}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full ps-9 pe-16 py-1.5 text-xs sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
              />
              {searchQuery.trim() && (
                <>
                  <span className="absolute end-8 text-[11px] font-bold text-blue-600 dark:text-blue-400">
                    {searchMatches.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchOpen(false);
                    }}
                    aria-label={t.clearSearchLabel}
                    title={t.clearSearchLabel}
                    className="absolute end-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-sm font-bold"
                  >
                    ✕
                  </button>
                </>
              )}
            </div>

            {/* Search Dropdown (Safe React text rendering — XSS-free) */}
            {searchOpen && searchQuery.trim() && (
              <div className="absolute inset-x-0 mt-1.5 max-h-80 overflow-y-auto custom-scroll bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 divide-y divide-slate-100 dark:divide-slate-800">
                {searchMatches.length === 0 ? (
                  <div className="p-4 text-center text-xs text-slate-500">
                    {t.searchNoResults(searchQuery)}
                  </div>
                ) : (
                  searchMatches.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        if (isOutlineMode) setIsOutlineMode(false);
                        setExpandedIds((prev) => expandPathTo(m.id, prev));
                        setSelectedNodeId(m.id);
                        setTimeout(() => centerOnNode(m.id), 40);
                      }}
                      className="w-full text-start px-3.5 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0 flex-1">
                        <div
                          className="font-ar-title font-bold text-sm text-slate-900 dark:text-white truncate"
                          dir="rtl"
                        >
                          {m.arTitle}
                        </div>
                        <div
                          className="text-xs font-latin text-slate-500 dark:text-slate-400 truncate"
                          dir="ltr"
                        >
                          {m.idTitle}
                        </div>
                      </div>
                      <span
                        className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0"
                        style={{ backgroundColor: getBranchColor(m.branch) }}
                      />
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Toolbar Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 order-2 lg:order-3 flex-wrap">
            <div
              className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-inner"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                onClick={() => handleSwitchLang('ar')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition font-ar-title ${
                  lang === 'ar'
                    ? 'bg-[#1e3a5f] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => handleSwitchLang('id')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition font-latin ${
                  lang === 'id'
                    ? 'bg-[#1e3a5f] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Indonesia
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowBilingualSub((prev) => !prev)}
              className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              {showBilingualSub ? t.subShow : t.subHide}
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedNodeId(null);
                setIsOutlineMode((prev) => !prev);
              }}
              className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h10"
                />
              </svg>
              <span>{isOutlineMode ? t.mapMode : t.readMode}</span>
            </button>

            {!isOutlineMode && (
              <>
                <button
                  type="button"
                  onClick={expandAll}
                  className="hidden sm:inline-flex px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                >
                  {t.expandAll}
                </button>
                <button
                  type="button"
                  onClick={collapseAll}
                  className="hidden sm:inline-flex px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                >
                  {t.collapseAll}
                </button>
              </>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.toggleThemeLabel}
              title={t.toggleThemeLabel}
              className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            >
              {isDark ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ==================== MIND MAP CANVAS CONTAINER ==================== */}
      <main
        ref={canvasRef}
        dir="ltr"
        style={{ top: `${headerHeight}px` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`no-print fixed inset-x-0 bottom-0 canvas-bg overflow-hidden cursor-grab active:cursor-grabbing touch-none ${
          isOutlineMode ? 'hidden' : 'block'
        }`}
      >
        <div
          className="relative origin-top-left will-change-transform"
          style={{
            width: `${layout.stageWidth}px`,
            height: `${layout.stageHeight}px`,
            transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
          }}
        >
          {/* SVG Bezier Connectors */}
          <svg
            width={layout.stageWidth}
            height={layout.stageHeight}
            className="absolute top-0 left-0 pointer-events-none overflow-visible"
          >
            {svgPaths.map((p) => (
              <path
                key={p.key}
                d={p.d}
                fill="none"
                stroke={p.color}
                strokeWidth={2.4}
                strokeOpacity={0.55}
                strokeLinecap="round"
              />
            ))}
          </svg>

          {/* Nodes Layer */}
          <div className="absolute top-0 left-0">
            {visibleNodes.map((node) => {
              const pos = layout.positions.get(node.id);
              if (!pos) return null;

              const color = getBranchColor(node.branch);
              const hasChildren = Boolean(node.children && node.children.length > 0);
              const isExpanded = expandedIds.has(node.id);
              const isMastered = masteredIds.has(node.id);
              const isSelected = selectedNodeId === node.id;
              const isMatch = searchMatchIds.has(node.id);
              const isRoot = node.id === course.tree.id;

              const cardBg = isRoot
                ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                : 'bg-white dark:bg-slate-800/95 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700';

              const ringClass = isSelected
                ? 'ring-4 ring-blue-500/45 shadow-xl'
                : 'shadow-md hover:shadow-lg';

              return (
                <div
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedNodeId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedNodeId(node.id);
                    }
                  }}
                  style={{
                    left: `${pos.x}px`,
                    top: `${pos.y}px`,
                    width: `${pos.width}px`,
                    minHeight: `${pos.height}px`,
                    borderRight: `5px solid ${color}`,
                  }}
                  className={`mind-node absolute rounded-2xl border ${cardBg} ${ringClass} ${
                    isMatch ? 'node-search-match' : ''
                  } px-3.5 py-2.5 cursor-pointer flex flex-col justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/60`}
                >
                  {(isMastered || node.examTrap || isRoot) && (
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <div className="flex items-center gap-1 flex-wrap">
                        {isMastered && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
                            {t.understoodBadge}
                          </span>
                        )}
                        {node.examTrap && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300">
                            {t.trapBadge}
                          </span>
                        )}
                      </div>
                      {isRoot && course.examTag && (
                        <span className="text-[10px] opacity-75 font-semibold">
                          {course.examTag}
                        </span>
                      )}
                    </div>
                  )}

                  <div
                    dir="rtl"
                    className={`font-ar-title font-bold text-[13.5px] leading-snug text-right ${
                      isRoot ? 'text-white text-[15px]' : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {node.arTitle}
                  </div>

                  {showBilingualSub && (
                    <div
                      dir="ltr"
                      className={`text-[11px] font-latin mt-1 leading-tight truncate text-left ${
                        isRoot ? 'text-sky-200' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {node.idTitle}
                    </div>
                  )}

                  {hasChildren && (
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? 'Collapse branch' : 'Expand branch'}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBranch(node.id);
                      }}
                      className="toggle-branch-btn absolute -left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-white text-xs font-bold shadow-md flex items-center justify-center hover:scale-110 transition z-10"
                      style={{ backgroundColor: color }}
                    >
                      {isExpanded ? '−' : `+${node.children!.length}`}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Floating Canvas Controls */}
        <div
          id="canvas-controls"
          className="fixed bottom-4 left-4 z-30 flex items-center gap-1.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur p-1.5 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700"
        >
          <button
            type="button"
            onClick={() =>
              setTransform((prev) => ({ ...prev, scale: Math.max(prev.scale - 0.12, 0.3) }))
            }
            aria-label={t.zoomOutLabel}
            title={t.zoomOutLabel}
            className="w-8 h-8 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-200"
          >
            −
          </button>
          <span className="text-xs font-semibold w-11 text-center text-slate-600 dark:text-slate-300">
            {Math.round(transform.scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() =>
              setTransform((prev) => ({ ...prev, scale: Math.min(prev.scale + 0.12, 1.8) }))
            }
            aria-label={t.zoomInLabel}
            title={t.zoomInLabel}
            className="w-8 h-8 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-200"
          >
            +
          </button>
          <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-0.5" />
          <button
            type="button"
            onClick={() => fitToScreen()}
            className="px-2.5 h-8 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200"
          >
            {t.fitScreen}
          </button>
        </div>

        {/* Dynamic Branch Legend */}
        <div className="hidden md:flex fixed bottom-4 right-4 z-20 items-center gap-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3.5 py-2 rounded-2xl shadow border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
          {course.branches
            .filter((b) => b.id !== 'root')
            .map((b) => (
              <span key={b.id} className="flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: b.hex }}
                />
                <span>
                  {lang === 'ar' ? b.shortArLabel ?? b.arLabel : b.shortIdLabel ?? b.idLabel}
                </span>
              </span>
            ))}
          <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
            {t.legTrap}
          </span>
        </div>
      </main>

      {/* ==================== OUTLINE / READING & ALWAYS-READY PRINT VIEW ==================== */}
      <section
        id="print-outline-view"
        style={{ top: `${headerHeight}px` }}
        className={`fixed inset-x-0 bottom-0 bg-slate-50 dark:bg-slate-950 overflow-y-auto custom-scroll z-30 select-text ${
          isOutlineMode ? 'block' : 'hidden'
        }`}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 no-print">
            <div>
              <h2 className="font-ar-title text-xl sm:text-2xl font-bold text-[#1e3a5f] dark:text-sky-300">
                {t.outlineTitlePrefix} {lang === 'ar' ? course.arTitle : course.idTitle}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {t.outlineSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-[#1e3a5f] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold shadow flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                />
              </svg>
              <span>{t.printBtn}</span>
            </button>
          </div>

          <div className="space-y-4 pb-16">
            {flatNodes.map((node) => {
              const color = getBranchColor(node.branch);
              return (
                <article
                  key={node.id}
                  className="outline-card rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
                  style={{ borderRight: `6px solid ${color}` }}
                >
                  <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-800/40">
                    <div>
                      <h3
                        className="font-ar-title font-bold text-lg text-slate-900 dark:text-white"
                        dir="rtl"
                      >
                        {node.arTitle}
                      </h3>
                      <p
                        className="text-xs sm:text-sm font-latin font-medium text-slate-500 dark:text-slate-400"
                        dir="ltr"
                      >
                        {node.idTitle}
                      </p>
                    </div>
                    <span
                      className="text-[11px] font-bold px-2.5 py-1 rounded-full text-white"
                      style={{ backgroundColor: color }}
                    >
                      {getBranchLabel(node.branch)}
                    </span>
                  </div>

                  <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div
                      dir="rtl"
                      className="font-ar-body syarah-content text-slate-800 dark:text-slate-200"
                    >
                      <div dangerouslySetInnerHTML={{ __html: node.arSyarah }} />
                      {node.arSummary && (
                        <div className="mt-3 p-3 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800 text-sm">
                          <strong>{t.secSummary}</strong> {node.arSummary}
                        </div>
                      )}
                    </div>
                    <div
                      dir="ltr"
                      className="space-y-3 text-sm font-latin text-slate-700 dark:text-slate-300 syarah-content"
                    >
                      <div>
                        <h4 className="font-bold text-xs uppercase text-blue-700 dark:text-blue-400 mb-1">
                          {t.secTransTitle}
                        </h4>
                        <div dangerouslySetInnerHTML={{ __html: node.idTrans }} />
                      </div>
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                        <h4 className="font-bold text-xs uppercase text-indigo-700 dark:text-indigo-400 mb-1">
                          {t.secIdTitle}
                        </h4>
                        <div dangerouslySetInnerHTML={{ __html: node.idSyarah }} />
                      </div>
                      {node.examTrap && (
                        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs">
                          <strong>{t.secTrapTitle}:</strong> {node.examTrap}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mobile Backdrop */}
      {selectedNode && (
        <div
          onClick={() => setSelectedNodeId(null)}
          className="no-print fixed inset-0 bg-slate-900/40 backdrop-blur-[1px] z-40 sm:hidden"
        />
      )}

      {/* ==================== DETAIL SYARAH DRAWER ==================== */}
      <aside
        aria-hidden={!selectedNode}
        style={{ ['--drawer-top' as string]: `${headerHeight}px` }}
        className={`no-print fixed bottom-0 inset-x-0 h-[82vh] rounded-t-3xl sm:rounded-none sm:top-[var(--drawer-top)] sm:bottom-0 sm:h-auto ${drawerDesktopSide} sm:w-[480px] lg:w-[540px] bg-white dark:bg-slate-900 border-t sm:border-t-0 border-slate-200 dark:border-slate-800 shadow-2xl z-50 transform transition-transform duration-300 flex flex-col ${
          selectedNode ? 'translate-y-0 sm:translate-x-0' : drawerClosedTransform
        }`}
      >
        <div className="w-12 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 mx-auto mt-2.5 mb-1 sm:hidden shrink-0" />

        {selectedNode && (
          <>
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span
                    className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white mb-1.5"
                    style={{ backgroundColor: getBranchColor(selectedNode.branch) }}
                  >
                    {getBranchLabel(selectedNode.branch)}
                  </span>
                  <h2
                    className="font-ar-title font-bold text-lg sm:text-xl text-slate-900 dark:text-white leading-snug"
                    dir="rtl"
                  >
                    {selectedNode.arTitle}
                  </h2>
                  <p
                    className="text-xs sm:text-sm font-latin font-medium text-slate-600 dark:text-slate-400 mt-1"
                    dir="ltr"
                  >
                    {selectedNode.idTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(null)}
                  aria-label={t.closeLabel}
                  title={t.closeLabel}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition shrink-0"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* 4 View Tabs */}
              <div
                role="tablist"
                className="grid grid-cols-4 gap-1 mt-3.5 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800 text-[11px] sm:text-xs font-semibold"
              >
                {(
                  [
                    { key: 'ar', label: t.tabAr },
                    { key: 'trans', label: t.tabTrans },
                    { key: 'id', label: t.tabId },
                    { key: 'all', label: t.tabAll },
                  ] as const
                ).map((tab) => {
                  const isActive = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.key)}
                      className={`py-1.5 px-1 rounded-lg transition text-center ${
                        tab.key === 'ar' ? 'font-ar-title' : ''
                      } ${
                        isActive
                          ? 'bg-white dark:bg-slate-700 text-blue-700 dark:text-sky-300 shadow-sm'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drawer Scrollable Body */}
            <div
              ref={drawerBodyRef}
              className="flex-1 overflow-y-auto custom-scroll p-4 sm:p-5 space-y-5 select-text"
            >
              {(activeTab === 'ar' || activeTab === 'all') && (
                <div
                  className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 p-4 sm:p-5"
                  dir="rtl"
                >
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-200 dark:border-slate-700">
                    <span className="w-2 h-5 rounded-full bg-teal-600" />
                    <h3 className="font-ar-title font-bold text-base text-slate-900 dark:text-white">
                      {t.secArTitle}
                    </h3>
                  </div>
                  <div
                    className="font-ar-body syarah-content text-slate-800 dark:text-slate-200"
                    dangerouslySetInnerHTML={{ __html: selectedNode.arSyarah }}
                  />
                  {selectedNode.arSummary && (
                    <div className="mt-4 p-3.5 rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-200 dark:border-teal-800">
                      <div className="font-ar-title font-bold text-sm text-teal-800 dark:text-teal-300 mb-1">
                        {t.secSummary}
                      </div>
                      <p className="font-ar-body text-[15.5px] text-teal-900 dark:text-teal-100 leading-relaxed m-0">
                        {selectedNode.arSummary}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {(activeTab === 'trans' || activeTab === 'all') && (
                <div
                  className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 p-4 sm:p-5"
                  dir="ltr"
                >
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-200 dark:border-slate-700">
                    <span className="w-2 h-5 rounded-full bg-blue-600" />
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      {t.secTransTitle}
                    </h3>
                  </div>
                  <div
                    className="text-sm font-latin leading-relaxed syarah-content text-slate-700 dark:text-slate-300"
                    dangerouslySetInnerHTML={{ __html: selectedNode.idTrans }}
                  />
                </div>
              )}

              {(activeTab === 'id' || activeTab === 'all') && (
                <div
                  className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 p-4 sm:p-5"
                  dir="ltr"
                >
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-200 dark:border-slate-700">
                    <span className="w-2 h-5 rounded-full bg-indigo-600" />
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      {t.secIdTitle}
                    </h3>
                  </div>
                  <div
                    className="text-sm font-latin leading-relaxed syarah-content text-slate-700 dark:text-slate-300"
                    dangerouslySetInnerHTML={{ __html: selectedNode.idSyarah }}
                  />
                  {selectedNode.examTrap && (
                    <div className="mt-4 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/70">
                      <div className="font-bold text-xs uppercase tracking-wide text-amber-800 dark:text-amber-300 mb-1">
                        {t.secTrapTitle}
                      </div>
                      <p className="text-xs sm:text-sm font-latin text-amber-900 dark:text-amber-100 leading-relaxed m-0">
                        {selectedNode.examTrap}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            <div className="p-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/95 flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={selectedIndex <= 0}
                onClick={() => navigateRelative(-1)}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition"
              >
                {t.prevBtn}
              </button>

              <button
                type="button"
                onClick={() => toggleMastery(selectedNode.id)}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border ${
                  masteredIds.has(selectedNode.id)
                    ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                }`}
              >
                <span>{masteredIds.has(selectedNode.id) ? '✓' : '○'}</span>
                <span>{masteredIds.has(selectedNode.id) ? t.markedDone : t.markDone}</span>
              </button>

              <button
                type="button"
                disabled={selectedIndex >= flatNodes.length - 1}
                onClick={() => navigateRelative(1)}
                className="px-3 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition"
              >
                {t.nextBtn}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
