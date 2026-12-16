'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { CourseData, MindMapNode, UiLang } from '@/types/course';
import { UiStrings } from '@/lib/i18n';

interface ViewerHeaderProps {
  headerRef: React.RefObject<HTMLElement | null>;
  searchInputRef: React.RefObject<HTMLInputElement | null>;
  course: CourseData;
  lang: UiLang;
  isDark: boolean;
  t: UiStrings;
  masteredCount: number;
  totalCount: number;
  progressPct: number;
  searchQuery: string;
  searchOpen: boolean;
  searchMatches: MindMapNode[];
  showBilingualSub: boolean;
  isOutlineMode: boolean;
  getBranchColor: (branchId: string) => string;
  onSwitchLang: (lang: UiLang) => void;
  onToggleBilingualSub: () => void;
  onToggleOutlineMode: () => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  onToggleTheme: () => void;
  onSearchChange: (value: string) => void;
  onSearchOpenChange: (open: boolean) => void;
  onSelectSearchMatch: (nodeId: string) => void;
}

const FOCUS_RING =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70';

export const ViewerHeader = React.memo(function ViewerHeader({
  headerRef,
  searchInputRef,
  course,
  lang,
  isDark,
  t,
  masteredCount,
  totalCount,
  progressPct,
  searchQuery,
  searchOpen,
  searchMatches,
  showBilingualSub,
  isOutlineMode,
  getBranchColor,
  onSwitchLang,
  onToggleBilingualSub,
  onToggleOutlineMode,
  onExpandAll,
  onCollapseAll,
  onToggleTheme,
  onSearchChange,
  onSearchOpenChange,
  onSelectSearchMatch,
}: ViewerHeaderProps) {
  const isRtl = lang === 'ar';
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (searchBoxRef.current && !searchBoxRef.current.contains(target)) {
        onSearchOpenChange(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [onSearchOpenChange]);

  // Focus search input when opening mobile search bar
  const handleToggleMobileSearch = () => {
    setMobileMenuOpen(false);
    setMobileSearchOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => searchInputRef.current?.focus(), 20);
      } else {
        onSearchOpenChange(false);
      }
      return next;
    });
  };

  return (
    <header
      ref={headerRef}
      id="top-header"
      className="no-print fixed top-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 shadow-sm"
    >
      <div className="max-w-full mx-auto pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] sm:pl-[max(1.25rem,env(safe-area-inset-left))] sm:pr-[max(1.25rem,env(safe-area-inset-right))] py-2 sm:py-2.5 short:py-1.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2">
        {/* Brand, Back to Portal & Progress */}
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 lg:flex-initial">
          <Link
            href="/"
            className={`min-w-[40px] min-h-[40px] sm:min-h-[36px] px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700 transition shrink-0 inline-flex items-center justify-center gap-1 ${FOCUS_RING}`}
            title={t.backToPortal}
            aria-label={t.backToPortal}
          >
            <span aria-hidden="true">{isRtl ? '→' : '←'}</span>
            <span className="hidden sm:inline">{t.backToPortal}</span>
          </Link>

          <div className="min-w-0 flex-1">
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
              <div className="w-16 sm:w-28 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden shrink-0">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap truncate">
                {t.progressLabel(masteredCount, totalCount, progressPct)}
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Compact Action Buttons (< lg) */}
        <div className="flex lg:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleToggleMobileSearch}
            aria-label={t.searchToggleLabel}
            aria-expanded={mobileSearchOpen}
            title={t.searchToggleLabel}
            className={`relative w-10 h-10 rounded-xl border transition flex items-center justify-center ${FOCUS_RING} ${
              mobileSearchOpen || searchQuery.trim()
                ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
            }`}
          >
            <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {searchQuery.trim() && (
              <span className="absolute -top-1 -end-1 min-w-[16px] h-4 px-1 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
                {searchMatches.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleOutlineMode}
            aria-pressed={isOutlineMode}
            aria-label={isOutlineMode ? t.mapMode : t.readMode}
            title={isOutlineMode ? t.mapMode : t.readMode}
            className={`min-h-[40px] px-2.5 rounded-xl text-xs font-semibold bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition inline-flex items-center gap-1.5 ${FOCUS_RING}`}
          >
            <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h10"
              />
            </svg>
            <span className="hidden sm:inline">
              {isOutlineMode ? t.mapMode : t.readMode}
            </span>
          </button>

          {/* Mobile Overflow Settings Menu */}
          <div ref={mobileMenuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen((prev) => !prev);
                onSearchOpenChange(false);
              }}
              aria-label={t.menuLabel}
              aria-expanded={mobileMenuOpen}
              title={t.menuLabel}
              className={`w-10 h-10 rounded-xl border transition flex items-center justify-center ${FOCUS_RING} ${
                mobileMenuOpen
                  ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6h.01M12 12h.01M12 18h.01"
                />
              </svg>
            </button>

            {mobileMenuOpen && (
              <div className="absolute end-0 mt-2 w-64 max-h-[calc(100dvh-4.25rem)] overflow-y-auto overscroll-contain custom-scroll rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-3 short:p-2.5 space-y-2.5 short:space-y-2 z-50">
                <div className="text-[11px] font-bold uppercase tracking-wide text-slate-400 dark:text-slate-500 px-1">
                  {t.settingsTitle}
                </div>

                {/* Language Switcher */}
                <div
                  className="grid grid-cols-2 p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  role="group"
                  aria-label="Language Switcher"
                >
                  <button
                    type="button"
                    aria-pressed={lang === 'ar'}
                    onClick={() => onSwitchLang('ar')}
                    className={`min-h-[38px] rounded-lg text-xs font-bold transition font-ar-title ${FOCUS_RING} ${
                      lang === 'ar'
                        ? 'bg-[#1e3a5f] text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    العربية
                  </button>
                  <button
                    type="button"
                    aria-pressed={lang === 'id'}
                    onClick={() => onSwitchLang('id')}
                    className={`min-h-[38px] rounded-lg text-xs font-bold transition font-latin ${FOCUS_RING} ${
                      lang === 'id'
                        ? 'bg-[#1e3a5f] text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Indonesia
                  </button>
                </div>

                <button
                  type="button"
                  aria-pressed={showBilingualSub}
                  onClick={onToggleBilingualSub}
                  className={`w-full min-h-[40px] px-3 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center justify-between ${FOCUS_RING}`}
                >
                  <span>{showBilingualSub ? t.subShow : t.subHide}</span>
                  <span aria-hidden="true">{showBilingualSub ? '✓' : '○'}</span>
                </button>

                {!isOutlineMode && (
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        onExpandAll();
                        setMobileMenuOpen(false);
                      }}
                      className={`min-h-[40px] px-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 ${FOCUS_RING}`}
                    >
                      {t.expandAll}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onCollapseAll();
                        setMobileMenuOpen(false);
                      }}
                      className={`min-h-[40px] px-2.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 ${FOCUS_RING}`}
                    >
                      {t.collapseAll}
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onToggleTheme}
                  className={`w-full min-h-[40px] px-3 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-slate-700 flex items-center justify-between ${FOCUS_RING}`}
                >
                  <span className="text-slate-700 dark:text-slate-200">{t.toggleThemeLabel}</span>
                  {isDark ? (
                    <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  ) : (
                    <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            )}
          </div>
        </div>

        {/* Instant Search Bar (always visible on lg+, collapsible on mobile) */}
        <div
          ref={searchBoxRef}
          className={`relative w-full lg:w-auto lg:flex-1 lg:max-w-md lg:min-w-[200px] ${
            mobileSearchOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="relative flex items-center">
            <svg
              aria-hidden="true"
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
              onFocus={() => searchQuery.trim() && onSearchOpenChange(true)}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full ps-9 pe-20 py-2 lg:py-1.5 text-base sm:text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
            />
            {searchQuery.trim() && (
              <>
                <span className="absolute end-10 text-xs font-bold text-blue-600 dark:text-blue-400 pointer-events-none">
                  {searchMatches.length}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    onSearchOpenChange(false);
                  }}
                  aria-label={t.clearSearchLabel}
                  title={t.clearSearchLabel}
                  className={`absolute end-1 w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700 text-sm font-bold transition ${FOCUS_RING}`}
                >
                  ✕
                </button>
              </>
            )}
          </div>

          {/* Search Dropdown */}
          {searchOpen && searchQuery.trim() && (
            <div className="absolute inset-x-0 mt-1.5 max-h-[min(20rem,calc(100dvh-8.5rem))] overflow-y-auto overscroll-contain custom-scroll bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 divide-y divide-slate-100 dark:divide-slate-800">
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
                      setMobileSearchOpen(false);
                      onSelectSearchMatch(m.id);
                    }}
                    className={`w-full text-start px-3.5 py-2.5 min-h-[48px] hover:bg-slate-50 dark:hover:bg-slate-800 transition flex items-start justify-between gap-2 ${FOCUS_RING}`}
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

        {/* Desktop Toolbar Actions (lg+) */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <div
            className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-inner"
            role="group"
            aria-label="Language Switcher"
          >
            <button
              type="button"
              aria-pressed={lang === 'ar'}
              onClick={() => onSwitchLang('ar')}
              className={`px-2.5 min-h-[32px] rounded-lg text-xs font-bold transition font-ar-title ${FOCUS_RING} ${
                lang === 'ar'
                  ? 'bg-[#1e3a5f] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              العربية
            </button>
            <button
              type="button"
              aria-pressed={lang === 'id'}
              onClick={() => onSwitchLang('id')}
              className={`px-2.5 min-h-[32px] rounded-lg text-xs font-bold transition font-latin ${FOCUS_RING} ${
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
            aria-pressed={showBilingualSub}
            onClick={onToggleBilingualSub}
            className={`px-2.5 min-h-[36px] rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition ${FOCUS_RING}`}
          >
            {showBilingualSub ? t.subShow : t.subHide}
          </button>

          <button
            type="button"
            aria-pressed={isOutlineMode}
            onClick={onToggleOutlineMode}
            className={`px-2.5 min-h-[36px] rounded-xl text-xs font-semibold bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 hover:bg-blue-100 dark:hover:bg-blue-900/60 transition flex items-center gap-1.5 ${FOCUS_RING}`}
          >
            <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                onClick={onExpandAll}
                className={`px-2.5 min-h-[36px] rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition ${FOCUS_RING}`}
              >
                {t.expandAll}
              </button>
              <button
                type="button"
                onClick={onCollapseAll}
                className={`px-2.5 min-h-[36px] rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition ${FOCUS_RING}`}
              >
                {t.collapseAll}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={t.toggleThemeLabel}
            title={t.toggleThemeLabel}
            className={`w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center justify-center ${FOCUS_RING}`}
          >
            {isDark ? (
              <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            ) : (
              <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
  );
});
