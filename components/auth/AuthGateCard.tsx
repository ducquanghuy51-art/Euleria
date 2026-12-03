'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, BookMarked, Lock, LogIn } from 'lucide-react';

interface AuthGateCardProps {
  title: string;
  description: string;
  isLoading: boolean;
  error: string | null;
  onSignIn: () => void;
}

export const AuthGateCard: React.FC<AuthGateCardProps> = ({
  title,
  description,
  isLoading,
  error,
  onSignIn,
}) => {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-xl mx-auto px-4 sm:px-6">
        <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-8 sm:p-10 text-center space-y-5 shadow-xs">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200/80 dark:border-indigo-500/30 flex items-center justify-center mx-auto text-indigo-600 dark:text-indigo-400">
            <Lock className="w-5 h-5" />
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-mono-tabular uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
              Không gian Độc giả Cá nhân
            </div>
            <h1 className="font-serif-academic text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
              {title}
            </h1>
            <p className="text-sm text-[#475569] dark:text-slate-300 leading-relaxed max-w-md mx-auto">
              {description}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/30 text-xs text-rose-700 dark:text-rose-300"
            >
              {error}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              disabled={isLoading}
              onClick={onSignIn}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#4F46E5] hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-semibold shadow-xs transition-colors whitespace-nowrap cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{isLoading ? 'Đang kết nối Google...' : 'Đăng nhập bằng Google'}</span>
            </button>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-white/10 text-xs sm:text-sm font-medium text-[#475569] dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Khám phá Chuyên khảo</span>
            </Link>
          </div>

          <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <BookMarked className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>Dữ liệu tủ sách và ghi chú chứng minh được đồng bộ riêng tư theo tài khoản.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
