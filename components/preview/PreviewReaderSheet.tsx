'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Lock, NotebookPen, Save } from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LibraryEntry,
  PricingTier,
  ReadingStatus,
} from '../../types/store';
import {
  calculateReadingProgressFromPdfPage,
  formatVND,
  getDocumentPrice,
  getInitialPdfPageFromEntry,
  LIBRARY_NOTES_MAX_LENGTH,
} from '../../utils/storeLogic';
import { PdfViewerPanel } from './PdfViewerPanel';

interface PreviewReaderSheetProps {
  document: AcademicDocument;
  currentPageIndex: number;
  isOwned: boolean;
  ownedEntry?: LibraryEntry;
  isSidebarCollapsed?: boolean;
  selectedTier: PricingTier;
  onSelectPage: (index: number) => void;
  onAddToCart: (doc: AcademicDocument, tier: PricingTier) => void;
  onOpenCheckoutDirect: (doc: AcademicDocument, tier: PricingTier) => void;
  onUpdateProgress?: (
    docId: string,
    status: ReadingStatus,
    progressPercent: number,
    notes: string,
    explicitLastReadPage?: number
  ) => void;
}

export const PreviewReaderSheet: React.FC<PreviewReaderSheetProps> = ({
  document,
  currentPageIndex,
  isOwned,
  ownedEntry,
  isSidebarCollapsed = false,
  selectedTier,
  onSelectPage,
  onAddToCart,
  onOpenCheckoutDirect,
  onUpdateProgress,
}) => {
  const defaultChapterPages = document.chapters.map((_, idx) =>
    isOwned ? 3 + idx * 2 : 3 + idx
  );
  const estimatedTotalPdfPages = isOwned
    ? 2 + document.chapters.length * 2 + 1
    : 2 + document.chapters.length + 1;

  const ownedEntryRef = useRef(ownedEntry);
  ownedEntryRef.current = ownedEntry;
  const onSelectPageRef = useRef(onSelectPage);
  onSelectPageRef.current = onSelectPage;

  const [chapterPages, setChapterPages] = useState<number[]>(defaultChapterPages);
  const [targetPdfPage, setTargetPdfPage] = useState<number>(() =>
    isOwned
      ? getInitialPdfPageFromEntry(ownedEntry, document.pages, estimatedTotalPdfPages)
      : 1
  );
  const [pdfPageState, setPdfPageState] = useState<{ page: number; total: number }>(() => ({
    page: isOwned
      ? getInitialPdfPageFromEntry(ownedEntry, document.pages, estimatedTotalPdfPages)
      : 1,
    total: estimatedTotalPdfPages,
  }));
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [isQuickNotesOpen, setIsQuickNotesOpen] = useState<boolean>(false);
  const [quickDraftNotes, setQuickDraftNotes] = useState<string>(
    ownedEntry?.personalNotes || ''
  );
  const [notesSavedNotice, setNotesSavedNotice] = useState<boolean>(false);

  // Initialize starting PDF page only when opening a document or ownership changes
  useEffect(() => {
    const initialChapters = document.chapters.map((_, idx) =>
      isOwned ? 3 + idx * 2 : 3 + idx
    );
    const totalPdf = isOwned
      ? 2 + document.chapters.length * 2 + 1
      : 2 + document.chapters.length + 1;
    const entry = ownedEntryRef.current;
    const startPage = isOwned
      ? getInitialPdfPageFromEntry(entry, document.pages, totalPdf)
      : 1;

    setChapterPages(initialChapters);
    setTargetPdfPage(startPage);
    setPdfPageState({ page: startPage, total: totalPdf });
    setSyncNotice(null);
    setIsQuickNotesOpen(false);
    setNotesSavedNotice(false);
    setQuickDraftNotes(entry?.personalNotes || '');

    let matchedIdx = 0;
    for (let i = 0; i < initialChapters.length; i++) {
      if (startPage >= initialChapters[i]) {
        matchedIdx = i;
      }
    }
    onSelectPageRef.current(matchedIdx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [document.id, isOwned]);

  // Keep quick notes synced when edited externally (sidebar/library) while panel isn't mid-edit
  useEffect(() => {
    if (!isQuickNotesOpen) {
      setQuickDraftNotes(ownedEntry?.personalNotes || '');
    }
  }, [ownedEntry?.personalNotes, isQuickNotesOpen]);

  const persistProgressForPdfPage = useCallback(
    (pageNumber: number, totalPages: number) => {
      const entry = ownedEntryRef.current;
      if (!isOwned || !entry || !onUpdateProgress) return;
      const { progressPercent, lastReadPage, status } = calculateReadingProgressFromPdfPage(
        pageNumber,
        totalPages,
        document.pages
      );
      onUpdateProgress(document.id, status, progressPercent, entry.personalNotes, lastReadPage);
      setSyncNotice(`Đã lưu tiến độ · Tr. ${lastReadPage}/${document.pages} (${progressPercent}%)`);
    },
    [document.id, document.pages, isOwned, onUpdateProgress]
  );

  const handleChapterClick = (idx: number) => {
    onSelectPage(idx);
    const jumpPage = chapterPages[idx] ?? (isOwned ? 3 + idx * 2 : 3 + idx);
    setTargetPdfPage(jumpPage);
    persistProgressForPdfPage(jumpPage, pdfPageState.total);
  };

  const handlePdfPageChange = useCallback(
    (pageNumber: number, totalPages: number) => {
      setPdfPageState({ page: pageNumber, total: totalPages });

      // Highlight matching chapter in TOC strip
      let matchedIdx = 0;
      for (let i = 0; i < chapterPages.length; i++) {
        if (pageNumber >= chapterPages[i]) {
          matchedIdx = i;
        }
      }
      if (pageNumber >= (chapterPages[0] ?? 3) && matchedIdx !== currentPageIndex) {
        onSelectPage(matchedIdx);
      }
    },
    [chapterPages, currentPageIndex, onSelectPage]
  );

  const handleUserPdfPageChange = useCallback(
    (pageNumber: number, totalPages: number) => {
      persistProgressForPdfPage(pageNumber, totalPages);
    },
    [persistProgressForPdfPage]
  );

  const handleSaveQuickNotes = () => {
    if (!ownedEntry || !onUpdateProgress) return;
    const clampedNotes = quickDraftNotes.slice(0, LIBRARY_NOTES_MAX_LENGTH);
    onUpdateProgress(
      document.id,
      ownedEntry.status,
      ownedEntry.progressPercent,
      clampedNotes,
      ownedEntry.lastReadPage
    );
    setNotesSavedNotice(true);
    setTimeout(() => setNotesSavedNotice(false), 2400);
  };

  const isFinalPreviewPage = !isOwned && pdfPageState.page >= pdfPageState.total;

  const quickNotesToolbarButton =
    isOwned && isSidebarCollapsed ? (
      <button
        type="button"
        onClick={() => setIsQuickNotesOpen((v) => !v)}
        aria-expanded={isQuickNotesOpen}
        className={`hidden lg:inline-flex px-2.5 py-1 rounded-lg border text-[11px] font-semibold items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
          isQuickNotesOpen
            ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300'
            : 'border-slate-200 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
      >
        <NotebookPen className="w-3 h-3 text-amber-600 dark:text-amber-400" />
        <span>Ghi chú nhanh</span>
      </button>
    ) : undefined;

  return (
    <>
      {/* Interactive Table of Contents Strip */}
      <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono-tabular uppercase font-semibold text-slate-500 dark:text-slate-400">
            {isOwned
              ? 'Mục lục Tương tác (Nhấn vào từng chương để nhảy tới đúng trang PDF)'
              : 'Mục lục Tương tác (Nhấn vào từng chương để xem trích đoạn PDF)'}
          </span>
          <div className="flex items-center gap-2.5">
            {isOwned && syncNotice && (
              <span
                role="status"
                className="text-[11px] font-mono-tabular font-medium text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <Check className="w-3 h-3 shrink-0" />
                <span>{syncNotice}</span>
              </span>
            )}
            <span className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold whitespace-nowrap shrink-0">
              PDF Tr. {pdfPageState.page} / {pdfPageState.total}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {document.chapters.map((ch, idx) => {
            const isActive = currentPageIndex === idx;
            return (
              <button
                key={ch.number}
                type="button"
                onClick={() => handleChapterClick(idx)}
                className={`text-left p-2.5 rounded-lg border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-600 dark:border-indigo-400'
                    : 'bg-[#FAF8F5] dark:bg-slate-900/60 border-slate-200/70 dark:border-white/10 hover:border-indigo-400'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
                  <span>{ch.number}</span>
                  <span>{ch.pageRange}</span>
                </div>
                <div className="mt-1 text-xs font-medium text-[#0F172A] dark:text-white line-clamp-2">
                  {ch.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Chapter Summary Callout */}
        {document.chapters[currentPageIndex] && (
          <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/10 text-xs text-[#475569] dark:text-slate-300 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <strong className="text-[#0F172A] dark:text-white">
                Tóm tắt {document.chapters[currentPageIndex].number}:{' '}
              </strong>
              {document.chapters[currentPageIndex].summary}
            </div>
          </div>
        )}
      </div>

      {/* Real Vector PDF Viewer + Optional Split Quick Notes in Focused Mode */}
      <div
        className={
          isOwned && isSidebarCollapsed && isQuickNotesOpen
            ? 'grid grid-cols-1 xl:grid-cols-12 gap-5 items-start'
            : ''
        }
      >
        <div
          className={
            isOwned && isSidebarCollapsed && isQuickNotesOpen ? 'xl:col-span-8' : undefined
          }
        >
          <PdfViewerPanel
            document={document}
            isOwned={isOwned}
            targetPage={targetPdfPage}
            onPageChange={handlePdfPageChange}
            onUserPageChange={handleUserPdfPageChange}
            onChapterPagesLoaded={(pages) => setChapterPages(pages)}
            extraToolbarActions={quickNotesToolbarButton}
          />
        </div>

        {isOwned && ownedEntry && isSidebarCollapsed && isQuickNotesOpen && (
          <aside
            aria-label="Sổ tay ghi chú nhanh cạnh trang PDF"
            className="xl:col-span-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] dark:text-white">
                <NotebookPen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Ghi chú tại Trang {ownedEntry.lastReadPage || 1}</span>
              </div>
              <span className="text-[11px] font-mono-tabular text-slate-400">
                {quickDraftNotes.length}/{LIBRARY_NOTES_MAX_LENGTH}
              </span>
            </div>

            <textarea
              rows={7}
              maxLength={LIBRARY_NOTES_MAX_LENGTH}
              value={quickDraftNotes}
              onChange={(e) => setQuickDraftNotes(e.target.value)}
              placeholder="Ghi lại ý tưởng chứng minh, bổ đề phụ hoặc bài tập cần xem lại..."
              aria-label="Nội dung ghi chú nghiên cứu nhanh"
              className="w-full p-3 rounded-lg bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200 dark:border-white/15 text-xs text-[#0F172A] dark:text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono-tabular text-emerald-600 dark:text-emerald-400">
                {notesSavedNotice ? '✓ Đã đồng bộ lên Thư viện' : ''}
              </span>
              <button
                type="button"
                onClick={handleSaveQuickNotes}
                className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Lưu ghi chú</span>
              </button>
            </div>
          </aside>
        )}
      </div>

      {/* Unlock CTA on Final Page of Preview PDF */}
      {isFinalPreviewPage && (
        <div className="p-6 rounded-xl bg-white dark:bg-[#111827] border border-amber-500/30 text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono-tabular font-semibold text-amber-700 dark:text-amber-400">
            <Lock className="w-3.5 h-3.5" />
            <span>KẾT THÚC BẢN PDF ĐỌC THỬ</span>
          </div>
          <h4 className="font-serif-academic text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white">
            {ENABLE_LATEX_SALES
              ? `Mở khóa toàn bộ ${document.pages} trang chuyên sâu + File LaTeX/PDF gốc và Lời giải chi tiết`
              : `Mở khóa toàn bộ ${document.pages} trang chuyên sâu + File PDF chất lượng cao và Lời giải chi tiết`}
          </h4>
          <p className="text-xs sm:text-sm text-[#475569] dark:text-slate-300 max-w-lg mx-auto">
            {ENABLE_LATEX_SALES
              ? `Bao gồm trọn vẹn ${document.problemsCount} bài toán Olympic có lời giải bình luận đa chiều và mã nguồn chỉnh sửa trực tiếp.`
              : `Bao gồm trọn vẹn ${document.problemsCount} bài toán Olympic có lời giải bình luận đa chiều trong ấn bản PDF vector sắc nét.`}
          </p>
          <div className="pt-1 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenCheckoutDirect(document, selectedTier)}
              className="px-5 py-2.5 rounded-lg bg-[#D97706] hover:bg-amber-600 text-white text-xs sm:text-sm font-semibold shadow-sm whitespace-nowrap cursor-pointer"
            >
              Mở khóa ngay ({formatVND(getDocumentPrice(document, selectedTier))})
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(document, selectedTier)}
              className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer"
            >
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      )}
    </>
  );
};
