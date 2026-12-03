'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LearningPathSeries,
  LibraryEntry,
  PricingTier,
} from '../../types/store';
import { calculateSeriesProgress, formatVND } from '../../utils/storeLogic';

interface LearningPathsStripProps {
  seriesList: LearningPathSeries[];
  documents: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  isAuthenticated: boolean;
  onCompleteSeriesBundle: (series: LearningPathSeries) => void;
}

export const LearningPathsStrip: React.FC<LearningPathsStripProps> = ({
  seriesList,
  documents,
  library,
  isAuthenticated,
  onCompleteSeriesBundle,
}) => {
  const activeTier: PricingTier = ENABLE_LATEX_SALES ? 'master' : 'standard';

  return (
    <section
      id="learning-paths"
      aria-labelledby="paths-strip-heading"
      className="py-10 sm:py-12 border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
              01. LỘ TRÌNH CHUYÊN ĐỀ
            </div>
            <h2
              id="paths-strip-heading"
              className="mt-1 font-serif-academic text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC]"
            >
              Sưu tầm trọn bộ theo Lộ trình VMO / IMO
            </h2>
          </div>

          <Link
            href="/lo-trinh"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap shrink-0"
          >
            <span>Xem chi tiết {seriesList.length} lộ trình & bảng đối chiếu</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {seriesList.map((series) => {
            const seriesDocs = series.documentIds
              .map((id) => documents.find((d) => d.id === id))
              .filter((d): d is AcademicDocument => Boolean(d));
            const totalPages = seriesDocs.reduce((acc, d) => acc + d.pages, 0);
            const totalProblems = seriesDocs.reduce((acc, d) => acc + d.problemsCount, 0);
            const progress = calculateSeriesProgress(series, documents, library, activeTier);

            return (
              <div
                key={series.id}
                className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                    <span className="text-indigo-600 dark:text-indigo-400 font-semibold truncate">
                      {series.categoryFocus}
                    </span>
                    <span className="text-amber-700 dark:text-amber-400 font-semibold shrink-0">
                      Ưu đãi -{series.completionDiscountPercent}%
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                    {series.title}
                  </h3>

                  <p className="mt-1.5 text-xs text-[#475569] dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {series.subtitle}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                    <span>{seriesDocs.length} chuyên đề</span>
                    <span aria-hidden="true">·</span>
                    <span>{totalPages.toLocaleString('vi-VN')} trang</span>
                    <span aria-hidden="true">·</span>
                    <span>{totalProblems.toLocaleString('vi-VN')} bài toán</span>
                  </div>
                </div>

                <div className="pt-3.5 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                  <div>
                    {isAuthenticated && progress.ownedCount > 0 && (
                      <span className="block text-[11px] font-mono-tabular text-emerald-600 dark:text-emerald-400 font-medium">
                        Đã sở hữu {progress.ownedCount}/{progress.totalCount}
                      </span>
                    )}
                    <span className="font-mono-tabular font-bold text-sm text-[#0F172A] dark:text-white">
                      {progress.isComplete
                        ? 'Đã sở hữu trọn bộ'
                        : formatVND(progress.missingMasterDiscountedTotal)}
                    </span>
                  </div>

                  {progress.isComplete ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                      <CheckCircle2 className="w-4 h-4" />
                      Hoàn tất
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onCompleteSeriesBundle(series)}
                      className="px-3.5 py-2 rounded-lg bg-[#FAF8F5] dark:bg-slate-900 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-600 text-[#0F172A] dark:text-slate-200 border border-slate-200 dark:border-white/10 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Chọn trọn bộ
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
