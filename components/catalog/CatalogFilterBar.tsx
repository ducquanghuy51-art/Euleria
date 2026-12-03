'use client';

import React from 'react';
import { RotateCcw, Search } from 'lucide-react';
import {
  AcademicCategory,
  AcademicLevel,
  ENABLE_LATEX_SALES,
  FilterState,
} from '../../types/store';

interface CatalogFilterBarProps {
  filters: FilterState;
  isAuthenticated: boolean;
  onUpdateFilters: (next: Partial<FilterState>) => void;
  onResetFilters: () => void;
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

export const CatalogFilterBar: React.FC<CatalogFilterBarProps> = ({
  filters,
  isAuthenticated,
  onUpdateFilters,
  onResetFilters,
}) => {
  const hasActiveFilters =
    filters.category !== 'Tất cả' ||
    filters.level !== 'Tất cả' ||
    filters.ownershipFilter !== 'Tất cả' ||
    filters.searchQuery.trim().length > 0;

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 space-y-3 mb-6">
      {/* Row 1: Category Tabs + Search + Level */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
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

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
          <div className="relative flex-1 sm:w-60">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Tìm theo tên chuyên khảo, mã số hoặc định lý"
              value={filters.searchQuery}
              onChange={(e) => onUpdateFilters({ searchQuery: e.target.value })}
              placeholder="Tìm tên sách hoặc định lý..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-indigo-600"
            />
          </div>

          <select
            aria-label="Lọc theo cấp độ"
            value={filters.level}
            onChange={(e) =>
              onUpdateFilters({ level: e.target.value as AcademicLevel | 'Tất cả' })
            }
            className="px-2.5 py-1.5 rounded-lg bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs text-[#0F172A] dark:text-white"
          >
            {LEVELS.map((lv) => (
              <option key={lv} value={lv}>
                {lv === 'Tất cả' ? 'Mọi cấp độ' : `Cấp độ ${lv}`}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại</span>
            </button>
          )}
        </div>
      </div>

      {/* Row 2: Ownership filter ONLY visible to signed-in users */}
      {isAuthenticated && (
        <div className="pt-2.5 border-t border-slate-100 dark:border-white/10 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 dark:text-slate-400 font-medium">Thư viện:</span>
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
      )}
    </div>
  );
};
