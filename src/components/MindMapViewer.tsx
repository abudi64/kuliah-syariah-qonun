'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { BranchMeta, CourseData, DrawerTab, MindMapNode, UiLang } from '@/types/course';
import { usePreferences } from '@/components/PreferencesProvider';
import { UI_STRINGS } from '@/lib/i18n';
import { getMasteryStorageKey } from '@/data/courses';
import { getStoredStringArray, setStoredStringArray } from '@/lib/storage';
import { normalizeSearchText } from '@/lib/text';
import { computeTreeLayout, H_GAP, indexCourseTree } from '@/lib/tree';
import { ViewerHeader } from '@/components/viewer/ViewerHeader';
import { OutlineView } from '@/components/viewer/OutlineView';
import { SyarahDrawer } from '@/components/viewer/SyarahDrawer';

interface MindMapViewerProps {
  course: CourseData;
}

type PendingViewportAction =
  | { type: 'fit' }
  | { type: 'center'; nodeId: string }
  | null;

const MASTERY_EVENT = 'kuliah-mastery-change';
const DRAG_THRESHOLD_PX = 8;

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

  // Header dynamic height (ResizeObserver -> prevents drawer/canvas clipping)
  const headerRef = useRef<HTMLElement | null>(null);
  const [headerHeight, setHeaderHeight] = useState<number>(60);

  // Refs for canvas, search input, and post-layout viewport actions
  const canvasRef = useRef<HTMLElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const pendingActionRef = useRef<PendingViewportAction>(null);
  const suppressNodeClickRef = useRef<boolean>(false);

  const [transform, setTransform] = useState<{ x: number; y: number; scale: number }>({
    x: 40,
    y: 40,
    scale: 0.85,
  });
  const transformRef = useRef(transform);
  useEffect(() => {
    transformRef.current = transform;
  }, [transform]);

  const dragRef = useRef<{
    active: boolean;
    moved: boolean;
    originX: number;
    originY: number;
    startX: number;
    startY: number;
  }>({ active: false, moved: false, originX: 0, originY: 0, startX: 0, startY: 0 });

  const pinchRef = useRef<{
    active: boolean;
    startDist: number;
    startScale: number;
    worldMidX: number;
    worldMidY: number;
  }>({
    active: false,
    startDist: 0,
    startScale: 1,
    worldMidX: 0,
    worldMidY: 0,
  });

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
    (nodeId: string, baseSet: Set<string>) => {
      const next = new Set(baseSet);
      let curr = parentMap.get(nodeId);
      while (curr) {
        next.add(curr);
        curr = parentMap.get(curr);
      }
      return next;
    },
    [parentMap]
  );

  // Fit entire tree to screen
  const fitToScreen = useCallback(() => {
    const container = canvasRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const stageW = layout.stageWidth;
    const stageH = layout.stageHeight;
    if (rect.width <= 0 || rect.height <= 0) return;

    const scaleX = (rect.width - 48) / stageW;
    const scaleY = (rect.height - 72) / stageH;
    const nextScale = Math.min(Math.max(Math.min(scaleX, scaleY), 0.35), 1.05);
    const nextX = (rect.width - stageW * nextScale) / 2;
    const nextY = (rect.height - stageH * nextScale) / 2;
    setTransform({ x: nextX, y: nextY, scale: nextScale });
  }, [layout.stageWidth, layout.stageHeight]);

  // Mobile-friendly initial framing: focuses on root + first branches at a readable scale
  const focusRootForMobile = useCallback(() => {
    const container = canvasRef.current;
    const rootPos = layout.positions.get(course.tree.id);
    if (!container || !rootPos) {
      fitToScreen();
      return;
    }
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const isShortLandscape = window.innerHeight <= 520;
    const nextScale = isShortLandscape ? 0.7 : 0.78;
    // Place root card comfortably near the right side so its left children peek into view
    const rightMargin = isShortLandscape ? 28 : 20;
    const nextX = rect.width - rightMargin - (rootPos.x + rootPos.width) * nextScale;
    const verticalAnchor = isShortLandscape ? 0.5 : 0.42;
    const nextY = rect.height * verticalAnchor - (rootPos.y + rootPos.height / 2) * nextScale;
    setTransform({ x: nextX, y: nextY, scale: nextScale });
  }, [layout.positions, course.tree.id, fitToScreen]);

  // Center on a specific node, accounting for RTL/LTR side drawer and mobile portrait/landscape
  const centerOnNode = useCallback(
    (nodeId: string) => {
      const pos = layout.positions.get(nodeId);
      const container = canvasRef.current;
      if (!pos || !container) return;
      const rect = container.getBoundingClientRect();
      const isShortLandscape = window.innerHeight <= 520;
      const isMobilePortrait = window.innerWidth < 640 && !isShortLandscape;
      const drawerW = isShortLandscape
        ? Math.min(460, Math.round(window.innerWidth * 0.9))
        : window.innerWidth >= 1024
          ? 540
          : window.innerWidth >= 640
            ? 480
            : 0;
      const nextScale = isShortLandscape
        ? Math.max(transformRef.current.scale, 0.72)
        : isMobilePortrait
          ? Math.max(transformRef.current.scale, 0.8)
          : Math.max(transformRef.current.scale, 0.85);
      const visibleW = Math.max(rect.width - drawerW, 0);
      const centerX =
        visibleW < 120
          ? rect.width / 2
          : lang === 'ar'
            ? drawerW + visibleW / 2
            : visibleW / 2;
      const centerY = isMobilePortrait ? rect.height * 0.16 : rect.height / 2;
      const nextX = centerX - (pos.x + pos.width / 2) * nextScale;
      const nextY = centerY - (pos.y + pos.height / 2) * nextScale;
      setTransform({ x: nextX, y: nextY, scale: nextScale });
    },
    [layout.positions, lang]
  );

  // Initial framing on mount + automatic re-framing on portrait <-> landscape rotation
  const didInitFit = useRef(false);
  const lastViewportWidthRef = useRef<number>(0);

  useEffect(() => {
    if (!didInitFit.current && !isOutlineMode) {
      didInitFit.current = true;
      lastViewportWidthRef.current = window.innerWidth;
      if (window.innerWidth < 640 || window.innerHeight <= 520) {
        focusRootForMobile();
      } else {
        fitToScreen();
      }
    }
  }, [fitToScreen, focusRootForMobile, isOutlineMode]);

  useEffect(() => {
    if (isOutlineMode) return;
    let rafId = 0;

    const handleOrientationOrWidthChange = () => {
      const nextW = window.innerWidth;
      // Ignore height-only resizes (mobile soft keyboard / URL bar) so user zoom isn't reset
      if (Math.abs(nextW - lastViewportWidthRef.current) < 60) return;
      lastViewportWidthRef.current = nextW;

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (selectedNodeId) {
          centerOnNode(selectedNodeId);
        } else if (window.innerWidth < 640 || window.innerHeight <= 520) {
          focusRootForMobile();
        } else {
          fitToScreen();
        }
      });
    };

    window.addEventListener('resize', handleOrientationOrWidthChange);
    window.addEventListener('orientationchange', handleOrientationOrWidthChange);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleOrientationOrWidthChange);
      window.removeEventListener('orientationchange', handleOrientationOrWidthChange);
    };
  }, [isOutlineMode, selectedNodeId, centerOnNode, focusRootForMobile, fitToScreen]);

  // Execute deferred fit/center AFTER layout recomputes (fixes stale closure bug!)
  useEffect(() => {
    const action = pendingActionRef.current;
    if (!action || isOutlineMode) return;
    pendingActionRef.current = null;
    if (action.type === 'fit') {
      fitToScreen();
    } else if (action.type === 'center') {
      centerOnNode(action.nodeId);
    }
  }, [layout, isOutlineMode, fitToScreen, centerOnNode]);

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

  // Mouse pan listeners (supports dragging from anywhere except controls & expand buttons)
  const handleMouseDown = (e: React.MouseEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('#canvas-controls') || target.closest('.toggle-branch-btn')) return;
    dragRef.current = {
      active: true,
      moved: false,
      originX: e.clientX,
      originY: e.clientY,
      startX: e.clientX - transformRef.current.x,
      startY: e.clientY - transformRef.current.y,
    };
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!dragRef.current.active) return;
      if (!dragRef.current.moved) {
        const dist = Math.hypot(
          e.clientX - dragRef.current.originX,
          e.clientY - dragRef.current.originY
        );
        if (dist < DRAG_THRESHOLD_PX) return;
        dragRef.current.moved = true;
      }
      setTransform((prev) => ({
        ...prev,
        x: e.clientX - dragRef.current.startX,
        y: e.clientY - dragRef.current.startY,
      }));
    };
    const handleMouseUp = () => {
      if (dragRef.current.moved) {
        suppressNodeClickRef.current = true;
        setTimeout(() => {
          suppressNodeClickRef.current = false;
        }, 0);
      }
      dragRef.current.active = false;
      dragRef.current.moved = false;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Touch pan (1 finger from anywhere with drag threshold) & Pinch-to-Zoom + Pan (2 fingers)
  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('#canvas-controls') || target.closest('.toggle-branch-btn')) return;

    if (e.touches.length === 2) {
      dragRef.current.active = false;
      dragRef.current.moved = false;
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const rect = canvasRef.current?.getBoundingClientRect();
      const midX = (t1.clientX + t2.clientX) / 2 - (rect?.left ?? 0);
      const midY = (t1.clientY + t2.clientY) / 2 - (rect?.top ?? 0);
      const { x, y, scale } = transformRef.current;
      pinchRef.current = {
        active: true,
        startDist: Math.max(dist, 1),
        startScale: scale,
        worldMidX: (midX - x) / scale,
        worldMidY: (midY - y) / scale,
      };
      return;
    }

    if (e.touches.length === 1) {
      const touch = e.touches[0];
      dragRef.current = {
        active: true,
        moved: false,
        originX: touch.clientX,
        originY: touch.clientY,
        startX: touch.clientX - transformRef.current.x,
        startY: touch.clientY - transformRef.current.y,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    if (pinchRef.current.active && e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const rect = canvasRef.current?.getBoundingClientRect();
      const currMidX = (t1.clientX + t2.clientX) / 2 - (rect?.left ?? 0);
      const currMidY = (t1.clientY + t2.clientY) / 2 - (rect?.top ?? 0);
      const nextScale = Math.min(
        Math.max(pinchRef.current.startScale * (dist / pinchRef.current.startDist), 0.3),
        1.8
      );
      const nextX = currMidX - pinchRef.current.worldMidX * nextScale;
      const nextY = currMidY - pinchRef.current.worldMidY * nextScale;
      setTransform({ x: nextX, y: nextY, scale: nextScale });
      return;
    }

    if (dragRef.current.active && e.touches.length === 1) {
      const touch = e.touches[0];
      if (!dragRef.current.moved) {
        const dist = Math.hypot(
          touch.clientX - dragRef.current.originX,
          touch.clientY - dragRef.current.originY
        );
        if (dist < DRAG_THRESHOLD_PX) return;
        dragRef.current.moved = true;
      }
      setTransform((prev) => ({
        ...prev,
        x: touch.clientX - dragRef.current.startX,
        y: touch.clientY - dragRef.current.startY,
      }));
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (dragRef.current.moved) {
      suppressNodeClickRef.current = true;
      setTimeout(() => {
        suppressNodeClickRef.current = false;
      }, 60);
    }

    // Smoothly hand off to 1-finger pan if user lifts 1 finger from a 2-finger pinch
    if (pinchRef.current.active && e.touches.length === 1) {
      pinchRef.current.active = false;
      const touch = e.touches[0];
      dragRef.current = {
        active: true,
        moved: true,
        originX: touch.clientX,
        originY: touch.clientY,
        startX: touch.clientX - transformRef.current.x,
        startY: touch.clientY - transformRef.current.y,
      };
      return;
    }

    if (e.touches.length === 0) {
      dragRef.current.active = false;
      dragRef.current.moved = false;
      pinchRef.current.active = false;
    }
  };

  // Memoized callbacks for ViewerHeader, OutlineView, SyarahDrawer
  const handleSwitchLang = useCallback(
    (nextLang: UiLang) => {
      setLang(nextLang);
      setShowBilingualSub(nextLang === 'id');
      setActiveTab(nextLang === 'ar' ? 'ar' : 'all');
    },
    [setLang]
  );

  const handleToggleBilingualSub = useCallback(() => {
    setShowBilingualSub((prev) => !prev);
  }, []);

  const handleToggleOutlineMode = useCallback(() => {
    setSelectedNodeId(null);
    setIsOutlineMode((prev) => !prev);
  }, []);

  const handleSearchChange = useCallback(
    (rawValue: string) => {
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
    },
    [indexedNodes, parentMap]
  );

  const handleSelectSearchMatch = useCallback(
    (nodeId: string) => {
      setSearchOpen(false);
      if (isOutlineMode) setIsOutlineMode(false);
      pendingActionRef.current = { type: 'center', nodeId };
      setExpandedIds((prev) => expandPathTo(nodeId, prev));
      setSelectedNodeId(nodeId);
    },
    [isOutlineMode, expandPathTo]
  );

  const toggleBranch = useCallback((id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const expandAll = useCallback(() => {
    const all = new Set<string>();
    flatNodes.forEach((n) => {
      if (n.children && n.children.length > 0) all.add(n.id);
    });
    pendingActionRef.current = { type: 'fit' };
    setExpandedIds(all);
  }, [flatNodes]);

  const collapseAll = useCallback(() => {
    pendingActionRef.current = { type: 'fit' };
    setExpandedIds(new Set([course.tree.id]));
  }, [course.tree.id]);

  const toggleMastery = useCallback(
    (nodeId: string) => {
      const current = new Set(getStoredStringArray(masteryStorageKey));
      if (current.has(nodeId)) current.delete(nodeId);
      else current.add(nodeId);
      setStoredStringArray(masteryStorageKey, Array.from(current));
      window.dispatchEvent(new Event(MASTERY_EVENT));
    },
    [masteryStorageKey]
  );

  const selectedIndex = selectedNodeId
    ? flatNodes.findIndex((n) => n.id === selectedNodeId)
    : -1;

  const navigateRelative = useCallback(
    (step: number) => {
      if (selectedIndex < 0) return;
      const target = flatNodes[selectedIndex + step];
      if (!target) return;
      pendingActionRef.current = { type: 'center', nodeId: target.id };
      setExpandedIds((prev) => expandPathTo(target.id, prev));
      setSelectedNodeId(target.id);
    },
    [selectedIndex, flatNodes, expandPathTo]
  );

  const handleCloseDrawer = useCallback(() => {
    setSelectedNodeId(null);
  }, []);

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

  const getBranchColor = useCallback(
    (branchId: string) =>
      branchMap.get(branchId)?.hex ?? branchMap.get('root')?.hex ?? '#1e3a5f',
    [branchMap]
  );

  const getBranchLabel = useCallback(
    (branchId: string) => {
      const meta = branchMap.get(branchId) ?? branchMap.get('root');
      if (!meta) return '';
      return lang === 'ar' ? meta.arLabel : meta.idLabel;
    },
    [branchMap, lang]
  );

  // Collect visible nodes & SVG paths (memoized so pan/zoom transform changes don't recompute!)
  const { visibleNodes, svgPaths } = useMemo(() => {
    const nodes: MindMapNode[] = [];
    const paths: { key: string; d: string; color: string }[] = [];

    function collectVisible(node: MindMapNode) {
      nodes.push(node);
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
              paths.push({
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
    return { visibleNodes: nodes, svgPaths: paths };
  }, [course.tree, expandedIds, layout.positions, getBranchColor]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 select-none">
      {/* ==================== TOP HEADER & TOOLBAR ==================== */}
      <ViewerHeader
        headerRef={headerRef}
        searchInputRef={searchInputRef}
        course={course}
        lang={lang}
        isDark={isDark}
        t={t}
        masteredCount={masteredCount}
        totalCount={totalCount}
        progressPct={progressPct}
        searchQuery={searchQuery}
        searchOpen={searchOpen}
        searchMatches={searchMatches}
        showBilingualSub={showBilingualSub}
        isOutlineMode={isOutlineMode}
        getBranchColor={getBranchColor}
        onSwitchLang={handleSwitchLang}
        onToggleBilingualSub={handleToggleBilingualSub}
        onToggleOutlineMode={handleToggleOutlineMode}
        onExpandAll={expandAll}
        onCollapseAll={collapseAll}
        onToggleTheme={toggleTheme}
        onSearchChange={handleSearchChange}
        onSearchOpenChange={setSearchOpen}
        onSelectSearchMatch={handleSelectSearchMatch}
      />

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
            aria-hidden="true"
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

          {/* Nodes Layer (No nested interactive elements: card button & branch toggle are siblings) */}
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
                  style={{
                    left: `${pos.x}px`,
                    top: `${pos.y}px`,
                    width: `${pos.width}px`,
                    minHeight: `${pos.height}px`,
                  }}
                  className="absolute"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (suppressNodeClickRef.current) return;
                      setSelectedNodeId(node.id);
                    }}
                    style={{
                      minHeight: `${pos.height}px`,
                      borderRight: `5px solid ${color}`,
                    }}
                    className={`mind-node w-full rounded-2xl border ${cardBg} ${ringClass} ${
                      isMatch ? 'node-search-match' : ''
                    } px-3.5 py-2.5 cursor-pointer flex flex-col justify-center text-start focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/60`}
                  >
                    {(isMastered || node.examTrap || isRoot) && (
                      <div className="w-full flex items-center justify-between gap-1 mb-1">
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
                          <span className="text-[10px] opacity-80 font-semibold">
                            {course.examTag}
                          </span>
                        )}
                      </div>
                    )}

                    <div
                      dir="rtl"
                      className={`w-full font-ar-title font-bold text-[13.5px] leading-snug text-right ${
                        isRoot ? 'text-white text-[15px]' : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {node.arTitle}
                    </div>

                    {showBilingualSub && (
                      <div
                        dir="ltr"
                        className={`w-full text-[11px] font-latin mt-1 leading-tight truncate text-left ${
                          isRoot ? 'text-sky-200' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {node.idTitle}
                      </div>
                    )}
                  </button>

                  {hasChildren && (
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-label={isExpanded ? t.collapseBranchLabel : t.expandBranchLabel}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBranch(node.id);
                      }}
                      className="toggle-branch-btn absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full text-white text-xs font-bold shadow-md flex items-center justify-center hover:scale-110 transition z-10 before:content-[''] before:absolute before:-inset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500"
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

        {/* Floating Canvas Controls (Safe Area aware + compact in short landscape) */}
        <div
          id="canvas-controls"
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] short:bottom-[max(0.5rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] sm:left-[max(1rem,env(safe-area-inset-left))] z-30 flex items-center gap-1 bg-white/95 dark:bg-slate-900/95 backdrop-blur p-1.5 short:p-1 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700"
        >
          <button
            type="button"
            onClick={() =>
              setTransform((prev) => ({ ...prev, scale: Math.max(prev.scale - 0.12, 0.3) }))
            }
            aria-label={t.zoomOutLabel}
            title={t.zoomOutLabel}
            className="w-10 h-10 sm:w-8 sm:h-8 short:w-8 short:h-8 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70"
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
            className="w-10 h-10 sm:w-8 sm:h-8 short:w-8 short:h-8 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70"
          >
            +
          </button>
          <div className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-0.5" />
          <button
            type="button"
            onClick={fitToScreen}
            className="px-3 sm:px-2.5 h-10 sm:h-8 short:h-8 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70"
          >
            {t.fitScreen}
          </button>
        </div>

        {/* Dynamic Branch Legend (Desktop/Large Tablet with tall viewport only — never collides in mobile landscape) */}
        <div className="hidden lg:flex short:hidden fixed bottom-4 right-[max(1rem,env(safe-area-inset-right))] z-20 items-center gap-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3.5 py-2 rounded-2xl shadow border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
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
      <OutlineView
        course={course}
        flatNodes={flatNodes}
        lang={lang}
        t={t}
        headerHeight={headerHeight}
        isOutlineMode={isOutlineMode}
        getBranchColor={getBranchColor}
        getBranchLabel={getBranchLabel}
      />

      {/* ==================== DETAIL SYARAH DRAWER ==================== */}
      <SyarahDrawer
        selectedNode={selectedNode}
        selectedIndex={selectedIndex}
        totalNodes={totalCount}
        isMastered={selectedNode ? masteredIds.has(selectedNode.id) : false}
        activeTab={activeTab}
        lang={lang}
        t={t}
        headerHeight={headerHeight}
        getBranchColor={getBranchColor}
        getBranchLabel={getBranchLabel}
        onClose={handleCloseDrawer}
        onChangeTab={setActiveTab}
        onToggleMastery={toggleMastery}
        onNavigateRelative={navigateRelative}
      />
    </div>
  );
}
