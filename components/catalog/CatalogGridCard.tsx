'use client';

import React from 'react';
import { BookOpen, Check, ShoppingBag } from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LibraryEntry,
  PricingTier,
} from '../../types/store';
import { BookMockup3D } from '../BookMockup3D';
import { formatVND } from '../../utils/storeLogic';

interface CatalogGridCardProps {
  doc: AcademicDocument;
  ownedEntry?: LibraryEntry;
  defaultBuyTier: PricingTier;
  onOpenPreview: (doc: AcademicDocument, initialTab?: 'preview' | 'details') => void;
  onAddToCart: (doc: AcademicDocument, tier: PricingTier) => void;
  onOpenInLibrary: (docId: string) => void;
}

export const CatalogGridCard: React.FC<CatalogGridCardProps> = ({
  doc,
  ownedEntry,
  defaultBuyTier,
  onOpenPreview,
  onAddToCart,
  onOpenInLibrary,
}) => {
  const isOwned = Boolean(ownedEntry);
  const displayPrice = ENABLE_LATEX_SALES ? doc.masterPrice : doc.standardPrice;

  return (
    <article className="group rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 hover:border-indigo-500/60 dark:hover:border-indigo-400/50 transition-all duration-200 flex flex-col justify-between overflow-hidden">
      <div>
        {/* Layer 1: Clean 3D Book Stage */}
        <button
          type="button"
          onClick={() => onOpenPreview(doc, 'preview')}
          aria-label={
            isOwned
              ? `Đọc nội dung và xem mục lục ${doc.title}`
              : `Đọc thử 5 trang và xem mục lục ${doc.title}`
          }
          className="w-full text-left relative pt-5 pb-6 px-6 bg-[#F4F1EA] dark:bg-slate-900/90 border-b border-slate-200/70 dark:border-white/10 flex flex-col items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-indigo-600"
        >
          <div className="w-full flex items-center justify-between text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 mb-4">
            <span>{doc.code}</span>
            <span>Cấp độ {doc.level}</span>
          </div>

          <BookMockup3D document={doc} size="md" />
        </button>

        {/* Layer 2 & 3: Quiet Metadata + Title & Summary */}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <span className="font-medium text-indigo-600 dark:text-indigo-400">
              {doc.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{doc.pages} trang</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{doc.problemsCount} bài toán</span>
          </div>

          <h3 className="mt-2 font-serif-academic text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors leading-snug">
            <button
              type="button"
              onClick={() => onOpenPreview(doc, 'details')}
              className="text-left line-clamp-2 cursor-pointer hover:underline focus-visible:outline-2 focus-visible:outline-indigo-600 rounded-xs"
            >
              {doc.title}
            </button>
          </h3>

          <p className="mt-1.5 text-xs text-[#475569] dark:text-slate-400 line-clamp-2 leading-relaxed">
            {doc.description}
          </p>
        </div>
      </div>

      {/* Layer 4: Clean Price & Primary Actions */}
      <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
        <div className="font-mono-tabular">
          <span className="text-base font-bold text-[#0F172A] dark:text-white">
            {formatVND(displayPrice)}
          </span>
          {ENABLE_LATEX_SALES && (
            <span className="ml-1.5 text-xs text-slate-400">/ {formatVND(doc.standardPrice)}</span>
          )}
        </div>

        {isOwned && ownedEntry ? (
          <button
            type="button"
            onClick={() => onOpenInLibrary(doc.id)}
            className="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Đã sở hữu ({ownedEntry.progressPercent}%)</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenPreview(doc, 'preview')}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-white/15 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-medium text-[#0F172A] dark:text-white inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span>Đọc thử</span>
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(doc, defaultBuyTier)}
              aria-label={`Thêm ${doc.title} vào giỏ hàng`}
              className="px-3.5 py-2 rounded-lg bg-[#D97706] hover:bg-amber-600 text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Mua ngay</span>
            </button>
          </div>
        )}
      </div>
    </article>
  );
};
