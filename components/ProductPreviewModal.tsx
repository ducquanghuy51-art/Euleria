'use client';

import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  FileCode2,
  FileText,
  Lock,
  ShoppingBag,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LibraryEntry,
  PricingTier,
} from '../types/store';
import { formatVND, getDocumentPrice } from '../utils/storeLogic';

interface ProductPreviewModalProps {
  document: AcademicDocument | null;
  initialTab?: 'preview' | 'details';
  allDocuments: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  onClose: () => void;
  onAddToCart: (doc: AcademicDocument, tier: PricingTier) => void;
  onAddFrequentlyBoughtTogether: (primaryDoc: AcademicDocument, companionDoc: AcademicDocument) => void;
  onOpenCheckoutDirect: (doc: AcademicDocument, tier: PricingTier) => void;
}

export const ProductPreviewModal: React.FC<ProductPreviewModalProps> = ({
  document,
  initialTab = 'preview',
  allDocuments,
  library,
  onClose,
  onAddToCart,
  onAddFrequentlyBoughtTogether,
  onOpenCheckoutDirect,
}) => {
  const defaultTier: PricingTier = ENABLE_LATEX_SALES ? 'master' : 'standard';
  const [activeTab, setActiveTab] = useState<'preview' | 'details'>(initialTab);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [selectedTier, setSelectedTier] = useState<PricingTier>(defaultTier);
  const [copiedLatex, setCopiedLatex] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
    setCurrentPageIndex(0);
    setSelectedTier(ENABLE_LATEX_SALES ? 'master' : 'standard');
  }, [document, initialTab]);

  if (!document) return null;

  const isOwned = Boolean(library[document.id]);
  const previewPages = document.previewPages;
  const totalPreviewPages = previewPages.length;
  const activePage = previewPages[currentPageIndex] || previewPages[0];
  const isFinalPreviewPage = currentPageIndex === totalPreviewPages - 1;

  const companionDoc =
    allDocuments.find((d) => document.frequentlyBoughtWithIds.includes(d.id) && d.id !== document.id) ||
    allDocuments.find((d) => d.id !== document.id);

  const companionBundleOriginalPrice = companionDoc
    ? ENABLE_LATEX_SALES
      ? document.masterPrice + companionDoc.masterPrice
      : document.standardPrice + companionDoc.standardPrice
    : 0;

  const handleCopyLatex = (latex: string) => {
    navigator.clipboard?.writeText(latex);
    setCopiedLatex(true);
    setTimeout(() => setCopiedLatex(false), 1800);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết và đọc thử chuyên khảo ${document.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto"
    >
      {/* Glass Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity"
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-[1260px] max-h-[92vh] rounded-2xl bg-[#FAF8F5] dark:bg-[#090D16] border border-slate-200 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden">
        {/* Top Modal Header Bar */}
        <div className="px-4 sm:px-6 py-4 bg-white/90 dark:bg-[#111827]/90 backdrop-blur-md border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400">
              <span>{document.code}</span>
              <span aria-hidden="true">·</span>
              <span>{document.category}</span>
              <span aria-hidden="true">·</span>
              <span>Cấp độ {document.level} (Độ khó {document.difficulty}/10)</span>
            </div>
            <h2 className="font-serif-academic text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white truncate">
              {document.title}
            </h2>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'preview'
                    ? 'bg-white dark:bg-[#111827] text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Xem trước 5 trang & Mục lục
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'details'
                    ? 'bg-white dark:bg-[#111827] text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Thông số & Đánh giá ({document.reviewsCount})
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ đọc thử"
              className="p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Scrollable Content Split */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-white/10">
          {/* Left / Center Column (8 cols): Interactive Look Inside OR Deep-Dive Specs */}
          <div className="lg:col-span-8 p-4 sm:p-6 md:p-8 space-y-6">
            {activeTab === 'preview' ? (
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
                          onClick={() => setCurrentPageIndex(idx)}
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
                    <span>TRANG {activePage.pageNumber} / {document.pages}</span>
                  </div>

                  {/* Section Heading */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white mb-4">
                    {activePage.sectionHeading}
                  </h3>

                  {/* Formal Theorem Box (No thick left border — clean all-around hairline border) */}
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

                  {/* Interactive LaTeX Source Block (Kept in codebase, gated by ENABLE_LATEX_SALES) */}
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

                  {/* CRO Trigger #1: Blur Fade-out Overlay on Final Preview Page (Page 5/5) */}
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
                    onClick={() => setCurrentPageIndex((p) => Math.max(0, p - 1))}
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
                        onClick={() => setCurrentPageIndex(idx)}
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
                    onClick={() =>
                      setCurrentPageIndex((p) => Math.min(totalPreviewPages - 1, p + 1))
                    }
                    className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/15 disabled:opacity-40 text-xs font-medium text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Trang mẫu tiếp ({currentPageIndex + 2}/5)</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              /* Deep-Dive Technical Specs & Verified Buyer Reviews Tab */
              <div className="space-y-6">
                {/* Technical Specifications Grid */}
                <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 p-6">
                  <h3 className="font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white mb-4">
                    Thông số Kỹ thuật của Ấn phẩm
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-slate-900">
                      <span className="text-slate-400 block">Tổng số trang</span>
                      <span className="font-mono-tabular text-base font-bold text-[#0F172A] dark:text-white mt-0.5 block">
                        {document.pages} trang A4
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-slate-900">
                      <span className="text-slate-400 block">Số bài toán Olympic</span>
                      <span className="font-mono-tabular text-base font-bold text-[#0F172A] dark:text-white mt-0.5 block">
                        {document.problemsCount} bài có giải
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-slate-900">
                      <span className="text-slate-400 block">Định dạng bàn giao</span>
                      <span className="font-mono-tabular text-base font-bold text-indigo-600 dark:text-indigo-400 mt-0.5 block">
                        {ENABLE_LATEX_SALES ? 'PDF + .TEX Vector' : 'PDF Vector Sắc nét'}
                      </span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-slate-900">
                      <span className="text-slate-400 block">Cập nhật & Dung lượng</span>
                      <span className="font-mono-tabular text-base font-bold text-[#0F172A] dark:text-white mt-0.5 block">
                        {document.updatedAt} ({document.fileSize})
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10">
                    <h4 className="text-xs font-mono-tabular uppercase font-semibold text-slate-500 dark:text-slate-400 mb-2">
                      Các Định lý & Kỹ thuật Trọng tâm trong Chuyên khảo:
                    </h4>
                    <div className="text-xs sm:text-sm text-[#0F172A] dark:text-slate-200 leading-relaxed">
                      {document.keyTheorems.join(' · ')}
                    </div>
                  </div>
                </div>

                {/* Verified Buyer Reviews */}
                <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white">
                        Đánh giá Xác thực từ Giáo viên & Học sinh Đội tuyển
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Điểm trung bình {document.rating.toFixed(1)}/5.0 từ {document.reviewsCount}{' '}
                        người mua đã xác thực ({document.downloadsCount} lượt tải)
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-amber-500 font-mono-tabular text-sm font-bold">
                      <Star className="w-4 h-4 fill-current" />
                      <span>{document.rating.toFixed(1)} / 5.0</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {document.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-semibold text-sm text-[#0F172A] dark:text-white">
                              {rev.reviewerName}
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              {' '}
                              · {rev.role} · {rev.organization}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono-tabular text-emerald-700 dark:text-emerald-400">
                            {ENABLE_LATEX_SALES
                              ? `✓ Đã sở hữu gói ${
                                  rev.verifiedTier === 'master' ? 'Master Edition' : 'Standard PDF'
                                }`
                              : '✓ Đã sở hữu Ấn bản PDF'}
                          </span>
                        </div>
                        <p className="mt-2 text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                          "{rev.comment}"
                        </p>
                        <div className="mt-2 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                          Kết quả thực tế: {rev.outcome}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Contiguous Purchase Column (4 cols): Pricing + Smart Upsell */}
          <div className="lg:col-span-4 p-4 sm:p-6 bg-white dark:bg-[#111827] flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              {/* Social Proof Header */}
              <div className="pb-4 border-b border-slate-100 dark:border-white/10">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                  <span>★ {document.rating.toFixed(1)}/5 ({document.reviewsCount} đánh giá)</span>
                  <span>{document.downloadsCount.toLocaleString('vi-VN')} lượt tải</span>
                </div>
                <p className="mt-1.5 text-xs text-[#475569] dark:text-slate-300">
                  Tác giả: <strong className="text-[#0F172A] dark:text-white">{document.authors.join(', ')}</strong>
                </p>
              </div>

              {/* CRO Trigger #4: Edition Selection (Master Edition gated behind ENABLE_LATEX_SALES) */}
              <div role="radiogroup" aria-label="Chọn phiên bản tài liệu" className="space-y-3">
                <div className="text-xs font-mono-tabular uppercase font-semibold text-slate-500 dark:text-slate-400">
                  {ENABLE_LATEX_SALES ? 'Lựa chọn Phiên bản Sở hữu:' : 'Thông tin Ấn bản Điện tử PDF:'}
                </div>

                {/* Option 1: Master Edition (Kept in codebase, only displayed when ENABLE_LATEX_SALES is true) */}
                {ENABLE_LATEX_SALES && (
                  <div
                    onClick={() => setSelectedTier('master')}
                    role="radio"
                    aria-checked={selectedTier === 'master'}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setSelectedTier('master');
                    }}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      selectedTier === 'master'
                        ? 'border-[#D97706] bg-amber-50/40 dark:bg-amber-950/20'
                        : 'border-slate-200 dark:border-white/10 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular font-bold text-amber-700 dark:text-amber-400 mb-1 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 shrink-0" />
                        BẢN CHUYÊN GIA (MASTER)
                      </span>
                      <span>PHỔ BIẾN NHẤT</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-serif-academic font-bold text-base text-[#0F172A] dark:text-white">
                        PDF + Mã nguồn LaTeX + Bộ đề
                      </span>
                      <span className="font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                        {formatVND(document.masterPrice)}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-1.5 text-xs text-[#475569] dark:text-slate-300">
                      {document.masterBonusItems.map((bonus, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                          <span>{bonus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Option 2: Standard PDF (Primary active edition when ENABLE_LATEX_SALES is false) */}
                <div
                  onClick={() => setSelectedTier('standard')}
                  role="radio"
                  aria-checked={selectedTier === 'standard'}
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setSelectedTier('standard');
                  }}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    selectedTier === 'standard'
                      ? 'border-indigo-600 bg-indigo-50/30 dark:bg-indigo-950/20'
                      : 'border-slate-200 dark:border-white/10 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-mono-tabular font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                        <FileText className="w-3.5 h-3.5 shrink-0" />
                        <span>ẤN BẢN ĐIỆN TỬ · STANDARD PDF</span>
                      </div>
                      <div className="font-serif-academic font-bold text-base text-[#0F172A] dark:text-white mt-0.5">
                        File PDF Vector Chất lượng cao ({document.pages} trang)
                      </div>
                    </div>
                    <span className="font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                      {formatVND(document.standardPrice)}
                    </span>
                  </div>

                  {ENABLE_LATEX_SALES ? (
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                      Bản PDF sắc nét in ấn trực tiếp, có bookmark mục lục từng chương (Không kèm mã
                      nguồn .tex).
                    </p>
                  ) : (
                    <ul className="mt-3 space-y-1.5 text-xs text-[#475569] dark:text-slate-300">
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                        <span>
                          Trọn bộ {document.pages} trang A4 PDF Vector sắc nét ({document.fileSize}),
                          hỗ trợ đọc trên mọi thiết bị & in ấn trực tiếp
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                        <span>
                          Đầy đủ {document.problemsCount} bài toán Olympic kèm lời giải chi tiết và
                          bình luận kỹ thuật
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                        <span>
                          Tích hợp Bookmark mục lục tương tác từng chương và quyền cập nhật trọn đời
                        </span>
                      </li>
                    </ul>
                  )}
                </div>
              </div>

              {/* Primary Purchase Actions */}
              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenCheckoutDirect(document, selectedTier)}
                  className="w-full py-3 px-4 rounded-xl bg-[#D97706] hover:bg-amber-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>
                    Mua ngay 1 chạm · {formatVND(getDocumentPrice(document, selectedTier))}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onAddToCart(document, selectedTier)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#4F46E5] hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    Thêm vào Giỏ hàng (
                    {ENABLE_LATEX_SALES
                      ? selectedTier === 'master'
                        ? 'Master Edition'
                        : 'Standard PDF'
                      : 'Ấn bản PDF'}
                    )
                  </span>
                </button>
              </div>

              {/* CRO Trigger #3: Smart Upsell & Frequently Bought Together */}
              {companionDoc && (
                <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
                    <span>THƯỜNG ĐƯỢC MUA CÙNG NHAU</span>
                    <span className="text-amber-600 dark:text-amber-400">GIẢM NGAY 20%</span>
                  </div>

                  <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                    Mua kèm thêm <strong>1 chuyên khảo PDF</strong> nữa để kích hoạt ưu đãi{' '}
                    <strong className="text-amber-600 dark:text-amber-400">
                      Giảm ngay 20% toàn bộ đơn hàng
                    </strong>
                    :
                  </p>

                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-white/10">
                    <div className="text-[11px] font-mono-tabular text-slate-400">
                      + {companionDoc.code} · {companionDoc.category}
                    </div>
                    <div className="text-xs font-semibold text-[#0F172A] dark:text-white line-clamp-1">
                      {companionDoc.title}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-xs font-mono-tabular">
                      <span className="text-slate-400 line-through">
                        Tổng: {formatVND(companionBundleOriginalPrice)}
                      </span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        Còn: {formatVND(Math.round(companionBundleOriginalPrice * 0.8))}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddFrequentlyBoughtTogether(document, companionDoc)}
                    className="w-full py-2 px-3 rounded-lg border border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    + Thêm cả bộ 2 chuyên khảo vào giỏ (-20%)
                  </button>
                </div>
              )}
            </div>

            {/* Instant Guarantee Footer */}
            <div className="pt-4 border-t border-slate-100 dark:border-white/10 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span>
                  {ENABLE_LATEX_SALES
                    ? 'Kích hoạt tải file PDF & LaTeX tức thì sau khi quét mã VietQR.'
                    : 'Kích hoạt tải file PDF tức thì sau khi quét mã VietQR.'}
                </span>
              </div>
              <div>Cập nhật miễn phí trọn đời các bản sửa lỗi & bổ sung đề IMO mới.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
