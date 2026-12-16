'use client';

import React, { useEffect, useRef, useState } from 'react';
import { DrawerTab, MindMapNode, UiLang } from '@/types/course';
import { UiStrings } from '@/lib/i18n';

interface SyarahDrawerProps {
  selectedNode: MindMapNode | null;
  selectedIndex: number;
  totalNodes: number;
  isMastered: boolean;
  activeTab: DrawerTab;
  lang: UiLang;
  t: UiStrings;
  headerHeight: number;
  getBranchColor: (branchId: string) => string;
  getBranchLabel: (branchId: string) => string;
  onClose: () => void;
  onChangeTab: (tab: DrawerTab) => void;
  onToggleMastery: (nodeId: string) => void;
  onNavigateRelative: (step: number) => void;
}

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70';

export const SyarahDrawer = React.memo(function SyarahDrawer({
  selectedNode,
  selectedIndex,
  totalNodes,
  isMastered,
  activeTab,
  lang,
  t,
  headerHeight,
  getBranchColor,
  getBranchLabel,
  onClose,
  onChangeTab,
  onToggleMastery,
  onNavigateRelative,
}: SyarahDrawerProps) {
  const drawerBodyRef = useRef<HTMLDivElement | null>(null);
  const [swipeY, setSwipeY] = useState(0);
  const swipeStartY = useRef<number | null>(null);

  // Scroll drawer body to top on node/tab change
  useEffect(() => {
    if (drawerBodyRef.current) {
      drawerBodyRef.current.scrollTop = 0;
    }
  }, [selectedNode?.id, activeTab]);

  const handleSwipeStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 640 || window.innerHeight <= 520) return;
    swipeStartY.current = e.touches[0].clientY;
  };

  const handleSwipeMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (swipeStartY.current === null) return;
    const dy = e.touches[0].clientY - swipeStartY.current;
    if (dy > 0) {
      setSwipeY(dy);
    }
  };

  const handleSwipeEnd = () => {
    if (swipeStartY.current === null) return;
    const shouldClose = swipeY > 90;
    swipeStartY.current = null;
    setSwipeY(0);
    if (shouldClose) {
      onClose();
    }
  };

  const isRtl = lang === 'ar';
  const drawerDesktopSide = isRtl
    ? 'sm:left-0 sm:right-auto sm:border-r sm:border-l-0 short:left-0 short:right-auto short:border-r short:border-l-0'
    : 'sm:right-0 sm:left-auto sm:border-l sm:border-r-0 short:right-0 short:left-auto short:border-l short:border-r-0';
  const drawerClosedTransform = isRtl
    ? 'translate-y-full sm:translate-y-0 sm:-translate-x-full short:translate-y-0 short:-translate-x-full'
    : 'translate-y-full sm:translate-y-0 sm:translate-x-full short:translate-y-0 short:translate-x-full';
  const drawerEdgePadding = isRtl
    ? 'pl-[max(1rem,env(safe-area-inset-left))] pr-4'
    : 'pr-[max(1rem,env(safe-area-inset-right))] pl-4';

  const tabs = [
    { key: 'ar', label: t.tabAr },
    { key: 'trans', label: t.tabTrans },
    { key: 'id', label: t.tabId },
    { key: 'all', label: t.tabAll },
  ] as const;

  return (
    <>
      {/* Backdrop on mobile portrait AND mobile short-landscape */}
      {selectedNode && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="no-print fixed inset-0 bg-slate-900/45 backdrop-blur-[1px] z-40 sm:hidden short:block"
        />
      )}

      {/* Detail Syarah Drawer */}
      <aside
        role="dialog"
        aria-modal={Boolean(selectedNode)}
        aria-hidden={!selectedNode}
        aria-label={selectedNode ? selectedNode.arTitle : undefined}
        style={{
          ['--drawer-top' as string]: `${headerHeight}px`,
          transform: selectedNode && swipeY > 0 ? `translateY(${swipeY}px)` : undefined,
        }}
        className={`no-print fixed bottom-0 inset-x-0 h-[85dvh] rounded-t-3xl sm:rounded-none sm:top-[var(--drawer-top)] sm:bottom-0 sm:h-auto short:top-0 short:bottom-0 short:h-auto short:rounded-none ${drawerDesktopSide} sm:w-[480px] lg:w-[540px] short:w-[min(460px,90vw)] bg-white dark:bg-slate-900 border-t sm:border-t-0 short:border-t-0 border-slate-200 dark:border-slate-800 shadow-2xl z-50 ${
          swipeY > 0 ? '' : 'transition-transform duration-300'
        } flex flex-col ${
          selectedNode
            ? 'translate-y-0 sm:translate-x-0 short:translate-x-0 pointer-events-auto'
            : `${drawerClosedTransform} pointer-events-none`
        }`}
      >
        {/* Mobile Portrait Swipe-Down Handle */}
        <div
          onTouchStart={handleSwipeStart}
          onTouchMove={handleSwipeMove}
          onTouchEnd={handleSwipeEnd}
          className="sm:hidden short:hidden pt-2.5 pb-1.5 flex justify-center shrink-0 cursor-grab active:cursor-grabbing touch-none"
        >
          <div className="w-12 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>

        {selectedNode && (
          <>
            {/* Drawer Header: full in portrait/desktop, ultra-compact single-row (tabs + close) in mobile landscape */}
            <div
              onTouchStart={handleSwipeStart}
              onTouchMove={handleSwipeMove}
              onTouchEnd={handleSwipeEnd}
              className={`${drawerEdgePadding} pb-3 pt-1 sm:py-4 short:py-1.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900 shrink-0`}
            >
              {/* Full Title Row (hidden in short landscape; shown inside scrollable body instead) */}
              <div className="flex short:hidden items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span
                    className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white mb-1.5"
                    style={{ backgroundColor: getBranchColor(selectedNode.branch) }}
                  >
                    {getBranchLabel(selectedNode.branch)}
                  </span>
                  <h2
                    className="font-ar-title font-bold text-base sm:text-xl text-slate-900 dark:text-white leading-snug"
                    dir="rtl"
                  >
                    {selectedNode.arTitle}
                  </h2>
                  <p
                    className="text-xs sm:text-sm font-latin font-medium text-slate-600 dark:text-slate-400 mt-0.5"
                    dir="ltr"
                  >
                    {selectedNode.idTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.closeLabel}
                  title={t.closeLabel}
                  className={`w-10 h-10 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition shrink-0 flex items-center justify-center ${FOCUS_RING}`}
                >
                  <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* 4 View Tabs (+ inline Close button in short landscape mode) */}
              <div className="flex items-center gap-2 mt-3 short:mt-0">
                <div
                  role="tablist"
                  className="flex-1 flex sm:grid sm:grid-cols-4 gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800 text-xs font-semibold overflow-x-auto no-scrollbar"
                >
                  {tabs.map((tab) => {
                    const isActive = activeTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onChangeTab(tab.key)}
                        className={`shrink-0 flex-1 min-h-[38px] sm:min-h-[34px] short:min-h-[32px] px-2.5 sm:px-1.5 rounded-lg transition text-center whitespace-nowrap flex items-center justify-center ${FOCUS_RING} ${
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

                {/* Compact Close Button shown in short landscape */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.closeLabel}
                  title={t.closeLabel}
                  className={`hidden short:flex w-9 h-9 rounded-xl text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 bg-slate-200/60 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition shrink-0 items-center justify-center ${FOCUS_RING}`}
                >
                  <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Drawer Scrollable Body */}
            <div
              ref={drawerBodyRef}
              className={`flex-1 overflow-y-auto overscroll-contain custom-scroll ${drawerEdgePadding} py-4 sm:py-5 short:py-3 space-y-4 sm:space-y-5 short:space-y-3 select-text`}
            >
              {/* Node Heading inside scrollable body in short landscape so reading area gets ~73% of height */}
              <div className="hidden short:block pb-2 border-b border-slate-200 dark:border-slate-800">
                <span
                  className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full text-white mb-1"
                  style={{ backgroundColor: getBranchColor(selectedNode.branch) }}
                >
                  {getBranchLabel(selectedNode.branch)}
                </span>
                <h2
                  className="font-ar-title font-bold text-base text-slate-900 dark:text-white leading-snug"
                  dir="rtl"
                >
                  {selectedNode.arTitle}
                </h2>
                <p
                  className="text-xs font-latin font-medium text-slate-600 dark:text-slate-400 mt-0.5"
                  dir="ltr"
                >
                  {selectedNode.idTitle}
                </p>
              </div>

              {(activeTab === 'ar' || activeTab === 'all') && (
                <div
                  className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 p-4 sm:p-5 short:p-3.5"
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
                  className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 p-4 sm:p-5 short:p-3.5"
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
                  className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 p-4 sm:p-5 short:p-3.5"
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

            {/* Drawer Footer (Safe Area aware + compact in short landscape) */}
            <div
              className={`${drawerEdgePadding} pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] short:pt-1.5 short:pb-[max(0.45rem,env(safe-area-inset-bottom))] border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/95 flex items-center justify-between gap-2 shrink-0`}
            >
              <button
                type="button"
                disabled={selectedIndex <= 0}
                onClick={() => onNavigateRelative(-1)}
                aria-label={t.prevAriaLabel}
                title={t.prevAriaLabel}
                className={`min-h-[44px] short:min-h-[38px] min-w-[44px] short:min-w-[38px] px-3 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition flex items-center justify-center shrink-0 ${FOCUS_RING}`}
              >
                <span className="sm:hidden short:inline text-base leading-none" aria-hidden="true">
                  {isRtl ? '→' : '←'}
                </span>
                <span className="hidden sm:inline short:hidden">{t.prevBtn}</span>
              </button>

              <button
                type="button"
                aria-pressed={isMastered}
                onClick={() => onToggleMastery(selectedNode.id)}
                className={`flex-1 min-h-[44px] short:min-h-[38px] px-3 rounded-xl text-xs sm:text-sm short:text-xs font-bold transition flex items-center justify-center gap-1.5 border ${FOCUS_RING} ${
                  isMastered
                    ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                }`}
              >
                <span aria-hidden="true">{isMastered ? '✓' : '○'}</span>
                <span className="truncate">{isMastered ? t.markedDone : t.markDone}</span>
              </button>

              <button
                type="button"
                disabled={selectedIndex >= totalNodes - 1}
                onClick={() => onNavigateRelative(1)}
                aria-label={t.nextAriaLabel}
                title={t.nextAriaLabel}
                className={`min-h-[44px] short:min-h-[38px] min-w-[44px] short:min-w-[38px] px-3 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 transition flex items-center justify-center shrink-0 ${FOCUS_RING}`}
              >
                <span className="sm:hidden short:inline text-base leading-none" aria-hidden="true">
                  {isRtl ? '←' : '→'}
                </span>
                <span className="hidden sm:inline short:hidden">{t.nextBtn}</span>
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
});
