'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BookOpen, CheckCircle2, TrendingUp } from 'lucide-react';
import { AcademicDocument, LibraryEntry, ReadingStatus } from '../types/store';
import { LibraryBookCard } from './library/LibraryBookCard';
import { downloadDocumentPdf } from '../lib/pdfClient';

interface MyLibraryViewProps {
  documents: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  onUpdateProgress: (
    docId: string,
    status: ReadingStatus,
    progressPercent: number,
    notes: string
  ) => void;
  onOpenReader: (doc: AcademicDocument) => void;
  onExploreStore: () => void;
  onSeedDemoLibrary?: () => Promise<void>;
}

const STATUS_LABELS: Record<'all' | ReadingStatus, string> = {
  all: 'Tất cả',
  reading: 'Đang nghiên cứu',
  completed: 'Đã hoàn thành',
  unread: 'Chưa đọc',
};

export const MyLibraryView: React.FC<MyLibraryViewProps> = ({
  documents,
  library,
  onUpdateProgress,
  onOpenReader,
  onExploreStore,
  onSeedDemoLibrary,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | ReadingStatus>('all');
  const [downloadFeedback, setDownloadFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [isSeedingDemo, setIsSeedingDemo] = useState(false);

  const ownedDocs = documents.filter((d) => Boolean(library[d.id]));

  const filteredDocs = ownedDocs.filter((doc) => {
    const entry = library[doc.id];
    if (statusFilter === 'all') return true;
    return entry?.status === statusFilter;
  });

  const handleTriggerDownload = async (doc: AcademicDocument, fileType: 'PDF' | 'LaTeX') => {
    if (fileType === 'LaTeX') {
      setDownloadFeedback({
        type: 'success',
        message: `Đang chuẩn bị gói mã nguồn: ${doc.code}_Master_Source_LaTeX.zip`,
      });
      return;
    }

    setDownloadFeedback({
      type: 'success',
      message: `Đang tạo & tải xuống bản PDF đầy đủ cho ${doc.code}...`,
    });

    try {
      const filename = await downloadDocumentPdf(doc, 'full');
      setDownloadFeedback({
        type: 'success',
        message: `Đã tải xuống thành công: ${filename}`,
      });
      setTimeout(() => {
        setDownloadFeedback(null);
      }, 3600);
    } catch (err) {
      setDownloadFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Không thể tải xuống tệp PDF.',
      });
    }
  };

  return (
    <section className="py-10 sm:py-14">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 space-y-8">
        {/* Header & Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-white/10 pb-6">
          <div>
            <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
              THƯ VIỆN CÁ NHÂN & THEO DÕI NGHIÊN CỨU
            </div>
            <h1 className="mt-1.5 font-serif-academic text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white">
              Tủ sách Chuyên khảo & Sổ tay Toán Olympic ({ownedDocs.length} ấn phẩm)
            </h1>
            <div className="mt-2.5">
              <Link
                href="/bang-dieu-khien"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap"
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Xem Tiến độ học tập & Thống kê →</span>
              </Link>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Lọc theo trạng thái đọc"
            className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800 overflow-x-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={statusFilter === 'all'}
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-white dark:bg-[#111827] text-[#0F172A] dark:text-white font-semibold shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Tất cả ({ownedDocs.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={statusFilter === 'reading'}
              onClick={() => setStatusFilter('reading')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer ${
                statusFilter === 'reading'
                  ? 'bg-white dark:bg-[#111827] text-indigo-600 dark:text-indigo-400 font-semibold shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Đang nghiên cứu
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={statusFilter === 'completed'}
              onClick={() => setStatusFilter('completed')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer ${
                statusFilter === 'completed'
                  ? 'bg-white dark:bg-[#111827] text-emerald-600 dark:text-emerald-400 font-semibold shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Đã hoàn thành
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={statusFilter === 'unread'}
              onClick={() => setStatusFilter('unread')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer ${
                statusFilter === 'unread'
                  ? 'bg-white dark:bg-[#111827] text-amber-600 dark:text-amber-400 font-semibold shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Chưa đọc
            </button>
          </div>
        </div>

        {/* Download Notification Toast */}
        {downloadFeedback && (
          <div
            role="status"
            className={`p-4 rounded-xl text-white text-xs sm:text-sm font-medium flex items-center justify-between shadow-md ${
              downloadFeedback.type === 'error' ? 'bg-rose-600' : 'bg-emerald-600'
            }`}
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {downloadFeedback.message}
            </span>
          </div>
        )}

        {/* Empty State or Library Items List */}
        {ownedDocs.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 p-12 text-center">
            <BookOpen className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
            <h2 className="mt-4 font-serif-academic text-xl font-bold text-[#0F172A] dark:text-white">
              Thư viện của bạn chưa có chuyên khảo nào
            </h2>
            <p className="mt-2 text-sm text-[#475569] dark:text-slate-400 max-w-md mx-auto">
              Hãy khám phá danh mục Toán Olympic để chọn ấn phẩm phù hợp hoặc hoàn thiện lộ trình
              với ưu đãi đến 30%.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onExploreStore}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
              >
                Khám phá Cửa hàng chuyên khảo
              </button>
              {onSeedDemoLibrary && (
                <button
                  type="button"
                  disabled={isSeedingDemo}
                  onClick={async () => {
                    setIsSeedingDemo(true);
                    try {
                      await onSeedDemoLibrary();
                    } finally {
                      setIsSeedingDemo(false);
                    }
                  }}
                  className="px-4 py-2 rounded-lg border border-slate-300 dark:border-white/15 text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-60"
                >
                  {isSeedingDemo ? 'Đang nạp dữ liệu mẫu...' : 'Nạp 3 chuyên khảo mẫu (Demo)'}
                </button>
              )}
            </div>
          </div>
        ) : filteredDocs.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 p-12 text-center">
            <h2 className="font-serif-academic text-xl font-bold text-[#0F172A] dark:text-white">
              Không có ấn phẩm nào ở trạng thái "{STATUS_LABELS[statusFilter]}"
            </h2>
            <p className="mt-2 text-sm text-[#475569] dark:text-slate-400 max-w-md mx-auto">
              Bạn có thể chuyển sang tab khác hoặc đặt lại bộ lọc để xem toàn bộ {ownedDocs.length}{' '}
              chuyên khảo đang sở hữu.
            </p>
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className="mt-5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
            >
              Xem tất cả ấn phẩm đã sở hữu
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredDocs.map((doc) => {
              const entry = library[doc.id];
              if (!entry) return null;
              return (
                <LibraryBookCard
                  key={doc.id}
                  doc={doc}
                  entry={entry}
                  onUpdateProgress={onUpdateProgress}
                  onOpenReader={onOpenReader}
                  onTriggerDownload={handleTriggerDownload}
                />
              );
            })}
          </div>
        )}

        <div className="pt-4 text-center">
          <button
            type="button"
            onClick={onExploreStore}
            className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-white/15 text-xs sm:text-sm font-medium text-[#0F172A] dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            ← Khám phá thêm các chuyên khảo chưa sở hữu tại Cửa hàng
          </button>
        </div>
      </div>
    </section>
  );
};
