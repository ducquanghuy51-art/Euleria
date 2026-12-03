'use client';

import React from 'react';
import { ArrowRight, BookOpen, Check, Lock, Sparkles } from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LearningPathSeries,
  LibraryEntry,
} from '../types/store';
import { calculateSeriesProgress, formatVND } from '../utils/storeLogic';

interface LearningPathsBentoProps {
  seriesList: LearningPathSeries[];
  documents: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  onSelectDocument: (doc: AcademicDocument, tab?: 'preview' | 'details') => void;
  onCompleteSeriesBundle: (series: LearningPathSeries) => void;
}

export const LearningPathsBento: React.FC<LearningPathsBentoProps> = ({
  seriesList,
  documents,
  library,
  onSelectDocument,
  onCompleteSeriesBundle,
}) => {
  const activeTier = ENABLE_LATEX_SALES ? 'master' : 'standard';
  const primarySeries = seriesList[0];
  const secondarySeries = seriesList.slice(1);
  const primaryProgress = calculateSeriesProgress(primarySeries, documents, library, activeTier);

  const primarySeriesDocs = primarySeries.documentIds
    .map((id) => documents.find((d) => d.id === id))
    .filter((d): d is AcademicDocument => Boolean(d));

  return (
    <section
      id="learning-paths"
      aria-labelledby="bento-paths-heading"
      className="py-10 sm:py-14 border-b border-slate-200/80 dark:border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
              01. LỘ TRÌNH HỌC THUẬT & BỘ SƯU TẬP CHUYÊN ĐỀ
            </div>
            <h2
              id="bento-paths-heading"
              className="mt-1.5 font-serif-academic text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC] text-balance"
            >
              Theo dõi Tiến độ Sưu tầm & Hoàn thiện Lộ trình Olympic
            </h2>
          </div>
          <p className="text-sm text-[#475569] dark:text-slate-400 max-w-md">
            Sở hữu trọn bộ theo từng Module chuyên đề để nắm vững bức tranh toàn cảnh và nhận ngay
            ưu đãi{' '}
            <span className="font-mono-tabular font-semibold text-amber-600 dark:text-amber-400">
              25% – 30%
            </span>{' '}
            cho các chuyên khảo PDF còn thiếu.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Primary Bento Cell (8 cols): Flagship 4-Module Number Theory Series */}
          <div className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Top Kicker & Completion Status */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-white/10">
                <div className="flex items-center gap-2 text-xs font-mono-tabular text-amber-700 dark:text-amber-400 font-semibold">
                  <Sparkles className="w-4 h-4" />
                  <span>{primarySeries.badgeText.toUpperCase()}</span>
                  <span aria-hidden="true">·</span>
                  <span>ƯU ĐÃI HOÀN THIỆN -{primarySeries.completionDiscountPercent}%</span>
                </div>
                <span className="text-xs font-mono-tabular font-semibold text-indigo-600 dark:text-indigo-400">
                  Đã sở hữu {primaryProgress.ownedCount}/{primaryProgress.totalCount} chuyên đề (
                  {primaryProgress.progressPercent}%)
                </span>
              </div>

              {/* Title & Psychological Trigger Copy */}
              <h3 className="mt-4 font-serif-academic text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white">
                {primarySeries.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                {primarySeries.description}
              </p>

              {/* Gamified Ownership Progress Banner */}
              <div className="mt-5 p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900/90 border border-slate-200/80 dark:border-white/10">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm font-medium text-[#0F172A] dark:text-slate-100">
                  <span>
                    {primaryProgress.isComplete ? (
                      'Chúc mừng! Bạn đã sở hữu trọn bộ 4/4 chuyên đề trong Bộ Số học Olympic.'
                    ) : (
                      <>
                        Bạn đã sở hữu{' '}
                        <strong className="font-mono-tabular text-indigo-600 dark:text-indigo-400">
                          {primaryProgress.ownedCount}/{primaryProgress.totalCount}
                        </strong>{' '}
                        chuyên đề trong Bộ Số học Olympic. Hoàn thiện bộ sưu tập ngay để nhận ưu đãi{' '}
                        <strong className="font-mono-tabular text-amber-600 dark:text-amber-400">
                          {primarySeries.completionDiscountPercent}%
                        </strong>
                        !
                      </>
                    )}
                  </span>
                  <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400 shrink-0">
                    Tiến độ bộ sưu tập: {primaryProgress.progressPercent}%
                  </span>
                </div>

                {/* Progress Bar Track */}
                <div className="mt-2.5 w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-600 to-amber-500 transition-all duration-300"
                    style={{ width: `${primaryProgress.progressPercent}%` }}
                  />
                </div>
              </div>

              {/* 4 Module Cards Step-by-Step */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {primarySeriesDocs.map((doc) => {
                  const ownedEntry = library[doc.id];
                  const isOwned = Boolean(ownedEntry);
                  const displayPrice = ENABLE_LATEX_SALES ? doc.masterPrice : doc.standardPrice;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => onSelectDocument(doc, 'details')}
                      className={`group p-4 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between ${
                        isOwned
                          ? 'bg-slate-50/70 dark:bg-slate-900/50 border-slate-200/80 dark:border-white/10'
                          : 'bg-white dark:bg-slate-900 border-indigo-200/80 dark:border-indigo-500/30 hover:border-indigo-500'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
                          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                            MODULE 0{doc.moduleOrder} · {doc.code}
                          </span>
                          {isOwned ? (
                            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-sans font-medium">
                              <Check className="w-3.5 h-3.5" />
                              Đã sở hữu ({ownedEntry.progressPercent}%)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-sans font-medium">
                              <Lock className="w-3 h-3" />
                              Chưa sở hữu
                            </span>
                          )}
                        </div>
                        <h4 className="mt-1.5 font-serif-academic font-semibold text-sm sm:text-base text-[#0F172A] dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                          {doc.title}
                        </h4>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                          {doc.keyTheorems.slice(0, 2).join(' · ')}
                        </p>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-white/5 flex items-center justify-between text-xs">
                        <span className="font-mono-tabular text-slate-500 dark:text-slate-400">
                          {doc.pages} trang · Cấp độ {doc.level}
                        </span>
                        <span className="font-mono-tabular font-semibold text-[#0F172A] dark:text-white">
                          {isOwned ? 'Đọc ngay →' : formatVND(displayPrice)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Bundle Action Footer */}
            <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                {primaryProgress.isComplete ? (
                  <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
                    Bạn đã mở khóa toàn bộ 4 Module trong lộ trình Số học này.
                  </p>
                ) : (
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Trọn gói {primaryProgress.missingDocs.length} chuyên đề còn thiếu (
                      {ENABLE_LATEX_SALES ? 'Master Edition' : 'Bản PDF Chất lượng cao'}):
                    </span>
                    <span className="text-xs font-mono-tabular line-through text-slate-400">
                      {formatVND(primaryProgress.missingMasterOriginalTotal)}
                    </span>
                    <span className="text-lg font-mono-tabular font-bold text-[#0F172A] dark:text-white">
                      {formatVND(primaryProgress.missingMasterDiscountedTotal)}
                    </span>
                    <span className="text-xs font-mono-tabular text-amber-700 dark:text-amber-400 font-semibold">
                      (Tiết kiệm {formatVND(primaryProgress.savedAmount)})
                    </span>
                  </div>
                )}
              </div>

              {!primaryProgress.isComplete && (
                <button
                  type="button"
                  onClick={() => onCompleteSeriesBundle(primarySeries)}
                  className="px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-amber-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    Hoàn thiện {primaryProgress.missingDocs.length} chuyên đề (-
                    {primarySeries.completionDiscountPercent}%)
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Right Bento Column (4 cols): 2 Secondary Series Cards Stacked */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {secondarySeries.map((series) => {
              const progress = calculateSeriesProgress(series, documents, library, activeTier);
              const seriesDocs = series.documentIds
                .map((id) => documents.find((d) => d.id === id))
                .filter((d): d is AcademicDocument => Boolean(d));

              return (
                <div
                  key={series.id}
                  className="flex-1 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                      <span>{series.categoryFocus.toUpperCase()}</span>
                      <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                        Đã có {progress.ownedCount}/{progress.totalCount}
                      </span>
                    </div>

                    <h3 className="mt-2 font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white">
                      {series.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#475569] dark:text-slate-400 leading-relaxed">
                      {series.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="mt-3.5 w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full bg-indigo-600 transition-all duration-300"
                        style={{ width: `${progress.progressPercent}%` }}
                      />
                    </div>

                    {/* Compact Module List */}
                    <div className="mt-4 space-y-2">
                      {seriesDocs.map((doc) => {
                        const isOwned = Boolean(library[doc.id]);
                        return (
                          <div
                            key={doc.id}
                            onClick={() => onSelectDocument(doc, 'preview')}
                            className="flex items-center justify-between gap-2 py-1.5 px-2.5 rounded-lg bg-[#FAF8F5] dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs cursor-pointer transition-colors"
                          >
                            <div className="min-w-0 flex items-center gap-2">
                              <span className="font-mono-tabular text-[11px] text-slate-400">
                                M.{doc.moduleOrder}
                              </span>
                              <span className="font-medium text-[#0F172A] dark:text-slate-200 truncate">
                                {doc.title}
                              </span>
                            </div>
                            {isOwned ? (
                              <span className="text-emerald-600 dark:text-emerald-400 font-mono-tabular text-[11px] shrink-0">
                                Đã mua
                              </span>
                            ) : (
                              <span className="text-indigo-600 dark:text-indigo-400 font-mono-tabular text-[11px] shrink-0 inline-flex items-center gap-1">
                                <BookOpen className="w-3 h-3" /> Đọc thử
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Footer */}
                  <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                    <div className="text-xs">
                      <span className="text-slate-400 block">
                        Ưu đãi trọn bộ (-{series.completionDiscountPercent}%):
                      </span>
                      <span className="font-mono-tabular font-bold text-sm text-[#0F172A] dark:text-white">
                        {formatVND(progress.missingMasterDiscountedTotal)}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={progress.isComplete}
                      onClick={() => onCompleteSeriesBundle(series)}
                      className="px-3.5 py-2 rounded-lg bg-[#4F46E5] hover:bg-indigo-500 disabled:bg-slate-300 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {progress.isComplete ? 'Đã hoàn tất' : 'Mua trọn lộ trình'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
