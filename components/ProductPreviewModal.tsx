'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Maximize2,
  Minimize2,
  NotebookPen,
  PanelRightClose,
  PanelRightOpen,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  AcademicDocument,
  AuthUser,
  CartItem,
  ENABLE_LATEX_SALES,
  LibraryEntry,
  PricingTier,
  ReadingStatus,
  ReviewSubmissionInput,
} from '../types/store';
import { formatVND, getCompanionUpsellDoc, getDocumentPrice } from '../utils/storeLogic';
import { downloadDocumentPdf } from '../lib/pdfClient';
import { PreviewReaderSheet } from './preview/PreviewReaderSheet';
import { DocumentSpecsAndReviews } from './preview/DocumentSpecsAndReviews';
import { PurchaseSidebar } from './preview/PurchaseSidebar';

interface ProductPreviewModalProps {
  document: AcademicDocument | null;
  initialTab?: 'preview' | 'details';
  allDocuments: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  cart: CartItem[];
  user: AuthUser | null;
  onSignIn: () => Promise<void>;
  onSubmitReview: (docId: string, input: ReviewSubmissionInput) => Promise<void>;
  onClose: () => void;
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
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const selector =
    'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
  return Array.from(container.querySelectorAll<HTMLElement>(selector)).filter((el) => {
    if (el.getAttribute('aria-hidden') === 'true') return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') return false;
    return el.getClientRects().length > 0;
  });
}

