'use client';

import React, { useState } from 'react';
import { BookOpen, FileCode2, FileText, NotebookPen, Save } from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LibraryEntry,
  ReadingStatus,
} from '../../types/store';
import { BookMockup3D } from '../BookMockup3D';

interface LibraryBookCardProps {
  doc: AcademicDocument;
  entry: LibraryEntry;
  onUpdateProgress: (
    docId: string,
    status: ReadingStatus,
    progressPercent: number,
    notes: string
  ) => void;
  onOpenReader: (doc: AcademicDocument) => void;
  onTriggerDownload: (doc: AcademicDocument, fileType: 'PDF' | 'LaTeX') => void;
}

export const LibraryBookCard: React.FC<LibraryBookCardProps> = ({
  doc,
  entry,
  onUpdateProgress,
  onOpenReader,
  onTriggerDownload,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draftNotes, setDraftNotes] = useState(entry.personalNotes);

  const currentPageEstimate =
    entry.lastReadPage > 0
      ? Math.min(doc.pages, entry.lastReadPage)
      : Math.max(1, Math.round((entry.progressPercent / 100) * doc.pages));

  const handleStatusChange = (newStatus: ReadingStatus) => {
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

  const handleSliderChange = (newPercent: number) => {
    const nextStatus: ReadingStatus =
      newPercent === 0 ? 'unread' : newPercent === 100 ? 'completed' : 'reading';
    onUpdateProgress(doc.id, nextStatus, newPercent, entry.personalNotes);
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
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
              onClick={() => handleStatusChange('unread')}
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
              onClick={() => handleStatusChange('reading')}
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
              onClick={() => handleStatusChange('completed')}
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
            onChange={(e) => handleSliderChange(Number(e.target.value))}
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
                  setDraftNotes(entry.personalNotes);
                  setIsEditing(true);
                }}
                className="text-indigo-600 dark:text-indigo-400 hover:underline font-medium cursor-pointer"
              >
                Chỉnh sửa ghi chú
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onUpdateProgress(doc.id, entry.status, entry.progressPercent, draftNotes);
                  setIsEditing(false);
                }}
                className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Lưu ghi chú
              </button>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-1">
              <textarea
                rows={2}
                maxLength={2000}
                value={draftNotes}
                onChange={(e) => setDraftNotes(e.target.value)}
                className="w-full p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-white/15 text-xs text-[#0F172A] dark:text-white"
              />
              <div className="text-right text-[10px] font-mono-tabular text-slate-400">
                {draftNotes.length}/2000
              </div>
            </div>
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
              onClick={() => onTriggerDownload(doc, 'PDF')}
              className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span>Tải bản PDF ({doc.fileSize})</span>
            </button>

            {ENABLE_LATEX_SALES && entry.purchasedTier === 'master' && (
              <button
                type="button"
                onClick={() => onTriggerDownload(doc, 'LaTeX')}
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
};
