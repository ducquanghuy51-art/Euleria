'use client';

import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  FileText,
  NotebookPen,
  Save,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LibraryEntry,
  PricingTier,
  ReadingStatus,
} from '../../types/store';
import { formatVND, getDocumentPrice, LIBRARY_NOTES_MAX_LENGTH } from '../../utils/storeLogic';
import { downloadDocumentPdf } from '../../lib/pdfClient';

interface PurchaseSidebarProps {
  document: AcademicDocument;
  ownedEntry?: LibraryEntry;
  selectedTier: PricingTier;
  companionDoc: AcademicDocument | null;
  onSelectTier: (tier: PricingTier) => void;
  onAddToCart: (doc: AcademicDocument, tier: PricingTier) => void;
  onAddFrequentlyBoughtTogether: (primaryDoc: AcademicDocument, companionDoc: AcademicDocument) => void;
  onOpenCheckoutDirect: (doc: AcademicDocument, tier: PricingTier) => void;
  onOpenLibrary?: () => void;
  onDownloadPdf?: (doc: AcademicDocument) => void;
  onUpdateProgress?: (
    docId: string,
    status: ReadingStatus,
    progressPercent: number,
    notes: string,
    explicitLastReadPage?: number
  ) => void;
  isHiddenOnDesktop?: boolean;
}

const STATUS_LABELS: Record<ReadingStatus, string> = {
  unread: 'Chưa đọc',
  reading: 'Đang nghiên cứu',
  completed: 'Đã hoàn thành',
};

