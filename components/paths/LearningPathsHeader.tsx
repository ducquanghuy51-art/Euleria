'use client';

import React from 'react';
import { ArrowDownRight, BookCheck, LogIn } from 'lucide-react';
import { AcademicDocument, LearningPathSeries, LibraryEntry } from '../../types/store';

interface LearningPathsHeaderProps {
  seriesList: LearningPathSeries[];
  documents: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  onSignIn: () => Promise<void>;
}

export const LearningPathsHeader: React.FC<LearningPathsHeaderProps> = ({
  seriesList,
  documents,
  library,
  isAuthenticated,
  isAuthLoading,
  onSignIn,
}) => {
  const totalPages = documents.reduce((acc, doc) => acc + doc.pages, 0);
  const totalProblems = documents.reduce((acc, doc) => acc + doc.problemsCount, 0);
  const ownedCount = isAuthenticated ? Object.keys(library).length : 0;

  const scrollToSeries = (seriesId: string) => {
    const el = document.getElementById(`path-${seriesId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-labelledby="learning-paths-page-title"
      className="pt-8 pb-8 sm:pt-12 sm:pb-10 border-b border-slate-200/80 dark:border-white/10 bg-[#FAF8F5] dark:bg-[#090D16]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-6">
        {/* Title & Academic Scope */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-[68ch]">
            <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold tracking-wide mb-2">
              EULERIA PRESS · CHƯƠNG TRÌNH ĐÀO TẠO THEO CHUYÊN ĐỀ
            </div>
            <h1
              id="learning-paths-page-title"
              className="font-serif-academic text-2xl sm:text-4xl font-bold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-[1.15] text-balance"
            >
              Lộ trình Học thuật Toán Olympic (VMO → IMO)
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#475569] dark:text-slate-300 leading-relaxed">
              Hệ thống hóa chuyên sâu theo từng mảng kiến thức cốt lõi, giúp học sinh đội tuyển và
              giáo viên nắm trọn mạch định lý từ nền tảng đến bài toán IMO với ưu đãi trọn bộ{' '}
              <span className="font-mono-tabular font-semibold text-amber-700 dark:text-amber-400">
                25% – 30%
              </span>
              .
            </p>
          </div>

          {/* Real Computed Stats Strip */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-200/70 dark:border-white/10">
            <div>
              <dt className="text-[11px] font-mono-tabular uppercase text-slate-500 dark:text-slate-400">
                Chương trình
              </dt>
              <dd className="mt-0.5 font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                {seriesList.length} lộ trình
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-mono-tabular uppercase text-slate-500 dark:text-slate-400">
                Ấn phẩm
              </dt>
              <dd className="mt-0.5 font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                {documents.length} chuyên khảo
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-mono-tabular uppercase text-slate-500 dark:text-slate-400">
                Dung lượng
              </dt>
              <dd className="mt-0.5 font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                {totalPages.toLocaleString('vi-VN')} trang
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-mono-tabular uppercase text-slate-500 dark:text-slate-400">
                Hệ thống bài tập
              </dt>
              <dd className="mt-0.5 font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                {totalProblems.toLocaleString('vi-VN')} bài toán
              </dd>
            </div>
          </dl>
        </div>

        {/* Quick Jump Buttons + Contextual Auth Sync Note */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-slate-200/80 dark:border-white/10">
          <nav aria-label="Chuyển nhanh tới từng lộ trình" className="flex flex-wrap items-center gap-2">
            {seriesList.map((series, index) => (
              <button
                key={series.id}
                type="button"
                onClick={() => scrollToSeries(series.id)}
                className="px-3.5 py-2 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 hover:border-indigo-500 dark:hover:border-indigo-400 text-xs font-medium text-[#0F172A] dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span className="font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
                  0{index + 1}.
                </span>
                <span>{series.categoryFocus}</span>
                <span className="font-mono-tabular text-slate-400">
                  ({series.documentIds.length} cuốn · -{series.completionDiscountPercent}%)
                </span>
                <ArrowDownRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            ))}
          </nav>

          {isAuthenticated ? (
            <div className="inline-flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400">
              <BookCheck className="w-4 h-4 shrink-0" />
              <span>
                {ownedCount > 0
                  ? `Đã đồng bộ ${ownedCount}/${documents.length} chuyên khảo từ Thư viện — tự động khấu trừ vào chi phí lộ trình.`
                  : 'Thư viện cá nhân đã đồng bộ — chuyên khảo sở hữu sẽ được khấu trừ tự động.'}
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] dark:text-slate-400">
              <span>
                Đăng nhập để đồng bộ chuyên khảo đã mua và khấu trừ tự động chi phí lộ trình:
              </span>
              <button
                type="button"
                disabled={isAuthLoading}
                onClick={() => onSignIn()}
                className="inline-flex items-center gap-1 font-semibold text-indigo-600 dark:text-indigo-400 hover:underline disabled:opacity-60 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>{isAuthLoading ? 'Đang kết nối...' : 'Đăng nhập Google'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