export const ProductPreviewModal: React.FC<ProductPreviewModalProps> = ({
  document: doc,
  initialTab = 'preview',
  allDocuments,
  library,
  cart,
  user,
  onSignIn,
  onSubmitReview,
  onClose,
  onAddToCart,
  onAddFrequentlyBoughtTogether,
  onOpenCheckoutDirect,
  onOpenLibrary,
  onDownloadPdf,
  onUpdateProgress,
}) => {
  const defaultTier: PricingTier = ENABLE_LATEX_SALES ? 'master' : 'standard';
  const [activeTab, setActiveTab] = useState<'preview' | 'details'>(initialTab);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [selectedTier, setSelectedTier] = useState<PricingTier>(defaultTier);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMobileDownloading, setIsMobileDownloading] = useState(false);
  const [mobileStatusNote, setMobileStatusNote] = useState<string | null>(null);

  const modalContainerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    setCurrentPageIndex(0);
    setSelectedTier(ENABLE_LATEX_SALES ? 'master' : 'standard');
    setIsSidebarCollapsed(false);
    setIsFullscreen(false);
    setMobileStatusNote(null);
  }, [doc, initialTab]);

  // WAI-ARIA Dialog Focus Trap, Body Scroll Lock & Escape Handler
  useEffect(() => {
    if (!doc) return;
    previousFocusRef.current = window.document.activeElement as HTMLElement | null;
    const prevOverflow = window.document.body.style.overflow;
    window.document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => closeButtonRef.current?.focus(), 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        const container = modalContainerRef.current;
        if (!container) return;
        const focusable = getFocusableElements(container);
        if (focusable.length === 0) {
          e.preventDefault();
          container.focus();
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const activeEl = window.document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!activeEl || !container.contains(activeEl) || activeEl === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (!activeEl || !container.contains(activeEl) || activeEl === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      window.document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
      previousFocusRef.current = null;
    };
  }, [doc, onClose]);

  if (!doc) return null;

  const ownedEntry = library[doc.id];
  const isOwned = Boolean(ownedEntry);
  const companionDoc = getCompanionUpsellDoc(doc, allDocuments, library, cart);
  const ownerProgressPercent = ownedEntry
    ? Math.max(0, Math.min(100, ownedEntry.progressPercent))
    : 0;
  const ownerCurrentPage = ownedEntry
    ? Math.max(1, Math.min(doc.pages, ownedEntry.lastReadPage || 1))
    : 1;

  const handleMobileDownload = async () => {
    if (isMobileDownloading) return;
    setIsMobileDownloading(true);
    setMobileStatusNote(null);
    try {
      onDownloadPdf?.(doc);
      const filename = await downloadDocumentPdf(doc, 'full');
      setMobileStatusNote(`Đã tải: ${filename}`);
      setTimeout(() => setMobileStatusNote(null), 3200);
    } catch (err) {
      setMobileStatusNote(err instanceof Error ? err.message : 'Không thể tải tệp PDF.');
    } finally {
      setIsMobileDownloading(false);
    }
  };

  const handleMobileJumpToOwnerPanel = () => {
    const sidebarEl = window.document.getElementById('modal-owner-sidebar');
    sidebarEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={
        isOwned
          ? `Chi tiết và đọc chuyên khảo ${doc.title}`
          : `Chi tiết và đọc thử chuyên khảo ${doc.title}`
      }
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden ${
        isFullscreen ? 'p-0' : 'p-2 sm:p-4 md:p-6'
      }`}
    >
      {/* Glass Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity"
      />

      {/* Modal Container */}
      <div
        ref={modalContainerRef}
        tabIndex={-1}
        className={`relative z-10 w-full bg-[#FAF8F5] dark:bg-[#090D16] border border-slate-200 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden focus:outline-none ${
          isFullscreen
            ? 'h-full max-w-none max-h-none rounded-none border-0'
            : 'max-w-[1260px] max-h-[92vh] rounded-2xl'
        }`}
      >
        {/* Top Modal Header Bar */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-white/90 dark:bg-[#111827]/90 backdrop-blur-md border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400">
              <span>{doc.code}</span>
              <span aria-hidden="true">·</span>
              <span>{doc.category}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">
                Cấp độ {doc.level} (Độ khó {doc.difficulty}/10)
              </span>
            </div>
            <h2 className="font-serif-academic text-base sm:text-xl font-bold text-[#0F172A] dark:text-white truncate">
              {doc.title}
            </h2>
          </div>

          {/* Mode Switcher Tabs & Focused Reader Controls */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'preview'
                    ? 'bg-white dark:bg-[#111827] text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {isOwned ? 'Nội dung & Mục lục' : 'Xem trước 5 trang & Mục lục'}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={`px-2.5 sm:px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'details'
                    ? 'bg-white dark:bg-[#111827] text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {doc.reviewsCount > 0
                  ? `Thông số & Đánh giá (${doc.reviewsCount})`
                  : 'Thông số & Đánh giá'}
              </button>
            </div>

            {/* Collapse/Expand Right Sidebar (Desktop lg+) */}
            <button
              type="button"
              onClick={() => setIsSidebarCollapsed((v) => !v)}
              aria-pressed={isSidebarCollapsed}
              aria-label={
                isSidebarCollapsed
                  ? 'Hiện thanh thông tin bên phải'
                  : 'Thu gọn thanh bên để đọc PDF toàn chiều rộng'
              }
              title={isSidebarCollapsed ? 'Hiện thanh bên' : 'Thu gọn thanh bên'}
              className={`hidden lg:inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSidebarCollapsed
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400'
                  : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {isSidebarCollapsed ? (
                <PanelRightOpen className="w-4 h-4 shrink-0" />
              ) : (
                <PanelRightClose className="w-4 h-4 shrink-0" />
              )}
              <span className="hidden xl:inline">
                {isSidebarCollapsed ? 'Hiện thanh bên' : 'Đọc tập trung'}
              </span>
            </button>

            {/* Fullscreen Mode Toggle */}
            <button
              type="button"
              onClick={() => setIsFullscreen((v) => !v)}
              aria-pressed={isFullscreen}
              aria-label={
                isFullscreen ? 'Thu nhỏ cửa sổ đọc' : 'Mở rộng chế độ đọc toàn màn hình'
              }
              title={isFullscreen ? 'Thu nhỏ' : 'Toàn màn hình'}
              className={`p-2 rounded-lg border transition-colors shrink-0 cursor-pointer ${
                isFullscreen
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400'
                  : 'border-slate-200 dark:border-white/10 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {isFullscreen ? (
                <Minimize2 className="w-4 h-4" />
              ) : (
                <Maximize2 className="w-4 h-4" />
              )}
            </button>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={isOwned ? 'Đóng cửa sổ chuyên khảo' : 'Đóng cửa sổ đọc thử'}
              className="p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Anchored Quick Action & Status Strip (< lg) */}
        <div className="lg:hidden px-4 py-2.5 bg-white/95 dark:bg-[#111827]/95 border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0">
          {isOwned && ownedEntry ? (
            <>
              <div className="min-w-0 flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Đã sở hữu
                  </span>
                  <span aria-hidden="true" className="mx-1 text-slate-300 dark:text-slate-600">
                    ·
                  </span>
                  <span className="font-mono-tabular text-[#0F172A] dark:text-white">
                    Tr. {ownerCurrentPage}/{doc.pages} ({ownerProgressPercent}%)
                  </span>
                  {mobileStatusNote && (
                    <div className="text-[11px] font-mono-tabular text-indigo-600 dark:text-indigo-400 truncate">
                      {mobileStatusNote}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={isMobileDownloading}
                  onClick={handleMobileDownload}
                  className="px-3 py-1.5 rounded-lg bg-[#4F46E5] hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>{isMobileDownloading ? 'Đang tải...' : 'Tải PDF'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleMobileJumpToOwnerPanel}
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 text-[#0F172A] dark:text-white text-xs font-medium inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <NotebookPen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>Ghi chú</span>
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="min-w-0">
                <div className="font-mono-tabular text-sm font-bold text-[#0F172A] dark:text-white">
                  {formatVND(getDocumentPrice(doc, selectedTier))}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {ENABLE_LATEX_SALES
                    ? selectedTier === 'master'
                      ? 'Master Edition'
                      : 'Standard PDF'
                    : 'Ấn bản PDF Vector'}
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenCheckoutDirect(doc, selectedTier)}
                  className="px-3 py-1.5 rounded-lg bg-[#D97706] hover:bg-amber-600 text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Mua ngay
                </button>
                <button
                  type="button"
                  onClick={() => onAddToCart(doc, selectedTier)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#4F46E5] hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  <span>Thêm giỏ</span>
                </button>
              </div>
            </>
          )}
        </div>

        {/* Independent 2-Column Scroll on lg+ (or 100% width when sidebar collapsed) */}
        <div className="flex-1 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-white/10">
          <div
            className={`${
              isSidebarCollapsed ? 'lg:col-span-12' : 'lg:col-span-8'
            } lg:overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6`}
          >
            {activeTab === 'preview' ? (
              <PreviewReaderSheet
                document={doc}
                currentPageIndex={currentPageIndex}
                isOwned={isOwned}
                ownedEntry={ownedEntry}
                isSidebarCollapsed={isSidebarCollapsed}
                selectedTier={selectedTier}
                onSelectPage={setCurrentPageIndex}
                onAddToCart={onAddToCart}
                onOpenCheckoutDirect={onOpenCheckoutDirect}
                onUpdateProgress={onUpdateProgress}
              />
            ) : (
              <DocumentSpecsAndReviews
                document={doc}
                user={user}
                ownedEntry={ownedEntry}
                onSignIn={onSignIn}
                onSubmitReview={onSubmitReview}
              />
            )}
          </div>

          <PurchaseSidebar
            document={doc}
            ownedEntry={ownedEntry}
            selectedTier={selectedTier}
            companionDoc={companionDoc}
            onSelectTier={setSelectedTier}
            onAddToCart={onAddToCart}
            onAddFrequentlyBoughtTogether={onAddFrequentlyBoughtTogether}
            onOpenCheckoutDirect={onOpenCheckoutDirect}
            onOpenLibrary={
              onOpenLibrary
                ? () => {
                    onClose();
                    onOpenLibrary();
                  }
                : undefined
            }
            onDownloadPdf={onDownloadPdf}
            onUpdateProgress={onUpdateProgress}
            isHiddenOnDesktop={isSidebarCollapsed}
          />
        </div>
      </div>
    </div>
  );
};
