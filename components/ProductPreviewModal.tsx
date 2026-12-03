'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  AcademicDocument,
  AuthUser,
  CartItem,
  ENABLE_LATEX_SALES,
  LibraryEntry,
  PricingTier,
  ReviewSubmissionInput,
} from '../types/store';
import { getCompanionUpsellDoc } from '../utils/storeLogic';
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
}) => {
  const defaultTier: PricingTier = ENABLE_LATEX_SALES ? 'master' : 'standard';
  const [activeTab, setActiveTab] = useState<'preview' | 'details'>(initialTab);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [selectedTier, setSelectedTier] = useState<PricingTier>(defaultTier);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    setCurrentPageIndex(0);
    setSelectedTier(ENABLE_LATEX_SALES ? 'master' : 'standard');
  }, [doc, initialTab]);

  useEffect(() => {
    if (!doc) return;
    previousFocusRef.current = window.document.activeElement as HTMLElement | null;
    const timer = setTimeout(() => closeButtonRef.current?.focus(), 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
      previousFocusRef.current = null;
    };
  }, [doc, onClose]);

  if (!doc) return null;

  const isOwned = Boolean(library[doc.id]);
  const companionDoc = getCompanionUpsellDoc(doc, allDocuments, library, cart);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Chi tiết và đọc thử chuyên khảo ${doc.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto"
    >
      {/* Glass Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity"
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-[1260px] max-h-[92vh] rounded-2xl bg-[#FAF8F5] dark:bg-[#090D16] border border-slate-200 dark:border-white/10 shadow-2xl flex flex-col overflow-hidden">
        {/* Top Modal Header Bar */}
        <div className="px-4 sm:px-6 py-4 bg-white/90 dark:bg-[#111827]/90 backdrop-blur-md border-b border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400">
              <span>{doc.code}</span>
              <span aria-hidden="true">·</span>
              <span>{doc.category}</span>
              <span aria-hidden="true">·</span>
              <span>
                Cấp độ {doc.level} (Độ khó {doc.difficulty}/10)
              </span>
            </div>
            <h2 className="font-serif-academic text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white truncate">
              {doc.title}
            </h2>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'preview'
                    ? 'bg-white dark:bg-[#111827] text-indigo-600 dark:text-indigo-400 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Xem trước 5 trang & Mục lục
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('details')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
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

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ đọc thử"
              className="p-2 rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Independent 2-Column Scroll on lg+ */}
        <div className="flex-1 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-white/10">
          <div className="lg:col-span-8 lg:overflow-y-auto p-4 sm:p-6 md:p-8 space-y-6">
            {activeTab === 'preview' ? (
              <PreviewReaderSheet
                document={doc}
                currentPageIndex={currentPageIndex}
                isOwned={isOwned}
                selectedTier={selectedTier}
                onSelectPage={setCurrentPageIndex}
                onAddToCart={onAddToCart}
                onOpenCheckoutDirect={onOpenCheckoutDirect}
              />
            ) : (
              <DocumentSpecsAndReviews
                document={doc}
                user={user}
                ownedEntry={library[doc.id]}
                onSignIn={onSignIn}
                onSubmitReview={onSubmitReview}
              />
            )}
          </div>

          <PurchaseSidebar
            document={doc}
            selectedTier={selectedTier}
            companionDoc={companionDoc}
            onSelectTier={setSelectedTier}
            onAddToCart={onAddToCart}
            onAddFrequentlyBoughtTogether={onAddFrequentlyBoughtTogether}
            onOpenCheckoutDirect={onOpenCheckoutDirect}
          />
        </div>
      </div>
    </div>
  );
};
