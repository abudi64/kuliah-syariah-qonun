'use client';

import React, { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { COURSES, getMasteryStorageKey } from '@/data/courses';
import { usePreferences } from '@/components/PreferencesProvider';
import { UI_STRINGS } from '@/lib/i18n';
import { countTreeNodes } from '@/lib/tree';
import { getStoredStringArray } from '@/lib/storage';
import { normalizeSearchText } from '@/lib/text';

const ALL_SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

function subscribeStorage(callback: () => void) {
  window.addEventListener('storage', callback);
  return () => window.removeEventListener('storage', callback);
}

function getProgressSnapshot(): string {
  const map: Record<string, number> = {};
  for (const course of COURSES) {
    map[course.slug] = getStoredStringArray(getMasteryStorageKey(course.slug)).length;
  }
  return JSON.stringify(map);
}

function getProgressServerSnapshot(): string {
  return '{}';
}

export function PortalHome() {
  const { lang, setLang, isDark, toggleTheme } = usePreferences();
  const t = UI_STRINGS[lang];

  const [selectedSemester, setSelectedSemester] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');

  const progressJson = useSyncExternalStore(
    subscribeStorage,
    getProgressSnapshot,
    getProgressServerSnapshot
  );
  const progressMap = useMemo<Record<string, number>>(
    () => JSON.parse(progressJson) as Record<string, number>,
    [progressJson]
  );

  const filteredCourses = useMemo(() => {
    const q = normalizeSearchText(query);
    return COURSES.filter((course) => {
      if (selectedSemester !== 'all' && course.semester !== selectedSemester) {
        return false;
      }
      if (!q) return true;
      const hay = normalizeSearchText(
        `${course.arTitle} ${course.idTitle} ${course.descriptionAr} ${course.descriptionId} ${course.reference ?? ''} ${course.category}`
      );
      return hay.includes(q);
    });
  }, [selectedSemester, query]);

  const groupedBySemester = useMemo(() => {
    const groups = new Map<number, typeof filteredCourses>();
    for (const course of filteredCourses) {
      const list = groups.get(course.semester) ?? [];
      list.push(course);
      groups.set(course.semester, list);
    }
    return Array.from(groups.entries()).sort((a, b) => a[0] - b[0]);
  }, [filteredCourses]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-6xl mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] py-2.5 sm:py-3 short:py-1.5 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
            <div
              aria-hidden="true"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1e3a5f] text-white flex items-center justify-center font-ar-title font-bold text-lg sm:text-xl shadow-sm shrink-0"
            >
              م
            </div>
            <div className="min-w-0">
              <h1 className="font-ar-title font-bold text-sm sm:text-lg text-[#1e3a5f] dark:text-sky-300 leading-tight truncate">
                {t.portalTitle}
              </h1>
              <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 truncate">
                {t.portalSubtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Language Switcher */}
            <div
              className="inline-flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              role="group"
              aria-label="Language Switcher"
            >
              <button
                type="button"
                aria-pressed={lang === 'ar'}
                onClick={() => setLang('ar')}
                className={`px-2.5 min-h-[36px] sm:min-h-[32px] rounded-lg text-xs font-bold transition font-ar-title focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 ${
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
                onClick={() => setLang('id')}
                className={`px-2.5 min-h-[36px] sm:min-h-[32px] rounded-lg text-xs font-bold transition font-latin focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 ${
                  lang === 'id'
                    ? 'bg-[#1e3a5f] text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Indonesia
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.toggleThemeLabel}
              title={t.toggleThemeLabel}
              className="w-10 h-10 sm:w-9 sm:h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-amber-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70"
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

      {/* Main Content */}
      <main className="max-w-6xl mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] py-5 sm:py-8 short:py-4 pb-[max(2rem,env(safe-area-inset-bottom))] space-y-6 sm:space-y-8">
        {/* Search & Semester Filter Bar */}
        <section className="space-y-3.5 sm:space-y-4">
          <div className="relative max-w-lg">
            <svg
              aria-hidden="true"
              className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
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
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.portalSearchPlaceholder}
              className="w-full ps-10 pe-11 py-2.5 text-base sm:text-sm rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.clearSearchLabel}
                className="absolute end-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl flex items-center justify-center text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70"
              >
                ✕
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label={t.allSemesters}
            className="flex flex-nowrap overflow-x-auto no-scrollbar items-center gap-2 -mx-4 px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap sm:overflow-visible"
          >
            <button
              type="button"
              aria-pressed={selectedSemester === 'all'}
              onClick={() => setSelectedSemester('all')}
              className={`shrink-0 px-3.5 min-h-[38px] sm:min-h-[34px] rounded-xl text-xs font-bold border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 ${
                selectedSemester === 'all'
                  ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {t.allSemesters} ({COURSES.length})
            </button>
            {ALL_SEMESTERS.map((sem) => {
              const count = COURSES.filter((c) => c.semester === sem).length;
              const active = selectedSemester === sem;
              return (
                <button
                  key={sem}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedSemester(sem)}
                  className={`shrink-0 px-3 min-h-[38px] sm:min-h-[34px] rounded-xl text-xs font-semibold border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 ${
                    active
                      ? 'bg-[#1e3a5f] text-white border-[#1e3a5f] shadow-sm'
                      : count > 0
                        ? 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                        : 'bg-slate-100/80 dark:bg-slate-900/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                  }`}
                >
                  {t.semesterLabel(sem)}
                  {count > 0 && (
                    <span className="ms-1.5 px-1.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Course Grid Grouped by Semester */}
        {groupedBySemester.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-900/50 p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {t.emptySemester}
          </div>
        ) : (
          <div className="space-y-8">
            {groupedBySemester.map(([semester, courses]) => (
              <section key={semester} className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-6 rounded-full bg-[#1e3a5f] dark:bg-sky-400" />
                  <h2 className="font-ar-title font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                    {t.semesterLabel(semester)}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {courses.map((course) => {
                    const totalNodes = countTreeNodes(course.tree);
                    const doneNodes = Math.min(progressMap[course.slug] ?? 0, totalNodes);
                    const pct = totalNodes > 0 ? Math.round((doneNodes / totalNodes) * 100) : 0;

                    return (
                      <article
                        key={course.slug}
                        className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col justify-between"
                      >
                        <div className="p-5 sm:p-6 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#1e3a5f]/10 dark:bg-sky-900/40 text-[#1e3a5f] dark:text-sky-300">
                                {course.category}
                              </span>
                              {course.examTag && (
                                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300">
                                  {course.examTag}
                                </span>
                              )}
                            </div>
                            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                              {t.topicsCount(totalNodes)}
                            </span>
                          </div>

                          <div>
                            <Link
                              href={`/materi/${course.slug}`}
                              className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70"
                            >
                              <h3
                                dir="rtl"
                                className="font-ar-title font-bold text-xl text-slate-900 dark:text-white group-hover:text-blue-700 dark:group-hover:text-sky-300 transition"
                              >
                                {course.arTitle}
                              </h3>
                              <p
                                dir="ltr"
                                className="font-latin font-semibold text-sm text-slate-600 dark:text-slate-400 mt-0.5"
                              >
                                {course.idTitle}
                              </p>
                            </Link>
                          </div>

                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {lang === 'ar' ? course.descriptionAr : course.descriptionId}
                          </p>

                          {course.reference && (
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                              <strong className="font-semibold">{t.referenceLabel}</strong>{' '}
                              {course.reference}
                            </p>
                          )}

                          {/* Branch color pills */}
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {course.branches
                              .filter((b) => b.id !== 'root')
                              .map((b) => (
                                <span
                                  key={b.id}
                                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-lg"
                                >
                                  <span
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: b.hex }}
                                  />
                                  {lang === 'ar'
                                    ? b.shortArLabel ?? b.arLabel
                                    : b.shortIdLabel ?? b.idLabel}
                                </span>
                              ))}
                          </div>
                        </div>

                        {/* Footer: Mastery Progress + CTA */}
                        <div className="px-5 sm:px-6 py-4 bg-slate-50/80 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex-1 min-w-[140px]">
                            <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                              <span>{t.progressLabel(doneNodes, totalNodes, pct)}</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-emerald-500 transition-all duration-300"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>

                          <Link
                            href={`/materi/${course.slug}`}
                            className="px-4 min-h-[40px] inline-flex items-center justify-center rounded-xl bg-[#1e3a5f] hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs font-bold shadow-sm transition shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
                          >
                            {t.openMindMap}
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
