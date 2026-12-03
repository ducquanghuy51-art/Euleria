'use client';

import React from 'react';
import { Moon, Search, ShoppingBag, Sun } from 'lucide-react';
import { formatVND } from '../utils/storeLogic';

export type ActiveNavTab = 'storefront' | 'paths' | 'library' | 'analytics';

interface NavbarProps {
  activeTab: ActiveNavTab;
  onSelectTab: (tab: ActiveNavTab) => void;
  onOpenCommandBar: () => void;
  onOpenCart: () => void;
  cartCount: number;
  cartTotal: number;
  libraryCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  onOpenCommandBar,
  onOpenCart,
  cartCount,
  cartTotal,
  libraryCount,
  isDark,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#FAF8F5]/85 dark:bg-[#090D16]/85 border-b border-slate-200/80 dark:border-white/10 transition-colors duration-200">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('storefront');
          }}
          className="font-serif-academic text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-indigo-600"
        >
          Euleria Press
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#475569] dark:text-slate-300"
        >
          <button
            type="button"
            onClick={() => onSelectTab('storefront')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'storefront'
                ? 'border-indigo-600 text-[#0F172A] dark:text-white font-semibold'
                : 'border-transparent hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            Khám phá Cửa hàng
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('paths')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'paths'
                ? 'border-indigo-600 text-[#0F172A] dark:text-white font-semibold'
                : 'border-transparent hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            Lộ trình Học thuật
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('library')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'library'
                ? 'border-indigo-600 text-[#0F172A] dark:text-white font-semibold'
                : 'border-transparent hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            Thư viện của tôi ({libraryCount})
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('analytics')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
              activeTab === 'analytics'
                ? 'border-indigo-600 text-[#0F172A] dark:text-white font-semibold'
                : 'border-transparent hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            Bảng điều khiển
          </button>
          <button
            type="button"
            onClick={onOpenCommandBar}
            aria-label="Mở thanh tìm kiếm nhanh Command K"
            className="flex items-center gap-2 py-1 text-[#475569] dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors whitespace-nowrap shrink-0"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Tra cứu Định lý (⌘K)</span>
          </button>
        </nav>

        {/* Zone 3: Primary action & utilities */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandBar}
            aria-label="Tìm kiếm tài liệu"
            className="lg:hidden p-2.5 rounded-lg border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Chuyển sang Chế độ Sáng (Warm Paper)' : 'Chuyển sang Chế độ Tối (Obsidian Scholar)'}
            className="p-2.5 rounded-lg border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Giỏ hàng đang có ${cartCount} tài liệu`}
            className="flex items-center gap-2.5 px-4 py-2 rounded-lg bg-[#4F46E5] hover:bg-indigo-500 text-white text-xs sm:text-sm font-medium shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Giỏ tài liệu ({cartCount})</span>
            {cartCount > 0 && (
              <span className="hidden sm:inline font-mono-tabular text-indigo-100 border-l border-indigo-400/40 pl-2">
                {formatVND(cartTotal)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="lg:hidden border-t border-slate-200/70 dark:border-white/10 px-4 py-1.5 flex items-center justify-between gap-2 overflow-x-auto text-xs font-medium">
        <button
          type="button"
          onClick={() => onSelectTab('storefront')}
          className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 ${
            activeTab === 'storefront'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Cửa hàng
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('paths')}
          className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 ${
            activeTab === 'paths'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Lộ trình (30%)
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('library')}
          className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 ${
            activeTab === 'library'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Thư viện ({libraryCount})
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('analytics')}
          className={`px-2.5 py-1 rounded-md whitespace-nowrap shrink-0 ${
            activeTab === 'analytics'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          Bảng điều khiển
        </button>
      </div>
    </header>
  );
};
