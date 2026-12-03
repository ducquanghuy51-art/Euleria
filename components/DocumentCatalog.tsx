'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  ShoppingBag,
  Star,
} from 'lucide-react';
import {
  AcademicCategory,
  AcademicDocument,
  AcademicLevel,
  ENABLE_LATEX_SALES,
  FileFormat,
  FilterState,
  LibraryEntry,
  PricingTier,
} from '../types/store';
import { BookMockup3D } from './BookMockup3D';
import { formatVND } from '../utils/storeLogic';

interface DocumentCatalogProps {
  documents: AcademicDocument[];
  totalCount: number;
  filters: FilterState;
  onUpdateFilters: (next: Partial<FilterState>) => void;
  onResetFilters: () => void;
  library: Record<string, LibraryEntry>;
  onOpenPreview: (doc: AcademicDocument, initialTab?: 'preview' | 'details') => void;
  onAddToCart: (doc: AcademicDocument, tier: PricingTier) => void;
  onOpenInLibrary: (docId: string) => void;
}

const ALL_CATEGORIES: Array<AcademicCategory | 'Tất cả'> = [
  'Tất cả',
  'Số học',
  'Dãy số & Giải tích',
  'Đại số',
  'Tổ hợp',
  'Hình học',
  'Tài liệu LaTeX',
];

const CATEGORIES = ALL_CATEGORIES.filter(
  (c) => ENABLE_LATEX_SALES || c !== 'Tài liệu LaTeX'
);

const OWNERSHIP_FILTERS: Array<FilterState['ownershipFilter']> = [
  'Tất cả',
  'Chưa sở hữu',
  'Đã mua',
  'Đang đọc',
];

const LEVELS: Array<AcademicLevel | 'Tất cả'> = ['Tất cả', 'VMO', 'IMO', 'Đại học'];
const ALL_FORMATS: Array<FileFormat | 'Tất cả'> = ['Tất cả', 'PDF', 'LaTeX Source', 'Combo'];
const FORMATS = ALL_FORMATS.filter((f) => ENABLE_LATEX_SALES || f !== 'LaTeX Source');

