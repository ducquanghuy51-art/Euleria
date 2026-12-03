'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BookMarked, ChevronDown, LogIn, LogOut, TrendingUp } from 'lucide-react';
import { AuthUser } from '../../types/store';

interface AccountMenuProps {
  user: AuthUser | null;
  isAuthReady: boolean;
  isAuthLoading: boolean;
  libraryCount: number;
  onSignIn: () => void;
  onSignOut: () => void;
}

export const AccountMenu: React.FC<AccountMenuProps> = ({
  user,
  isAuthReady,
  isAuthLoading,
  libraryCount,
  onSignIn,
  onSignOut,
}) => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!isAuthReady) {
    return (
      <div
        aria-hidden="true"
        className="hidden sm:block w-24 h-9 rounded-lg bg-slate-200/70 dark:bg-slate-800/70 animate-pulse"
      />
    );
  }

  if (!user) {
    return (
      <button
        type="button"
        disabled={isAuthLoading}
        onClick={onSignIn}
        className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-300/90 dark:border-white/15 bg-white/80 dark:bg-[#111827] hover:border-indigo-500 text-xs font-semibold text-[#0F172A] dark:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
      >
        <LogIn className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
        <span>{isAuthLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}</span>
      </button>
    );
  }

  const initials = (user.displayName || user.email || 'E')
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  return (
    <div ref={containerRef} className="relative hidden sm:block shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="Mở menu tài khoản"
        className="flex items-center gap-2 pl-1.5 pr-2.5 py-1.5 rounded-lg border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-[#111827] hover:border-indigo-400 dark:hover:border-indigo-500/40 transition-colors cursor-pointer"
      >
        {user.photoURL ? (
          <img
            src={user.photoURL}
            alt={user.displayName}
            referrerPolicy="no-referrer"
            className="w-6 h-6 rounded-md object-cover shrink-0"
          />
        ) : (
          <span className="w-6 h-6 rounded-md bg-indigo-600 text-white font-mono-tabular text-[11px] font-bold flex items-center justify-center shrink-0">
            {initials || 'E'}
          </span>
        )}
        <span className="hidden xl:inline text-xs font-medium text-[#0F172A] dark:text-slate-100 max-w-[112px] truncate">
          {user.displayName}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Tùy chọn tài khoản"
          className="absolute right-0 mt-2 w-64 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 shadow-xl py-2 z-50"
        >
          <div className="px-4 py-2.5 border-b border-slate-200/80 dark:border-white/10">
            <div className="text-xs font-semibold text-[#0F172A] dark:text-white truncate">
              {user.displayName}
            </div>
            <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 truncate">
              {user.email}
            </div>
          </div>

          <div className="py-1.5">
            <Link
              href="/thu-vien"
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-4 py-2 text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
            >
              <span className="flex items-center gap-2">
                <BookMarked className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Thư viện của tôi</span>
              </span>
              <span className="font-mono-tabular text-[11px] text-slate-400">({libraryCount})</span>
            </Link>

            <Link
              href="/bang-dieu-khien"
              role="menuitem"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
            >
              <TrendingUp className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Tiến độ học tập</span>
            </Link>
          </div>

          <div className="pt-1 border-t border-slate-200/80 dark:border-white/10">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setIsOpen(false);
                onSignOut();
              }}
              className="w-full flex items-center gap-2 px-4 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
