'use client';

import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LearningPathSeries,
  LibraryEntry,
} from '../types/store';
import { calculateSeriesProgress, formatVND } from '../utils/storeLogic';
import { LearningPathModuleCard } from './paths/LearningPathModuleCard';

interface LearningPathsBentoProps {
  seriesList: LearningPathSeries[];
  documents: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  isAuthenticated?: boolean;
  onSelectDocument: (doc: AcademicDocument, tab?: 'preview' | 'details') => void;
  onCompleteSeriesBundle: (series: LearningPathSeries) => void;
}

export const LearningPathsBento: React.FC<LearningPathsBentoProps> = ({
  seriesList,
  documents,
  library,
  isAuthenticated = false,
  onSelectDocument,
  onCompleteSeriesBundle,
}) => {
  const activeTier = ENABLE_LATEX_SALES ? 'master' : 'standard';

  return (
    <section
      id="learning-paths"
      aria-labelledby="bento-paths-heading"
      className="py-10 sm:py-12 border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
              01. CHI TIẾT CÁC CHUYÊN ĐỀ TRONG TỪNG LỘ TRÌNH
            </div>
            <h2
              id="bento-paths-heading"
              className="mt-1.5 font-serif-academic text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC] text-balance"
            >
              Cấu trúc Chuyên khảo & Mức ưu đãi Trọn bộ
            </h2>
          </div>
          <p className="text-sm text-[#475569] dark:text-slate-400 max-w-md">
            Mỗi lộ trình được sắp xếp theo trình tự học thuật từ nền tảng đến nâng cao. Nhấp vào
            từng chuyên khảo để đọc thử 5 trang mục lục.
          </p>
        </div>

        {/* Unified Vertical Stack of 3 Consistent Roadmap Bands */}
        <div className="space-y-8">
          {seriesList.map((series, index) => {
            const progress = calculateSeriesProgress(series, documents, library, activeTier);
            const seriesDocs = series.documentIds
              .map((id) => documents.find((d) => d.id === id))
              .filter((d): d is AcademicDocument => Boolean(d));

            const totalPages = seriesDocs.reduce((acc, d) => acc + d.pages, 0);
            const totalProblems = seriesDocs.reduce((acc, d) => acc + d.problemsCount, 0);
            const showProgress = isAuthenticated && progress.ownedCount > 0;

            const moduleGridCols =
              seriesDocs.length >= 4
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                : seriesDocs.length === 3
                  ? 'grid-cols-1 md:grid-cols-3'
                  : 'grid-cols-1 md:grid-cols-2';

            return (
              <div
                key={series.id}
                id={`path-${series.id}`}
                className="scroll-mt-20 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-6 sm:p-8 space-y-6"
              >
                {/* Band Header: Identical Grammar Across All 3 Series */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-white/10">
                  <div className="max-w-[70ch]">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular font-semibold text-indigo-600 dark:text-indigo-400">
                      <span>LỘ TRÌNH 0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{series.categoryFocus.toUpperCase()}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-700 dark:text-amber-400">
                        ƯU ĐÃI -{series.completionDiscountPercent}%
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif-academic text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white">
                      {series.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                      {series.description}
                    </p>
                  </div>

                  {/* Single Compact Metadata / Auth Progress Summary */}
                  <div className="shrink-0 lg:text-right space-y-2">
                    <div className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                      {seriesDocs.length} chuyên khảo · {totalPages.toLocaleString('vi-VN')} trang ·{' '}
                      {totalProblems.toLocaleString('vi-VN')} bài toán
                    </div>

                    {showProgress && (
                      <div className="lg:w-64 lg:ml-auto space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-mono-tabular font-semibold text-indigo-600 dark:text-indigo-400">
                          <span>Tiến độ sở hữu</span>
                          <span>
                            {progress.ownedCount}/{progress.totalCount} ({progress.progressPercent}%)
                          </span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-indigo-600 transition-all duration-300"
                            style={{ width: `${progress.progressPercent}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Sequential Modules Grid */}
                <div className={`grid ${moduleGridCols} gap-4`}>
                  {seriesDocs.map((doc) => {
                    const displayPrice = ENABLE_LATEX_SALES ? doc.masterPrice : doc.standardPrice;
                    return (
                      <LearningPathModuleCard
                        key={doc.id}
                        doc={doc}
                        ownedEntry={isAuthenticated ? library[doc.id] : undefined}
                        displayPrice={displayPrice}
                        onSelectDocument={onSelectDocument}
                      />
                    );
                  })}
                </div>

                {/* Unified Band Footer with Consistent Amber CTA */}
                <div className="pt-5 border-t border-slate-100 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    {progress.isComplete ? (
                      <p className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>
                          Bạn đã sở hữu toàn bộ {seriesDocs.length} chuyên khảo trong lộ trình này.
                        </span>
                      </p>
                    ) : (
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {showProgress
                            ? `Hoàn thiện ${progress.missingDocs.length} chuyên đề còn thiếu`
                            : `Trọn bộ ${progress.totalCount} chuyên đề`}{' '}
                          ({ENABLE_LATEX_SALES ? 'Master Edition' : 'Bản PDF Chất lượng cao'}):
                        </span>
                        <span className="text-xs font-mono-tabular line-through text-slate-400">
                          {formatVND(progress.missingMasterOriginalTotal)}
                        </span>
                        <span className="text-lg font-mono-tabular font-bold text-[#0F172A] dark:text-white">
                          {formatVND(progress.missingMasterDiscountedTotal)}
                        </span>
                        <span className="text-xs font-mono-tabular text-amber-700 dark:text-amber-400 font-semibold">
                          (Tiết kiệm {formatVND(progress.savedAmount)})
                        </span>
                      </div>
                    )}
                  </div>

                  {!progress.isComplete && (
                    <button
                      type="button"
                      onClick={() => onCompleteSeriesBundle(series)}
                      className="px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-amber-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>
                        {showProgress
                          ? `Hoàn thiện ${progress.missingDocs.length} cuốn (-${series.completionDiscountPercent}%)`
                          : `Chọn trọn lộ trình (-${series.completionDiscountPercent}%)`}
                      </span>
                      <ArrowRight className="w-4 h-4" />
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
