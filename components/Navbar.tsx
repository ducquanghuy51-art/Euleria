'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react';
import { AuthUser } from '../types/store';
import { AccountMenu } from './layout/AccountMenu';
import { MobileNavDrawer } from './layout/MobileNavDrawer';

interface NavbarProps {
  user: AuthUser | null;
  isAuthReady: boolean;
  isAuthLoading: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  onOpenCommandBar: () => void;
  onOpenCart: () => void;
  cartCount: number;
  libraryCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  isAuthReady,
  isAuthLoading,
  onSignIn,
  onSignOut,
  onOpenCommandBar,
  onOpenCart,
  cartCount,
  libraryCount,
  isDark,
  onToggleTheme,
}) => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#FAF8F5]/85 dark:bg-[#090D16]/85 border-b border-slate-200/80 dark:border-white/10 transition-colors duration-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link
            href="/"
            className="font-serif-academic text-xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-indigo-600"
          >
            Euleria Press
          </Link>

          {/* Zone 2: Public Navigation + Authenticated Library Shortcut */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#475569] dark:text-slate-300"
          >
            <Link
              href="/"
              aria-current={isActive('/') ? 'page' : undefined}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                isActive('/')
                  ? 'border-indigo-600 text-[#0F172A] dark:text-white font-semibold'
                  : 'border-transparent hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              Chuyên khảo
            </Link>
            <Link
              href="/lo-trinh"
              aria-current={isActive('/lo-trinh') ? 'page' : undefined}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                isActive('/lo-trinh')
                  ? 'border-indigo-600 text-[#0F172A] dark:text-white font-semibold'
                  : 'border-transparent hover:text-[#0F172A] dark:hover:text-white'
              }`}
            >
              Lộ trình Học thuật
            </Link>
            {user && (
              <Link
                href="/thu-vien"
                aria-current={isActive('/thu-vien') ? 'page' : undefined}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive('/thu-vien')
                    ? 'border-indigo-600 text-[#0F172A] dark:text-white font-semibold'
                    : 'border-transparent hover:text-[#0F172A] dark:hover:text-white'
                }`}
              >
                Thư viện của tôi
                {libraryCount > 0 && (
                  <span className="ml-1.5 font-mono-tabular text-xs text-slate-400 dark:text-slate-500">
                    ({libraryCount})
                  </span>
                )}
              </Link>
            )}
          </nav>

          {/* Zone 3: Unified Utilities, Cart & Auth State */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandBar}
              aria-label="Tra cứu định lý và chuyên khảo (Command K)"
              className="flex items-center gap-2 px-2.5 sm:px-3 py-2 rounded-lg border border-slate-200/90 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-500/40 bg-white/60 dark:bg-slate-900/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline text-xs font-medium">Tra cứu</span>
              <kbd className="hidden lg:inline-block font-mono-tabular text-[11px] leading-none px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-200/80 dark:border-white/10">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isDark
                  ? 'Chuyển sang Chế độ Sáng (Warm Paper)'
                  : 'Chuyển sang Chế độ Tối (Obsidian Scholar)'
              }
              className="hidden sm:inline-flex p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Giỏ tài liệu đang có ${cartCount} ấn phẩm`}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                cartCount > 0
                  ? 'bg-[#4F46E5] hover:bg-indigo-500 text-white shadow-xs'
                  : 'border border-slate-200/90 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="font-mono-tabular leading-none px-1.5 py-0.5 rounded bg-white/20 text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <AccountMenu
              user={user}
              isAuthReady={isAuthReady}
              isAuthLoading={isAuthLoading}
              libraryCount={libraryCount}
              onSignIn={onSignIn}
              onSignOut={onSignOut}
            />

            <button
              ref={mobileMenuTriggerRef}
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={isMobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              className="lg:hidden p-2 rounded-lg border border-slate-200/90 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        isOpen={isMobileMenuOpen}
        pathname={pathname}
        user={user}
        isAuthLoading={isAuthLoading}
        libraryCount={libraryCount}
        isDark={isDark}
        triggerRef={mobileMenuTriggerRef}
        onClose={() => setIsMobileMenuOpen(false)}
        onSignIn={onSignIn}
        onSignOut={onSignOut}
        onOpenCommandBar={onOpenCommandBar}
        onToggleTheme={onToggleTheme}
      />
    </>
  );
};
