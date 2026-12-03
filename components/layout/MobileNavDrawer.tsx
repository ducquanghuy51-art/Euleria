'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  BookMarked,
  LogIn,
  LogOut,
  Moon,
  Search,
  Sun,
  TrendingUp,
  X,
} from 'lucide-react';
import { AuthUser } from '../../types/store';

interface MobileNavDrawerProps {
  isOpen: boolean;
  pathname: string;
  user: AuthUser | null;
  isAuthLoading: boolean;
  libraryCount: number;
  isDark: boolean;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenCommandBar: () => void;
  onToggleTheme: () => void;
}

export const MobileNavDrawer: React.FC<MobileNavDrawerProps> = ({
  isOpen,
  pathname,
  user,
  isAuthLoading,
  libraryCount,
  isDark,
  triggerRef,
  onClose,
  onSignIn,
  onSignOut,
  onOpenCommandBar,
  onToggleTheme,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = setTimeout(() => closeBtnRef.current?.focus(), 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  const handleClose = () => {
    onClose();
    triggerRef.current?.focus();
  };

  return (
    <div
      id="mobile-nav-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Menu điều hướng Euleria Press"
      className="fixed inset-0 z-50 lg:hidden flex justify-end"
    >
      <div
        aria-hidden="true"
        onClick={handleClose}
        className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-xs h-full bg-[#FAF8F5] dark:bg-[#090D16] border-l border-slate-200 dark:border-white/10 shadow-2xl flex flex-col justify-between p-5 overflow-y-auto">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 pb-4">
            <span className="font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white">
              Euleria Press
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label="Đóng menu điều hướng"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {user ? (
            <div className="p-3.5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200/80 dark:border-white/10 flex items-center gap-3">
              {user.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-lg object-cover shrink-0"
                />
              ) : (
                <span className="w-9 h-9 rounded-lg bg-indigo-600 text-white font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0">
                  {user.displayName[0]?.toUpperCase() || 'E'}
                </span>
              )}
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[#0F172A] dark:text-white truncate">
                  {user.displayName}
                </div>
                <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 truncate">
                  {user.email}
                </div>
              </div>
            </div>
          ) : (
            <button
              type="button"
              disabled={isAuthLoading}
              onClick={() => {
                onClose();
                onSignIn();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#4F46E5] hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-semibold shadow-xs cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{isAuthLoading ? 'Đang đăng nhập...' : 'Đăng nhập bằng Google'}</span>
            </button>
          )}

          <nav aria-label="Điều hướng di động" className="space-y-1.5">
            <Link
              href="/"
              onClick={onClose}
              aria-current={isActive('/') ? 'page' : undefined}
              className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive('/')
                  ? 'bg-indigo-600 text-white font-semibold'
                  : 'text-[#0F172A] dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              Chuyên khảo
            </Link>
            <Link
              href="/lo-trinh"
              onClick={onClose}
              aria-current={isActive('/lo-trinh') ? 'page' : undefined}
              className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive('/lo-trinh')
                  ? 'bg-indigo-600 text-white font-semibold'
                  : 'text-[#0F172A] dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800'
              }`}
            >
              Lộ trình Học thuật
            </Link>

            {user && (
              <>
                <Link
                  href="/thu-vien"
                  onClick={onClose}
                  aria-current={isActive('/thu-vien') ? 'page' : undefined}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/thu-vien')
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'text-[#0F172A] dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <BookMarked className="w-4 h-4" />
                    <span>Thư viện của tôi</span>
                  </span>
                  <span className="font-mono-tabular text-xs opacity-80">({libraryCount})</span>
                </Link>
                <Link
                  href="/bang-dieu-khien"
                  onClick={onClose}
                  aria-current={isActive('/bang-dieu-khien') ? 'page' : undefined}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/bang-dieu-khien')
                      ? 'bg-indigo-600 text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>Tiến độ học tập</span>
                </Link>
              </>
            )}
          </nav>
        </div>

        <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCommandBar();
            }}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              Tra cứu Định lý & Chuyên đề
            </span>
            <span className="font-mono-tabular text-[11px] text-slate-400">⌘K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <span>{isDark ? 'Chế độ Sáng (Warm Paper)' : 'Chế độ Tối (Obsidian Scholar)'}</span>
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-500" />
            )}
          </button>

          {user && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onSignOut();
              }}
              className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg border border-rose-200 dark:border-rose-500/30 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
