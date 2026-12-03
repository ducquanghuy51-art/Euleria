'use client';

import React from 'react';
import Link from 'next/link';
import { ENABLE_LATEX_SALES } from '../types/store';

interface StorefrontFooterProps {
  isAuthenticated: boolean;
  libraryCount: number;
  onOpenCommandBar: () => void;
  onSignIn: () => void;
}

export const StorefrontFooter: React.FC<StorefrontFooterProps> = ({
  isAuthenticated,
  libraryCount,
  onOpenCommandBar,
  onSignIn,
}) => {
  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 py-10 bg-white/60 dark:bg-[#111827]/60">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-slate-500 dark:text-slate-400">
        <div>
          <span className="font-serif-academic font-bold text-sm text-[#0F172A] dark:text-white">
            Euleria Press
          </span>
          <span className="mx-2">·</span>
          <span>
            {ENABLE_LATEX_SALES
              ? 'Nhà xuất bản Chuyên khảo Toán Olympic, Chuyên đề VMO/IMO & Ấn phẩm LaTeX'
              : 'Nhà xuất bản Chuyên khảo Toán Olympic, Chuyên đề VMO/IMO & Sách điện tử PDF'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link href="/" className="hover:text-[#0F172A] dark:hover:text-white">
            Danh mục Chuyên khảo
          </Link>
          <Link href="/lo-trinh" className="hover:text-[#0F172A] dark:hover:text-white">
            Lộ trình Học thuật
          </Link>
          {isAuthenticated ? (
            <>
              <Link href="/thu-vien" className="hover:text-[#0F172A] dark:hover:text-white">
                Thư viện Cá nhân ({libraryCount})
              </Link>
              <Link href="/bang-dieu-khien" className="hover:text-[#0F172A] dark:hover:text-white">
                Tiến độ học tập
              </Link>
            </>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
            >
              Đăng nhập Tài khoản
            </button>
          )}
          <button
            type="button"
            onClick={onOpenCommandBar}
            className="hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
          >
            Tra cứu Nhanh (⌘K)
          </button>
        </div>
      </div>
    </footer>
  );
};
