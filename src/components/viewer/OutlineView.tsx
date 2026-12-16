'use client';

import React from 'react';
import { CourseData, MindMapNode, UiLang } from '@/types/course';
import { UiStrings } from '@/lib/i18n';

interface OutlineViewProps {
  course: CourseData;
  flatNodes: MindMapNode[];
  lang: UiLang;
  t: UiStrings;
  headerHeight: number;
  isOutlineMode: boolean;
  getBranchColor: (branchId: string) => string;
  getBranchLabel: (branchId: string) => string;
}

export const OutlineView = React.memo(function OutlineView({
  course,
  flatNodes,
  lang,
  t,
  headerHeight,
  isOutlineMode,
  getBranchColor,
  getBranchLabel,
}: OutlineViewProps) {
  return (
    <section
      id="print-outline-view"
      style={{ paddingTop: `${headerHeight}px` }}
      className={`min-h-screen bg-slate-50 dark:bg-slate-950 select-text ${
        isOutlineMode ? 'block' : 'hidden'
      }`}
    >
      <div className="max-w-5xl mx-auto pl-[max(1rem,env(safe-area-inset-left))] pr-[max(1rem,env(safe-area-inset-right))] sm:pl-[max(1.5rem,env(safe-area-inset-left))] sm:pr-[max(1.5rem,env(safe-area-inset-right))] py-5 sm:py-6 short:py-4 pb-[max(4rem,env(safe-area-inset-bottom))]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 no-print">
          <div>
            <h2 className="font-ar-title text-lg sm:text-2xl font-bold text-[#1e3a5f] dark:text-sky-300">
              {t.outlineTitlePrefix} {lang === 'ar' ? course.arTitle : course.idTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {t.outlineSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 min-h-[42px] rounded-xl bg-[#1e3a5f] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold shadow inline-flex items-center gap-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/70 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
          >
            <svg aria-hidden="true" className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

        <div className="space-y-4">
          {flatNodes.map((node) => {
            const color = getBranchColor(node.branch);
            return (
              <article
                key={node.id}
                className="outline-card rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
                style={{ borderInlineStart: `6px solid ${color}` }}
              >
                <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-800/40">
                  <div className="min-w-0">
                    <h3
                      className="font-ar-title font-bold text-base sm:text-lg text-slate-900 dark:text-white"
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
                    className="text-[11px] font-bold px-2.5 py-1 rounded-full text-white shrink-0"
                    style={{ backgroundColor: color }}
                  >
                    {getBranchLabel(node.branch)}
                  </span>
                </div>

                <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div
                    dir="rtl"
                    className="font-ar-body syarah-content text-slate-800 dark:text-slate-200 min-w-0"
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
                    className="space-y-3 text-sm font-latin text-slate-700 dark:text-slate-300 syarah-content min-w-0"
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
  );
});
