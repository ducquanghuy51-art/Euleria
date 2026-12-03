'use client';

import React from 'react';
import { Award, BookOpen, CheckCircle, Layers, TrendingUp } from 'lucide-react';
import { AcademicDocument, LearningPathSeries, LibraryEntry } from '../types/store';
import { calculateSeriesProgress } from '../utils/storeLogic';

interface AnalyticsViewProps {
  documents: AcademicDocument[];
  seriesList: LearningPathSeries[];
  library: Record<string, LibraryEntry>;
  onSelectSeries: () => void;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({
  documents,
  seriesList,
  library,
  onSelectSeries,
}) => {
  const ownedDocs = documents.filter((d) => Boolean(library[d.id]));
  const totalPagesAvailable = documents.reduce((acc, d) => acc + d.pages, 0);
  const totalProblemsAvailable = documents.reduce((acc, d) => acc + d.problemsCount, 0);

  const pagesRead = ownedDocs.reduce((acc, doc) => {
    const entry = library[doc.id];
    return acc + Math.round(((entry?.progressPercent || 0) / 100) * doc.pages);
  }, 0);

  const problemsMastered = ownedDocs.reduce((acc, doc) => {
    const entry = library[doc.id];
    return acc + Math.round(((entry?.progressPercent || 0) / 100) * doc.problemsCount);
  }, 0);

  const avgDifficulty =
    ownedDocs.length > 0
      ? (ownedDocs.reduce((acc, d) => acc + d.difficulty, 0) / ownedDocs.length).toFixed(1)
      : '0.0';

  const topCategories = Array.from(new Set(ownedDocs.map((d) => d.category)))
    .slice(0, 2)
    .join(' & ');

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-8">
        <div>
          <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
            TIẾN ĐỘ HỌC TẬP & THỐNG KÊ BỘ SƯU TẬP
          </div>
          <h1 className="mt-1.5 font-serif-academic text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
            Tiến độ Nghiên cứu Toán Olympic & Làm chủ Định lý
          </h1>
        </div>

        {/* 4 Summary Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Ấn phẩm đã sở hữu</span>
              <Layers className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="mt-2 text-2xl font-mono-tabular font-bold text-[#0F172A] dark:text-white">
              {ownedDocs.length} / {documents.length} quyển
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Độ phủ danh mục đạt{' '}
              {documents.length > 0 ? Math.round((ownedDocs.length / documents.length) * 100) : 0}%
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Số trang đã nghiên cứu</span>
              <BookOpen className="w-4 h-4 text-amber-600" />
            </div>
            <div className="mt-2 text-2xl font-mono-tabular font-bold text-[#0F172A] dark:text-white">
              {pagesRead} / {totalPagesAvailable} tr.
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Tương đương {Math.round(pagesRead * 0.45)} giờ nghiên cứu chuyên sâu
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Bài toán VMO/IMO đã giải</span>
              <CheckCircle className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-2xl font-mono-tabular font-bold text-[#0F172A] dark:text-white">
              {problemsMastered} / {totalProblemsAvailable} bài
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Bao gồm lời giải chuẩn và bình luận mở rộng
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Độ khó trung bình bộ sưu tập</span>
              <Award className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="mt-2 text-2xl font-mono-tabular font-bold text-indigo-600 dark:text-indigo-400">
              VMO / IMO ({avgDifficulty})
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Trọng tâm: {topCategories || 'Chưa có chuyên đề'}
            </p>
          </div>
        </div>

        {/* Series Mastery Breakdown */}
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-serif-academic text-xl font-bold text-[#0F172A] dark:text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <span>Tiến độ Hoàn thiện theo từng Lộ trình Chuyên khảo</span>
            </h2>
            <button
              type="button"
              onClick={onSelectSeries}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              Hoàn thiện bộ sưu tập (-30%) →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {seriesList.map((s) => {
              const prog = calculateSeriesProgress(s, documents, library);
              return (
                <div
                  key={s.id}
                  className="p-5 rounded-xl bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200/80 dark:border-white/10 space-y-3"
                >
                  <div className="flex items-center justify-between text-xs font-mono-tabular">
                    <span className="text-indigo-600 dark:text-indigo-400 font-semibold">
                      {s.categoryFocus}
                    </span>
                    <span className="font-bold text-[#0F172A] dark:text-white">
                      {prog.ownedCount}/{prog.totalCount} Module ({prog.progressPercent}%)
                    </span>
                  </div>
                  <h3 className="font-serif-academic font-bold text-base text-[#0F172A] dark:text-white">
                    {s.title}
                  </h3>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-indigo-600"
                      style={{ width: `${prog.progressPercent}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {prog.isComplete
                      ? 'Đã sở hữu trọn bộ chuyên đề.'
                      : `Còn thiếu ${prog.missingDocs.length} chuyên đề để nhận ưu đãi -${s.completionDiscountPercent}%.`}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
