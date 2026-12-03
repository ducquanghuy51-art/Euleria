'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Download,
  FileCode2,
  FileText,
  NotebookPen,
  Save,
} from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LibraryEntry,
  ReadingStatus,
} from '../types/store';
import { BookMockup3D } from './BookMockup3D';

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
}

export const MyLibraryView: React.FC<MyLibraryViewProps> = ({
  documents,
  library,
  onUpdateProgress,
  onOpenReader,
  onExploreStore,
}) => {
  const [statusFilter, setStatusFilter] = useState<'all' | ReadingStatus>('all');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState<string>('');
  const [downloadFeedback, setDownloadFeedback] = useState<string | null>(null);

  const ownedDocs = documents.filter((d) => Boolean(library[d.id]));

  const filteredDocs = ownedDocs.filter((doc) => {
    const entry = library[doc.id];
    if (statusFilter === 'all') return true;
    return entry?.status === statusFilter;
  });

  const handleTriggerDownload = (doc: AcademicDocument, fileType: 'PDF' | 'LaTeX') => {
    const filename =
      fileType === 'PDF'
        ? `${doc.code}_${doc.title.replace(/\s+/g, '_')}.pdf`
        : `${doc.code}_Master_Source_LaTeX.zip`;
    setDownloadFeedback(`Đang chuẩn bị gói tải xuống: ${filename} (${doc.fileSize})...`);
    setTimeout(() => {
      setDownloadFeedback(null);
    }, 3200);
  };

  const handleStatusChange = (doc: AcademicDocument, newStatus: ReadingStatus) => {
    const entry = library[doc.id];
    if (!entry) return;
    const nextProgress =
      newStatus === 'completed'
        ? 100
        : newStatus === 'unread'
        ? 0
        : entry.progressPercent === 0 || entry.progressPercent === 100
        ? 65
        : entry.progressPercent;
    onUpdateProgress(doc.id, newStatus, nextProgress, entry.personalNotes);
  };

  const handleSliderChange = (doc: AcademicDocument, newPercent: number) => {
    const entry = library[doc.id];
    if (!entry) return;
    const nextStatus: ReadingStatus =
      newPercent === 0 ? 'unread' : newPercent === 100 ? 'completed' : 'reading';
    onUpdateProgress(doc.id, nextStatus, newPercent, entry.personalNotes);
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
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/70 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-white dark:bg-[#111827] text-[#0F172A] dark:text-white font-semibold shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Tất cả ({ownedDocs.length})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('reading')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                statusFilter === 'reading'
                  ? 'bg-white dark:bg-[#111827] text-indigo-600 dark:text-indigo-400 font-semibold shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Đang nghiên cứu
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('completed')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                statusFilter === 'completed'
                  ? 'bg-white dark:bg-[#111827] text-emerald-600 dark:text-emerald-400 font-semibold shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Đã hoàn thành
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('unread')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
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
            className="p-4 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-medium flex items-center justify-between shadow-md"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              {downloadFeedback}
            </span>
          </div>
        )}

        {/* Library Items List */}
        <div className="space-y-6">
          {filteredDocs.map((doc) => {
            const entry = library[doc.id];
            if (!entry) return null;
            const isEditing = editingNotesId === doc.id;
            const currentPageEstimate = Math.max(
              1,
              Math.round((entry.progressPercent / 100) * doc.pages)
            );

            return (
              <div
                key={doc.id}
                className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                {/* 3D Book Thumbnail */}
                <div className="lg:col-span-3 flex flex-col items-center justify-center p-4 rounded-xl bg-[#F4F1EA] dark:bg-slate-900">
                  <BookMockup3D document={doc} size="sm" />
                  <span className="mt-3 text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                    Sở hữu ngày {entry.purchasedAt} ·{' '}
                    {ENABLE_LATEX_SALES
                      ? entry.purchasedTier === 'master'
                        ? 'Master Edition'
                        : 'Standard PDF'
                      : 'Ấn bản PDF'}
                  </span>
                </div>

                {/* Study Tracker & Notes */}
                <div className="lg:col-span-9 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400">
                        {doc.code} · {doc.category} · Cấp độ {doc.level}
                      </div>
                      <h3 className="mt-1 font-serif-academic text-xl font-bold text-[#0F172A] dark:text-white">
                        {doc.title}
                      </h3>
                    </div>

                    {/* Reading Status Selector */}
                    <div className="flex items-center gap-1.5 bg-[#FAF8F5] dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => handleStatusChange(doc, 'unread')}
                        className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer ${
                          entry.status === 'unread'
                            ? 'bg-white dark:bg-slate-800 text-[#0F172A] dark:text-white font-semibold shadow-2xs'
                            : 'text-slate-500'
                        }`}
                      >
                        Chưa đọc
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(doc, 'reading')}
                        className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer ${
                          entry.status === 'reading'
                            ? 'bg-indigo-600 text-white font-semibold'
                            : 'text-slate-500'
                        }`}
                      >
                        Đang nghiên cứu - {entry.progressPercent}%
                      </button>
                      <button
                        type="button"
                        onClick={() => handleStatusChange(doc, 'completed')}
                        className={`px-2.5 py-1 rounded text-xs font-medium cursor-pointer ${
                          entry.status === 'completed'
                            ? 'bg-emerald-600 text-white font-semibold'
                            : 'text-slate-500'
                        }`}
                      >
                        Đã hoàn thành
                      </button>
                    </div>
                  </div>

                  {/* Interactive Progress Slider */}
                  <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900/80 border border-slate-200/70 dark:border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <label
                        htmlFor={`progress-${doc.id}`}
                        className="font-medium text-[#0F172A] dark:text-slate-200"
                      >
                        Tiến độ đọc & Chứng minh định lý:
                      </label>
                      <span className="font-mono-tabular font-bold text-indigo-600 dark:text-indigo-400">
                        Trang {currentPageEstimate} / {doc.pages} ({entry.progressPercent}%)
                      </span>
                    </div>
                    <input
                      id={`progress-${doc.id}`}
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={entry.progressPercent}
                      onChange={(e) => handleSliderChange(doc, Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  {/* Personal Mathematical Notes Box */}
                  <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900/50 border border-slate-200/70 dark:border-white/10">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-semibold text-slate-700 dark:text-slate-300 inline-flex items-center gap-1.5">
                        <NotebookPen className="w-3.5 h-3.5 text-amber-600" />
                        Ghi chú học tập cá nhân:
                      </span>
                      {!isEditing ? (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNotesId(doc.id);
                            setDraftNotes(entry.personalNotes);
                          }}
                          className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium cursor-pointer"
                        >
                          Chỉnh sửa ghi chú
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateProgress(
                              doc.id,
                              entry.status,
                              entry.progressPercent,
                              draftNotes
                            );
                            setEditingNotesId(null);
                          }}
                          className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold cursor-pointer"
                        >
                          <Save className="w-3.5 h-3.5" />
                          Lưu ghi chú
                        </button>
                      )}
                    </div>

                    {isEditing ? (
                      <textarea
                        rows={2}
                        value={draftNotes}
                        onChange={(e) => setDraftNotes(e.target.value)}
                        className="w-full p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/15 text-xs text-[#0F172A] dark:text-white"
                      />
                    ) : (
                      <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
                        {entry.personalNotes || 'Chưa có ghi chú cho chuyên khảo này.'}
                      </p>
                    )}
                  </div>

                  {/* Download & Reader Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenReader(doc)}
                        className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Đọc trực tuyến</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTriggerDownload(doc, 'PDF')}
                        className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5 text-indigo-600" />
                        <span>Tải bản PDF ({doc.fileSize})</span>
                      </button>

                      {ENABLE_LATEX_SALES && entry.purchasedTier === 'master' && (
                        <button
                          type="button"
                          onClick={() => handleTriggerDownload(doc, 'LaTeX')}
                          className="px-3.5 py-2 rounded-lg border border-amber-500/40 bg-amber-500/10 hover:bg-amber-500/20 text-xs font-semibold text-amber-800 dark:text-amber-300 inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <FileCode2 className="w-3.5 h-3.5" />
                          <span>Tải Mã nguồn LaTeX (.tex + TikZ)</span>
                        </button>
                      )}
                    </div>

                    <span className="text-xs font-mono-tabular text-slate-400">
                      Cập nhật mới nhất: {doc.updatedAt}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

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
