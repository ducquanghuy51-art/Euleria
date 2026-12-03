'use client';

import React from 'react';
import { useStore } from '../providers/StoreProvider';
import { AnalyticsView } from '../AnalyticsView';
import { AuthGateCard } from '../auth/AuthGateCard';

export const AnalyticsPageClient: React.FC = () => {
  const {
    user,
    isAuthReady,
    isAuthLoading,
    authError,
    signIn,
    documents,
    seriesList,
    library,
    navigateTo,
  } = useStore();

  if (!isAuthReady) {
    return (
      <section className="py-14">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-6 animate-pulse">
          <div className="h-8 w-72 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="h-32 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
            <div className="h-32 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
            <div className="h-32 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
            <div className="h-32 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
          </div>
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <AuthGateCard
        title="Đăng nhập để xem Tiến độ học tập"
        description="Theo dõi số trang chuyên khảo đã đọc, số bài toán VMO/IMO đã hoàn thành và mức độ phủ các lộ trình học thuật."
        isLoading={isAuthLoading}
        error={authError}
        onSignIn={signIn}
      />
    );
  }

  return (
    <AnalyticsView
      documents={documents}
      seriesList={seriesList}
      library={library}
      onSelectSeries={() => navigateTo('/lo-trinh')}
    />
  );
};