export const PurchaseSidebar: React.FC<PurchaseSidebarProps> = ({
  document,
  ownedEntry,
  selectedTier,
  companionDoc,
  onSelectTier,
  onAddToCart,
  onAddFrequentlyBoughtTogether,
  onOpenCheckoutDirect,
  onOpenLibrary,
  onDownloadPdf,
  onUpdateProgress,
  isHiddenOnDesktop = false,
}) => {
  const [downloadFeedback, setDownloadFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [draftNotes, setDraftNotes] = useState(ownedEntry?.personalNotes || '');
  const [notesSavedBanner, setNotesSavedBanner] = useState(false);

  useEffect(() => {
    setIsEditingNotes(false);
    setNotesSavedBanner(false);
    setDraftNotes(ownedEntry?.personalNotes || '');
  }, [document.id]);

  useEffect(() => {
    if (!isEditingNotes) {
      setDraftNotes(ownedEntry?.personalNotes || '');
    }
  }, [ownedEntry?.personalNotes, isEditingNotes]);

  const companionBundleOriginalPrice = companionDoc
    ? ENABLE_LATEX_SALES
      ? document.masterPrice + companionDoc.masterPrice
      : document.standardPrice + companionDoc.standardPrice
    : 0;

  const handleDownloadClick = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadFeedback(null);
    try {
      if (onDownloadPdf) {
        onDownloadPdf(document);
      }
      const filename = await downloadDocumentPdf(document, 'full');
      setDownloadFeedback({
        type: 'success',
        message: `Đã tải xuống tệp PDF: ${filename}`,
      });
    } catch (err) {
      setDownloadFeedback({
        type: 'error',
        message: err instanceof Error ? err.message : 'Không thể tải xuống tệp PDF.',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  if (ownedEntry) {
    const progressPercent = Math.max(0, Math.min(100, ownedEntry.progressPercent));
    const currentPage = Math.max(1, Math.min(document.pages, ownedEntry.lastReadPage || 1));

    return (
      <div
        id="modal-owner-sidebar"
        className={`${
          isHiddenOnDesktop ? 'lg:hidden ' : ''
        }lg:col-span-4 lg:overflow-y-auto p-4 sm:p-6 bg-white dark:bg-[#111827] flex flex-col justify-between space-y-6`}
      >
        <div className="space-y-5">
          {/* Social Proof Header */}
          <div className="pb-4 border-b border-slate-100 dark:border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
              {document.reviewsCount > 0 ? (
                <span>
                  ★ {document.rating.toFixed(1)}/5 ({document.reviewsCount} đánh giá thực tế)
                </span>
              ) : (
                <span>Chưa có đánh giá từ độc giả</span>
              )}
              <span>Ấn phẩm PDF Vector</span>
            </div>
            <p className="mt-1.5 text-xs text-[#475569] dark:text-slate-300">
              Tác giả:{' '}
              <strong className="text-[#0F172A] dark:text-white">
                {document.authors.join(', ')}
              </strong>
            </p>
          </div>

          {/* Owner Status Panel */}
          <div className="p-4 sm:p-5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-500/30 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-tabular font-bold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>ĐÃ SỞ HỮU ẤN PHẨM</span>
              </span>
              <span className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                {ENABLE_LATEX_SALES
                  ? ownedEntry.purchasedTier === 'master'
                    ? 'Master Edition'
                    : 'Standard PDF'
                  : 'Ấn bản PDF'}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-[#475569] dark:text-slate-300">
                <span>Ngày kích hoạt</span>
                <span className="font-mono-tabular font-semibold text-[#0F172A] dark:text-white">
                  {ownedEntry.purchasedAt || 'Đã kích hoạt'}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#475569] dark:text-slate-300">
                <span>Trạng thái đọc</span>
                <span className="font-medium text-emerald-700 dark:text-emerald-400">
                  {STATUS_LABELS[ownedEntry.status]}
                </span>
              </div>
              <div className="flex items-center justify-between text-[#475569] dark:text-slate-300">
                <span>Tiến độ nghiên cứu</span>
                <span className="font-mono-tabular font-semibold text-[#0F172A] dark:text-white">
                  Trang {currentPage} / {document.pages} · {progressPercent}%
                </span>
              </div>
            </div>

            <div className="w-full h-1.5 rounded-full bg-emerald-200/80 dark:bg-emerald-950 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Quick Status Toggle */}
            {onUpdateProgress && (
              <div className="flex items-center gap-1.5 pt-1">
                {(['unread', 'reading', 'completed'] as ReadingStatus[]).map((st) => {
                  const isActive = ownedEntry.status === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        const nextPercent =
                          st === 'completed'
                            ? 100
                            : st === 'unread'
                              ? 0
                              : ownedEntry.progressPercent === 0 ||
                                  ownedEntry.progressPercent === 100
                                ? 50
                                : ownedEntry.progressPercent;
                        onUpdateProgress(
                          document.id,
                          st,
                          nextPercent,
                          ownedEntry.personalNotes
                        );
                      }}
                      className={`flex-1 py-1 px-2 rounded-md text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? st === 'completed'
                            ? 'bg-emerald-600 text-white font-semibold'
                            : st === 'reading'
                              ? 'bg-indigo-600 text-white font-semibold'
                              : 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 font-semibold'
                          : 'bg-white/80 dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 hover:border-indigo-400'
                      }`}
                    >
                      {st === 'unread' ? 'Chưa đọc' : st === 'reading' ? 'Đang đọc' : 'Hoàn thành'}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Quick Inline Personal Notes Editor alongside PDF */}
            <div className="pt-3 border-t border-emerald-200/80 dark:border-emerald-500/20 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tabular uppercase font-semibold text-slate-600 dark:text-slate-300">
                  <NotebookPen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>Ghi chú nghiên cứu</span>
                </span>
                {onUpdateProgress && !isEditingNotes && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftNotes(ownedEntry.personalNotes);
                      setIsEditingNotes(true);
                      setNotesSavedBanner(false);
                    }}
                    className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    {ownedEntry.personalNotes.trim() ? 'Chỉnh sửa' : '+ Thêm ghi chú'}
                  </button>
                )}
              </div>

              {isEditingNotes && onUpdateProgress ? (
                <div className="space-y-2">
                  <textarea
                    rows={3}
                    maxLength={LIBRARY_NOTES_MAX_LENGTH}
                    value={draftNotes}
                    onChange={(e) => setDraftNotes(e.target.value)}
                    placeholder="Ghi lại ý tưởng chứng minh, bổ đề phụ hoặc bài tập VMO/IMO cần xem lại..."
                    aria-label="Chỉnh sửa ghi chú nghiên cứu cá nhân"
                    className="w-full p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-white/15 text-xs text-[#0F172A] dark:text-white leading-relaxed focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono-tabular text-slate-400">
                      {draftNotes.length}/{LIBRARY_NOTES_MAX_LENGTH}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setDraftNotes(ownedEntry.personalNotes);
                          setIsEditingNotes(false);
                        }}
                        className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-white/15 text-[11px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        Hủy
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateProgress(
                            document.id,
                            ownedEntry.status,
                            ownedEntry.progressPercent,
                            draftNotes.slice(0, LIBRARY_NOTES_MAX_LENGTH),
                            ownedEntry.lastReadPage
                          );
                          setIsEditingNotes(false);
                          setNotesSavedBanner(true);
                          setTimeout(() => setNotesSavedBanner(false), 2400);
                        }}
                        className="px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Save className="w-3 h-3" />
                        <span>Lưu ghi chú</span>
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed whitespace-pre-line">
                    {ownedEntry.personalNotes.trim()
                      ? ownedEntry.personalNotes
                      : 'Chưa có ghi chú cho chuyên khảo này. Bạn có thể ghi chú nhanh ngay khi đọc PDF.'}
                  </p>
                  {notesSavedBanner && (
                    <div
                      role="status"
                      className="text-[11px] font-mono-tabular text-emerald-700 dark:text-emerald-400 font-medium"
                    >
                      ✓ Đã lưu ghi chú vào Thư viện cá nhân
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {downloadFeedback && (
            <div
              role="status"
              className={`p-3 rounded-xl text-white text-xs font-medium flex items-center gap-2 ${
                downloadFeedback.type === 'error' ? 'bg-rose-600' : 'bg-emerald-600'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{downloadFeedback.message}</span>
            </div>
          )}

          {/* Owner Actions */}
          <div className="space-y-2.5 pt-1">
            <button
              type="button"
              disabled={isDownloading}
              onClick={handleDownloadClick}
              className="w-full py-3 px-4 rounded-xl bg-[#4F46E5] hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>
                {isDownloading
                  ? 'Đang tạo & tải xuống PDF...'
                  : `Tải xuống PDF (${document.fileSize})`}
              </span>
            </button>

            {onOpenLibrary && (
              <button
                type="button"
                onClick={onOpenLibrary}
                className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-slate-800 text-[#0F172A] dark:text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookMarked className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>Mở trang Thư viện</span>
              </button>
            )}
          </div>
        </div>

        {/* Owner Guarantee Footer */}
        <div className="pt-4 border-t border-slate-100 dark:border-white/10 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Chuyên khảo đã được lưu vĩnh viễn trong Thư viện cá nhân của bạn.</span>
          </div>
          <div>
            Bạn có thể cập nhật tiến độ đọc, ghi chú chứng minh và tải bản sửa lỗi mới nhất bất cứ
            lúc nào.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      id="modal-owner-sidebar"
      className={`${
        isHiddenOnDesktop ? 'lg:hidden ' : ''
      }lg:col-span-4 lg:overflow-y-auto p-4 sm:p-6 bg-white dark:bg-[#111827] flex flex-col justify-between space-y-6`}
    >
      <div className="space-y-5">
        {/* Social Proof Header */}
        <div className="pb-4 border-b border-slate-100 dark:border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
            {document.reviewsCount > 0 ? (
              <span>
                ★ {document.rating.toFixed(1)}/5 ({document.reviewsCount} đánh giá thực tế)
              </span>
            ) : (
              <span>Chưa có đánh giá từ độc giả</span>
            )}
            <span>Ấn phẩm PDF Vector</span>
          </div>
          <p className="mt-1.5 text-xs text-[#475569] dark:text-slate-300">
            Tác giả:{' '}
            <strong className="text-[#0F172A] dark:text-white">
              {document.authors.join(', ')}
            </strong>
          </p>
        </div>

        {/* Edition Selection (Master Edition gated behind ENABLE_LATEX_SALES) */}
        {ENABLE_LATEX_SALES ? (
          <div role="radiogroup" aria-label="Chọn phiên bản tài liệu" className="space-y-3">
            <div className="text-xs font-mono-tabular uppercase font-semibold text-slate-500 dark:text-slate-400">
              Lựa chọn Phiên bản Sở hữu:
            </div>

            <div
              onClick={() => onSelectTier('master')}
              role="radio"
              aria-checked={selectedTier === 'master'}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTier('master');
                }
              }}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                selectedTier === 'master'
                  ? 'border-[#D97706] bg-amber-50/40 dark:bg-amber-950/20'
                  : 'border-slate-200 dark:border-white/10 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular font-bold text-amber-700 dark:text-amber-400 mb-1 whitespace-nowrap">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  BẢN CHUYÊN GIA (MASTER)
                </span>
                <span>PHỔ BIẾN NHẤT</span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <span className="font-serif-academic font-bold text-base text-[#0F172A] dark:text-white">
                  PDF + Mã nguồn LaTeX + Bộ đề
                </span>
                <span className="font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                  {formatVND(document.masterPrice)}
                </span>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs text-[#475569] dark:text-slate-300">
                {document.masterBonusItems.map((bonus, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <span>{bonus}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              onClick={() => onSelectTier('standard')}
              role="radio"
              aria-checked={selectedTier === 'standard'}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTier('standard');
                }
              }}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                selectedTier === 'standard'
                  ? 'border-indigo-600 bg-indigo-50/30 dark:bg-indigo-950/20'
                  : 'border-slate-200 dark:border-white/10 hover:border-slate-300'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono-tabular font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>ẤN BẢN ĐIỆN TỬ · STANDARD PDF</span>
                  </div>
                  <div className="font-serif-academic font-bold text-base text-[#0F172A] dark:text-white mt-0.5">
                    File PDF Vector Chất lượng cao ({document.pages} trang)
                  </div>
                </div>
                <span className="font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                  {formatVND(document.standardPrice)}
                </span>
              </div>

              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                Bản PDF sắc nét in ấn trực tiếp, có bookmark mục lục từng chương (Không kèm mã
                nguồn .tex).
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-xs font-mono-tabular uppercase font-semibold text-slate-500 dark:text-slate-400">
              Thông tin Ấn bản Điện tử PDF:
            </div>

            <div className="p-4 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/30 dark:bg-indigo-950/20">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono-tabular font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>ẤN BẢN ĐIỆN TỬ · STANDARD PDF</span>
                  </div>
                  <div className="font-serif-academic font-bold text-base text-[#0F172A] dark:text-white mt-0.5">
                    File PDF Vector Chất lượng cao ({document.pages} trang)
                  </div>
                </div>
                <span className="font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                  {formatVND(document.standardPrice)}
                </span>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs text-[#475569] dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <span>
                    Trọn bộ {document.pages} trang A4 PDF Vector sắc nét ({document.fileSize}), hỗ
                    trợ đọc trên mọi thiết bị & in ấn trực tiếp
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <span>
                    Đầy đủ {document.problemsCount} bài toán Olympic kèm lời giải chi tiết và bình
                    luận kỹ thuật
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <span>
                    Tích hợp Bookmark mục lục tương tác từng chương và quyền cập nhật trọn đời
                  </span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Primary Purchase Actions */}
        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={() => onOpenCheckoutDirect(document, selectedTier)}
            className="w-full py-3 px-4 rounded-xl bg-[#D97706] hover:bg-amber-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <span>Mua ngay 1 chạm · {formatVND(getDocumentPrice(document, selectedTier))}</span>
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(document, selectedTier)}
            className="w-full py-2.5 px-4 rounded-xl bg-[#4F46E5] hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              Thêm vào Giỏ hàng (
              {ENABLE_LATEX_SALES
                ? selectedTier === 'master'
                  ? 'Master Edition'
                  : 'Standard PDF'
                : 'Ấn bản PDF'}
              )
            </span>
          </button>
        </div>

        {/* Smart Upsell & Frequently Bought Together */}
        {companionDoc && (
          <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
              <span>THƯỜNG ĐƯỢC MUA CÙNG NHAU</span>
              <span className="text-amber-600 dark:text-amber-400">GIẢM NGAY 20%</span>
            </div>

            <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
              Mua kèm thêm <strong>1 chuyên khảo PDF</strong> nữa để kích hoạt ưu đãi{' '}
              <strong className="text-amber-600 dark:text-amber-400">
                Giảm ngay 20% toàn bộ đơn hàng
              </strong>
              :
            </p>

            <div className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-white/10">
              <div className="text-[11px] font-mono-tabular text-slate-400">
                + {companionDoc.code} · {companionDoc.category}
              </div>
              <div className="text-xs font-semibold text-[#0F172A] dark:text-white line-clamp-1">
                {companionDoc.title}
              </div>
              <div className="mt-1 flex items-center justify-between text-xs font-mono-tabular">
                <span className="text-slate-400 line-through">
                  Tổng: {formatVND(companionBundleOriginalPrice)}
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  Còn: {formatVND(Math.round(companionBundleOriginalPrice * 0.8))}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onAddFrequentlyBoughtTogether(document, companionDoc)}
              className="w-full py-2 px-3 rounded-lg border border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              + Thêm cả bộ 2 chuyên khảo vào giỏ (-20%)
            </button>
          </div>
        )}
      </div>

      {/* Instant Guarantee Footer */}
      <div className="pt-4 border-t border-slate-100 dark:border-white/10 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
        <div className="flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span>
            {ENABLE_LATEX_SALES
              ? 'Kích hoạt tải file PDF & LaTeX tức thì sau khi quét mã VietQR.'
              : 'Kích hoạt tải file PDF tức thì sau khi quét mã VietQR.'}
          </span>
        </div>
        <div>Cập nhật miễn phí trọn đời các bản sửa lỗi & bổ sung đề IMO mới.</div>
      </div>
    </div>
  );
};
