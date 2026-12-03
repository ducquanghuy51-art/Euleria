'use client';

import React from 'react';
import { useStore } from '../providers/StoreProvider';
import { MyLibraryView } from '../MyLibraryView';
import { AuthGateCard } from '../auth/AuthGateCard';

export const LibraryPageClient: React.FC = () => {
  const {
    user,
    isAuthReady,
    isAuthLoading,
    authError,
    signIn,
    documents,
    library,
    updateLibraryProgress,
    seedDemoLibrary,
    openPreview,
    navigateTo,
  } = useStore();

  if (!isAuthReady) {
    return (
      <section className="py-14">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-6 animate-pulse">
          <div className="h-8 w-64 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-48 rounded-2xl bg-slate-200/70 dark:bg-slate-800/70" />
        </div>
      </section>
    );
  }

  if (!user) {
    return (
      <AuthGateCard
        title="Đăng nhập để mở Thư viện của bạn"
        description="Các chuyên khảo bạn đã mua, ghi chú chứng minh và dấu trang nghiên cứu được lưu trữ riêng tư trên tài khoản Google."
        isLoading={isAuthLoading}
        error={authError}
        onSignIn={signIn}
      />
    );
  }

  return (
    <MyLibraryView
      documents={documents}
      library={library}
      onUpdateProgress={updateLibraryProgress}
      onOpenReader={(doc) => openPreview(doc, 'preview')}
      onExploreStore={() => navigateTo('/')}
      onSeedDemoLibrary={seedDemoLibrary}
    />
  );
};