export const DocumentCatalog: React.FC<DocumentCatalogProps> = ({
  documents,
  totalCount,
  filters,
  onUpdateFilters,
  onResetFilters,
  library,
  onOpenPreview,
  onAddToCart,
  onOpenInLibrary,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const defaultBuyTier: PricingTier = ENABLE_LATEX_SALES ? 'master' : 'standard';

  return (
    <section
      id="catalog-section"
      aria-labelledby="catalog-heading"
      className="py-10 sm:py-14"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Section Heading & View Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
              02. DANH MỤC CHUYÊN KHẢO & TRA CỨU HỌC THUẬT
            </div>
            <h2
              id="catalog-heading"
              className="mt-1.5 font-serif-academic text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC]"
            >
              {ENABLE_LATEX_SALES
                ? 'Thư mục Ấn phẩm Toán Olympic & Mã nguồn LaTeX'
                : 'Thư mục Ấn phẩm Chuyên khảo Toán Olympic (Bản PDF)'}
            </h2>
          </div>

          {/* View Mode Segmented Switcher & Sort */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <label
                htmlFor="catalog-sort"
                className="text-xs font-medium text-[#475569] dark:text-slate-400 whitespace-nowrap"
              >
                Sắp xếp:
              </label>
              <select
                id="catalog-sort"
                value={filters.sortBy}
                onChange={(e) =>
                  onUpdateFilters({ sortBy: e.target.value as FilterState['sortBy'] })
                }
                className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 text-xs font-medium text-[#0F172A] dark:text-white focus:outline-none focus:border-indigo-600"
              >
                <option value="popular">Tải nhiều nhất tuần</option>
                <option value="rating">Điểm đánh giá cao nhất</option>
                <option value="difficulty-desc">Độ khó giảm dần (10 → 1)</option>
                <option value="price-asc">Giá tăng dần</option>
              </select>
            </div>

            <div
              role="group"
              aria-label="Chế độ hiển thị danh mục"
              className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/90"
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-[#111827] text-[#0F172A] dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Lưới Bìa 3D</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-3 py-1.5 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white dark:bg-[#111827] text-[#0F172A] dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>Bảng Chi tiết</span>
              </button>
            </div>
          </div>
        </div>

        {/* Smart Filter Bar */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 space-y-4 mb-8">
          {/* Row 1: Category Tabs + Search Input */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Lọc theo chuyên đề toán học"
              className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
            >
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filters.category === cat}
                  onClick={() => onUpdateFilters({ category: cat })}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filters.category === cat
                      ? 'bg-[#4F46E5] text-white font-semibold'
                      : 'bg-[#FAF8F5] dark:bg-slate-900 text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Instant Filter Search Input */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                aria-label="Tìm theo tên tài liệu, mã số hoặc định lý"
                value={filters.searchQuery}
                onChange={(e) => onUpdateFilters({ searchQuery: e.target.value })}
                placeholder="Tìm định lý (LTE, Zsigmondy...)"
                className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
              />
            </div>
          </div>

          {/* Row 2: Secondary Filters (Ownership Status, Level, Format, Difficulty Range) */}
          <div className="pt-3 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
            {/* Ownership Segmented Control */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-slate-500 dark:text-slate-400 font-medium">Trạng thái:</span>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200/70 dark:border-white/10">
                {OWNERSHIP_FILTERS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onUpdateFilters({ ownershipFilter: status })}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      filters.ownershipFilter === status
                        ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-2xs font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Level, Format & Difficulty Selects */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <label htmlFor="filter-level" className="text-slate-500 dark:text-slate-400">
                  Cấp độ:
                </label>
                <select
                  id="filter-level"
                  value={filters.level}
                  onChange={(e) =>
                    onUpdateFilters({ level: e.target.value as AcademicLevel | 'Tất cả' })
                  }
                  className="px-2.5 py-1 rounded-md bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-[#0F172A] dark:text-white"
                >
                  {LEVELS.map((lv) => (
                    <option key={lv} value={lv}>
                      {lv}
                    </option>
                  ))}
                </select>
              </div>

              {ENABLE_LATEX_SALES && (
                <div className="flex items-center gap-1.5">
                  <label htmlFor="filter-format" className="text-slate-500 dark:text-slate-400">
                    Định dạng:
                  </label>
                  <select
                    id="filter-format"
                    value={filters.format}
                    onChange={(e) =>
                      onUpdateFilters({ format: e.target.value as FileFormat | 'Tất cả' })
                    }
                    className="px-2.5 py-1 rounded-md bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-[#0F172A] dark:text-white"
                  >
                    {FORMATS.map((fmt) => (
                      <option key={fmt} value={fmt}>
                        {fmt}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex items-center gap-2">
                <label htmlFor="filter-difficulty" className="text-slate-500 dark:text-slate-400">
                  Độ khó tối thiểu:
                </label>
                <input
                  id="filter-difficulty"
                  type="range"
                  min={1}
                  max={10}
                  value={filters.minDifficulty}
                  onChange={(e) => onUpdateFilters({ minDifficulty: Number(e.target.value) })}
                  className="w-20 accent-indigo-600 cursor-pointer"
                />
                <span className="font-mono-tabular font-semibold text-indigo-600 dark:text-indigo-400">
                  ≥ {filters.minDifficulty}/10
                </span>
              </div>

              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Đặt lại</span>
              </button>
            </div>
          </div>
        </div>

        {/* Result Count Summary */}
        <div className="mb-5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>
            Hiển thị{' '}
            <strong className="font-mono-tabular text-[#0F172A] dark:text-white">
              {documents.length}
            </strong>{' '}
            / <span className="font-mono-tabular">{totalCount}</span> ấn phẩm chuyên khảo PDF
          </span>
          <span className="hidden sm:inline">
            {ENABLE_LATEX_SALES
              ? 'Nhấn vào "Xem trước 5 trang" trên bất kỳ ấn phẩm nào để đọc thử bản chế bản LaTeX'
              : 'Nhấn vào "Xem trước 5 trang" trên bất kỳ ấn phẩm nào để đọc thử nội dung PDF'}
          </span>
        </div>

        {/* Empty Filter State */}
        {documents.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 p-12 text-center">
            <h3 className="font-serif-academic text-xl font-bold text-[#0F172A] dark:text-white">
              Không tìm thấy chuyên khảo nào phù hợp với bộ lọc hiện tại
            </h3>
            <p className="mt-2 text-sm text-[#475569] dark:text-slate-400 max-w-md mx-auto">
              Hãy thử giảm ngưỡng độ khó hoặc chuyển trạng thái sở hữu về "Tất cả" để xem toàn bộ
              ấn phẩm Toán Olympic.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
            >
              Khôi phục toàn bộ danh mục
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* 3-Column 3D Book Grid View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {documents.map((doc) => {
              const ownedEntry = library[doc.id];
              const isOwned = Boolean(ownedEntry);

              return (
                <article
                  key={doc.id}
                  className="group rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 hover:border-indigo-500/60 dark:hover:border-indigo-400/50 transition-all duration-200 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Upper 3D Book Stage (Neutral Warm Backdrop) */}
                    <div
                      onClick={() => onOpenPreview(doc, 'preview')}
                      className="relative pt-7 pb-6 px-6 bg-[#F4F1EA] dark:bg-slate-900/90 border-b border-slate-200/70 dark:border-white/10 flex flex-col items-center justify-center cursor-pointer"
                    >
                      {/* Top Quiet Kicker Text (Zero-Pill Discipline) */}
                      <div className="w-full flex items-center justify-between text-[11px] font-mono-tabular text-slate-600 dark:text-slate-400 mb-4">
                        <span>
                          {doc.code} · MODULE 0{doc.moduleOrder}
                        </span>
                        {doc.isBestSeller ? (
                          <span className="font-semibold text-amber-700 dark:text-amber-400">
                            BÁN CHẠY NHẤT TUẦN
                          </span>
                        ) : (
                          <span>ĐỘ KHÓ {doc.difficulty}/10</span>
                        )}
                      </div>

                      <BookMockup3D document={doc} size="md" />

                      {/* Quick Hover Look Inside Affordance */}
                      <div className="mt-5 w-full flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 pt-3 border-t border-slate-300/60 dark:border-white/10">
                        <span className="inline-flex items-center gap-1.5 font-medium text-indigo-700 dark:text-indigo-400 group-hover:underline">
                          <BookOpen className="w-3.5 h-3.5" />
                          Xem trước 5 trang & Mục lục
                        </span>
                        <span className="font-mono-tabular">
                          ★ {doc.rating.toFixed(1)} ({doc.reviewsCount})
                        </span>
                      </div>
                    </div>

                    {/* Lower Editorial Content */}
                    <div className="p-6">
                      {/* Unboxed Metadata with Typographic Separators */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-medium text-indigo-600 dark:text-indigo-400">
                          {doc.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Cấp độ {doc.level}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{doc.pages} trang</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{doc.problemsCount} bài toán</span>
                      </div>

                      {/* Title */}
                      <h3
                        onClick={() => onOpenPreview(doc, 'details')}
                        className="mt-2 font-serif-academic text-lg sm:text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors cursor-pointer line-clamp-2"
                      >
                        {doc.title}
                      </h3>

                      <p className="mt-1.5 text-xs text-[#475569] dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {doc.description}
                      </p>

                      {/* Key Theorems Line */}
                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/5 text-xs text-slate-500 dark:text-slate-400 truncate">
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          Định lý:{' '}
                        </span>
                        {doc.keyTheorems.slice(0, 3).join(' · ')}
                      </div>
                    </div>
                  </div>

                  {/* Contiguous Card Footer: Pricing & Action */}
                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[11px] text-slate-400">
                        {ENABLE_LATEX_SALES ? 'PDF / Master + LaTeX:' : 'Ấn bản PDF Chất lượng cao:'}
                      </span>
                      <div className="flex items-baseline gap-1.5 font-mono-tabular">
                        {ENABLE_LATEX_SALES ? (
                          <>
                            <span className="text-base font-bold text-[#0F172A] dark:text-white">
                              {formatVND(doc.masterPrice)}
                            </span>
                            <span className="text-xs text-slate-400">
                              / {formatVND(doc.standardPrice)}
                            </span>
                          </>
                        ) : (
                          <span className="text-base font-bold text-[#0F172A] dark:text-white">
                            {formatVND(doc.standardPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    {isOwned ? (
                      <button
                        type="button"
                        onClick={() => onOpenInLibrary(doc.id)}
                        className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Đã mua ({ownedEntry.progressPercent}%)</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenPreview(doc, 'details')}
                          className="px-3 py-2 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-[#0F172A] dark:text-white whitespace-nowrap cursor-pointer"
                        >
                          Chi tiết
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToCart(doc, defaultBuyTier)}
                          aria-label={`Thêm ${doc.title} vào giỏ hàng`}
                          className="px-3.5 py-2 rounded-lg bg-[#D97706] hover:bg-amber-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Mua ngay</span>
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Compact Table View for Fast Academic Lookup */
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-white/10 bg-[#FAF8F5] dark:bg-slate-900/80 text-[11px] font-mono-tabular uppercase text-slate-500 dark:text-slate-400">
                    <th className="py-3.5 px-4">Mã số</th>
                    <th className="py-3.5 px-4">Chuyên khảo & Định lý Trọng tâm</th>
                    <th className="py-3.5 px-4">Chuyên đề · Cấp độ</th>
                    <th className="py-3.5 px-4 text-right">Độ khó</th>
                    <th className="py-3.5 px-4 text-right">Số trang</th>
                    <th className="py-3.5 px-4 text-right">Đánh giá</th>
                    <th className="py-3.5 px-4 text-right">
                      {ENABLE_LATEX_SALES ? 'Giá (PDF / Master)' : 'Giá Bản PDF'}
                    </th>
                    <th className="py-3.5 px-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-xs sm:text-sm">
                  {documents.map((doc) => {
                    const ownedEntry = library[doc.id];
                    const isOwned = Boolean(ownedEntry);

                    return (
                      <tr
                        key={doc.id}
                        className="hover:bg-slate-50/90 dark:hover:bg-slate-800/50 transition-colors"
                      >
                        <td className="py-4 px-4 font-mono-tabular text-xs font-semibold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                          {doc.code}
                        </td>
                        <td className="py-4 px-4 max-w-md">
                          <div
                            onClick={() => onOpenPreview(doc, 'details')}
                            className="font-serif-academic font-bold text-[#0F172A] dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer"
                          >
                            {doc.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {doc.keyTheorems.slice(0, 3).join(' · ')}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {doc.category} · {doc.level}
                        </td>
                        <td className="py-4 px-4 text-right font-mono-tabular text-xs font-semibold text-[#0F172A] dark:text-white whitespace-nowrap">
                          {doc.difficulty}/10
                        </td>
                        <td className="py-4 px-4 text-right font-mono-tabular text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                          {doc.pages} tr.
                        </td>
                        <td className="py-4 px-4 text-right font-mono-tabular text-xs text-amber-600 dark:text-amber-400 whitespace-nowrap">
                          <span className="inline-flex items-center justify-end gap-1">
                            <Star className="w-3.5 h-3.5 fill-current" />
                            {doc.rating.toFixed(1)} ({doc.downloadsCount})
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right font-mono-tabular whitespace-nowrap">
                          {ENABLE_LATEX_SALES ? (
                            <>
                              <span className="text-xs text-slate-400">
                                {formatVND(doc.standardPrice)} /{' '}
                              </span>
                              <span className="font-bold text-[#0F172A] dark:text-white">
                                {formatVND(doc.masterPrice)}
                              </span>
                            </>
                          ) : (
                            <span className="font-bold text-[#0F172A] dark:text-white">
                              {formatVND(doc.standardPrice)}
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => onOpenPreview(doc, 'preview')}
                              className="px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-white/15 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                            >
                              Đọc thử 5 tr.
                            </button>
                            {isOwned ? (
                              <button
                                type="button"
                                onClick={() => onOpenInLibrary(doc.id)}
                                className="px-2.5 py-1.5 rounded-md bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                              >
                                Đã sở hữu
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onAddToCart(doc, defaultBuyTier)}
                                className="px-2.5 py-1.5 rounded-md bg-[#D97706] hover:bg-amber-600 text-white text-xs font-semibold cursor-pointer"
                              >
                                + Giỏ
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
