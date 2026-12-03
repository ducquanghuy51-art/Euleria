'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Copy, FileCode2, Lock } from 'lucide-react';
import { AcademicDocument, ENABLE_LATEX_SALES, PricingTier } from '../../types/store';
import { formatVND, getDocumentPrice } from '../../utils/storeLogic';

interface PreviewReaderSheetProps {
  document: AcademicDocument;
  currentPageIndex: number;
  isOwned: boolean;
  selectedTier: PricingTier;
  onSelectPage: (index: number) => void;
  onAddToCart: (doc: AcademicDocument, tier: PricingTier) => void;
  onOpenCheckoutDirect: (doc: AcademicDocument, tier: PricingTier) => void;
}

export const PreviewReaderSheet: React.FC<PreviewReaderSheetProps> = ({
  document,
  currentPageIndex,
  isOwned,
  selectedTier,
  onSelectPage,
  onAddToCart,
  onOpenCheckoutDirect,
}) => {
  const [copiedLatex, setCopiedLatex] = useState(false);

  const previewPages = document.previewPages;
  const totalPreviewPages = previewPages.length;
  const activePage = previewPages[currentPageIndex] || previewPages[0];
  const isFinalPreviewPage = currentPageIndex === totalPreviewPages - 1;

  const handleCopyLatex = (latex: string) => {
    navigator.clipboard?.writeText(latex);
    setCopiedLatex(true);
    setTimeout(() => setCopiedLatex(false), 1800);
  };

  return (
    <>
      {/* Interactive Table of Contents Strip */}
      <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-mono-tabular uppercase font-semibold text-slate-500 dark:text-slate-400">
            Mục lục Tương tác (Nhấn vào từng chương để đọc trang mẫu & tóm tắt)
          </span>
          <span className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
            Trang mẫu {currentPageIndex + 1} / {totalPreviewPages}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {document.chapters.map((ch, idx) => {
            const isActive = currentPageIndex === idx;
            return (
              <button
                key={ch.number}
                type="button"
                onClick={() => onSelectPage(idx)}
                className={`text-left p-2.5 rounded-lg border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-600 dark:border-indigo-400'
                    : 'bg-[#FAF8F5] dark:bg-slate-900/60 border-slate-200/70 dark:border-white/10 hover:border-indigo-400'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
                  <span>{ch.number}</span>
                  <span>{ch.pageRange}</span>
                </div>
                <div className="mt-1 text-xs font-medium text-[#0F172A] dark:text-white line-clamp-2">
                  {ch.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Chapter Summary Callout */}
        {document.chapters[currentPageIndex] && (
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/10 text-xs text-[#475569] dark:text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <strong className="text-[#0F172A] dark:text-white">
                Tóm tắt {document.chapters[currentPageIndex].number}:{' '}
              </strong>
              {document.chapters[currentPageIndex].summary}
            </div>
          </div>
        )}
      </div>

      {/* Simulated Academic Monograph Page Sheet */}
      <div className="relative rounded-xl bg-[#FDFBF7] dark:bg-[#0D1322] border border-slate-300/90 dark:border-white/15 shadow-lg p-6 sm:p-10 font-serif-academic">
        {/* Top Running Header of Academic Book Page */}
        <div className="pb-3 mb-6 border-b border-slate-300 dark:border-slate-700 flex items-center justify-between text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
          <span>{activePage.headerTitle}</span>
          <span>
            TRANG {activePage.pageNumber} / {document.pages}
          </span>
        </div>

        {/* Section Heading */}
        <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white mb-4">
          {activePage.sectionHeading}
        </h3>

        {/* Formal Theorem Box */}
        <div className="my-5 p-4 sm:p-5 rounded-lg bg-[#F5F2EB] dark:bg-slate-900/90 border border-indigo-200 dark:border-indigo-500/30">
          <div className="text-xs font-mono-tabular font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 mb-1.5">
            {activePage.theoremTitle}
          </div>
          <p className="text-sm sm:text-base italic text-[#0F172A] dark:text-slate-100 leading-relaxed">
            {activePage.theoremStatement}
          </p>
        </div>

        {/* Proof / Derivation Paragraph */}
        <div className="my-5 font-sans">
          <div className="text-xs font-mono-tabular uppercase font-semibold text-slate-500 dark:text-slate-400 mb-1">
            Chứng minh & Phân tích Kỹ thuật:
          </div>
          <p className="text-sm text-[#0F172A] dark:text-slate-200 leading-relaxed">
            {activePage.proofOrDerivation}{' '}
            <span className="font-mono-tabular text-xs text-indigo-600 dark:text-indigo-400">
              ∎
            </span>
          </p>
        </div>

        {/* Interactive LaTeX Source Block (Gated by ENABLE_LATEX_SALES) */}
        {ENABLE_LATEX_SALES && (
          <div className="my-5 rounded-lg bg-slate-900 text-slate-100 p-4 font-mono-tabular text-xs overflow-x-auto border border-slate-800">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <FileCode2 className="w-3.5 h-3.5 text-amber-400" />
                Trích đoạn Mã nguồn LaTeX gốc (Gói Master Edition)
              </span>
              <button
                type="button"
                onClick={() => handleCopyLatex(activePage.latexSnippet)}
                className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                <span>{copiedLatex ? 'Đã sao chép .tex' : 'Chép mã LaTeX'}</span>
              </button>
            </div>
            <pre className="leading-relaxed text-amber-200/95 whitespace-pre-wrap">
              {activePage.latexSnippet}
            </pre>
          </div>
        )}

        {/* Olympiad Problem Box */}
        <div className="mt-6 p-4 sm:p-5 rounded-lg bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 font-sans">
          <div className="flex items-center justify-between text-xs font-mono-tabular font-semibold text-amber-700 dark:text-amber-400 mb-1">
            <span>BÀI TOÁN OLYMPIC TRỌNG TÂM · {activePage.olympiadProblem.source}</span>
          </div>
          <p className="text-sm font-medium text-[#0F172A] dark:text-white leading-relaxed">
            {activePage.olympiadProblem.statement}
          </p>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            <strong>Gợi ý tư duy:</strong> {activePage.olympiadProblem.hint}
          </p>
        </div>

        {/* Blur Fade-out Overlay on Final Preview Page (Page 5/5) */}
        {isFinalPreviewPage && !isOwned && (
          <div className="mt-6 -mx-6 -mb-6 sm:-mx-10 sm:-mb-10 pt-16 pb-8 px-6 sm:px-10 rounded-b-xl backdrop-blur-md bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/95 to-transparent dark:from-[#090D16] dark:via-[#090D16]/95 dark:to-transparent border-t border-amber-500/20 text-center font-sans">
            <div className="max-w-lg mx-auto">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono-tabular font-semibold text-amber-700 dark:text-amber-400 mb-2">
                <Lock className="w-3.5 h-3.5" />
                <span>BẢN ĐỌC THỬ KẾT THÚC TẠI TRANG MẪU 5/5</span>
              </div>
              <h4 className="font-serif-academic text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
                {ENABLE_LATEX_SALES
                  ? `Mở khóa toàn bộ ${document.pages} trang chuyên sâu + File LaTeX/PDF gốc và Lời giải chi tiết ngay lập tức`
                  : `Mở khóa toàn bộ ${document.pages} trang chuyên sâu + File PDF chất lượng cao và Lời giải chi tiết ngay lập tức`}
              </h4>
              <p className="mt-1.5 text-xs sm:text-sm text-[#475569] dark:text-slate-300">
                {ENABLE_LATEX_SALES
                  ? `Bao gồm trọn vẹn ${document.problemsCount} bài toán Olympic có lời giải bình luận đa chiều và mã nguồn chỉnh sửa trực tiếp.`
                  : `Bao gồm trọn vẹn ${document.problemsCount} bài toán Olympic có lời giải bình luận đa chiều trong ấn bản PDF vector sắc nét.`}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenCheckoutDirect(document, selectedTier)}
                  className="px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-amber-600 text-white text-xs sm:text-sm font-semibold shadow-sm cursor-pointer"
                >
                  Mở khóa ngay ({formatVND(getDocumentPrice(document, selectedTier))})
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(document, selectedTier)}
                  className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  Thêm vào giỏ hàng
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Page Turn Bar */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          disabled={currentPageIndex === 0}
          onClick={() => onSelectPage(Math.max(0, currentPageIndex - 1))}
          className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/15 disabled:opacity-40 text-xs font-medium text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Trang mẫu trước</span>
        </button>

        <div className="flex items-center gap-1.5">
          {previewPages.map((pg, idx) => (
            <button
              key={pg.pageNumber}
              type="button"
              onClick={() => onSelectPage(idx)}
              aria-label={`Xem trang mẫu ${idx + 1}`}
              className={`w-8 h-8 rounded-lg font-mono-tabular text-xs font-semibold transition-colors cursor-pointer ${
                currentPageIndex === idx
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={currentPageIndex === totalPreviewPages - 1}
          onClick={() => onSelectPage(Math.min(totalPreviewPages - 1, currentPageIndex + 1))}
          className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/15 disabled:opacity-40 text-xs font-medium text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span>Trang mẫu tiếp ({Math.min(totalPreviewPages, currentPageIndex + 2)}/{totalPreviewPages})</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </>
  );
};
