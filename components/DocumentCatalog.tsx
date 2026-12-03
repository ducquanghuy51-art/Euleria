'use client';

import React, { useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  FilterState,
  LibraryEntry,
  PricingTier,
} from '../types/store';
import { CatalogFilterBar } from './catalog/CatalogFilterBar';
import { CatalogGridCard } from './catalog/CatalogGridCard';
import { CatalogTableView } from './catalog/CatalogTableView';

interface DocumentCatalogProps {
  documents: AcademicDocument[];
  totalCount: number;
  filters: FilterState;
  isAuthenticated: boolean;
  onUpdateFilters: (next: Partial<FilterState>) => void;
  onResetFilters: () => void;
  library: Record<string, LibraryEntry>;
  onOpenPreview: (doc: AcademicDocument, initialTab?: 'preview' | 'details') => void;
  onAddToCart: (doc: AcademicDocument, tier: PricingTier) => void;
  onOpenInLibrary: (docId: string) => void;
}

export const DocumentCatalog: React.FC<DocumentCatalogProps> = ({
  documents,
  totalCount,
  filters,
  isAuthenticated,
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
              02. DANH MỤC CHUYÊN KHẢO
            </div>
            <h2
              id="catalog-heading"
              className="mt-1 font-serif-academic text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC]"
            >
              {ENABLE_LATEX_SALES
                ? 'Ấn phẩm Toán Olympic & Mã nguồn LaTeX'
                : 'Ấn phẩm Chuyên khảo Toán Olympic'}
            </h2>
          </div>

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
                <option value="popular">Thứ tự tuyển chọn</option>
                <option value="rating">Đánh giá thực tế</option>
                <option value="difficulty-desc">Độ khó giảm dần</option>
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
                <span>Lưới 3D</span>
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
                <span>Bảng thông số</span>
              </button>
            </div>
          </div>
        </div>

        {/* Streamlined Filter Bar */}
        <CatalogFilterBar
          filters={filters}
          isAuthenticated={isAuthenticated}
          onUpdateFilters={onUpdateFilters}
          onResetFilters={onResetFilters}
        />

        {/* Result Count Summary */}
        <div className="mb-5 text-xs text-slate-500 dark:text-slate-400">
          Hiển thị{' '}
          <strong className="font-mono-tabular text-[#0F172A] dark:text-white">
            {documents.length}
          </strong>{' '}
          / <span className="font-mono-tabular">{totalCount}</span> chuyên khảo
        </div>

        {documents.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 p-12 text-center">
            <h3 className="font-serif-academic text-xl font-bold text-[#0F172A] dark:text-white">
              Không tìm thấy chuyên khảo nào phù hợp với bộ lọc hiện tại
            </h3>
            <p className="mt-2 text-sm text-[#475569] dark:text-slate-400 max-w-md mx-auto">
              Hãy thử xóa từ khóa hoặc đặt lại bộ lọc để xem toàn bộ danh mục chuyên khảo.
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {documents.map((doc) => (
              <CatalogGridCard
                key={doc.id}
                doc={doc}
                ownedEntry={library[doc.id]}
                defaultBuyTier={defaultBuyTier}
                onOpenPreview={onOpenPreview}
                onAddToCart={onAddToCart}
                onOpenInLibrary={onOpenInLibrary}
              />
            ))}
          </div>
        ) : (
          <CatalogTableView
            documents={documents}
            library={library}
            defaultBuyTier={defaultBuyTier}
            onOpenPreview={onOpenPreview}
            onAddToCart={onAddToCart}
            onOpenInLibrary={onOpenInLibrary}
          />
        )}
      </div>
    </section>
  );
};
