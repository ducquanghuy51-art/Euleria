'use client';

import React from 'react';
import { Star } from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LibraryEntry,
  PricingTier,
} from '../../types/store';
import { formatVND } from '../../utils/storeLogic';

interface CatalogTableViewProps {
  documents: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  defaultBuyTier: PricingTier;
  onOpenPreview: (doc: AcademicDocument, initialTab?: 'preview' | 'details') => void;
  onAddToCart: (doc: AcademicDocument, tier: PricingTier) => void;
  onOpenInLibrary: (docId: string) => void;
}

export const CatalogTableView: React.FC<CatalogTableViewProps> = ({
  documents,
  library,
  defaultBuyTier,
  onOpenPreview,
  onAddToCart,
  onOpenInLibrary,
}) => {
  return (
    <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-white/10 bg-[#FAF8F5] dark:bg-slate-900/80 text-[11px] font-mono-tabular uppercase text-slate-500 dark:text-slate-400">
              <th className="py-3.5 px-4">Mã số</th>
              <th className="py-3.5 px-4">Chuyên khảo & Định lý Trọng tâm</th>
              <th className="py-3.5 px-4">Chuyên đề · Cấp độ</th>
              <th className="py-3.5 px-4 text-right">Độ khó</th>
              <th className="py-3.5 px-4 text-right">Số trang</th>
              <th className="py-3.5 px-4 text-right">Đánh giá</th>
              <th className="py-3.5 px-4 text-right">
                {ENABLE_LATEX_SALES ? 'Giá (PDF / Master)' : 'Giá Bản PDF'}
              </th>
              <th className="py-3.5 px-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5 text-xs sm:text-sm">
            {documents.map((doc) => {
              const isOwned = Boolean(library[doc.id]);

              return (
                <tr
                  key={doc.id}
                  className="hover:bg-slate-50/90 dark:hover:bg-slate-800/50 transition-colors"
                >
                  <td className="py-4 px-4 font-mono-tabular text-xs font-semibold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                    {doc.code}
                  </td>
                  <td className="py-4 px-4 max-w-md">
                    <button
                      type="button"
                      onClick={() => onOpenPreview(doc, 'details')}
                      className="text-left font-serif-academic font-bold text-[#0F172A] dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-600 rounded-xs"
                    >
                      {doc.title}
                    </button>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {doc.keyTheorems.slice(0, 3).join(' · ')}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {doc.category} · {doc.level}
                  </td>
                  <td className="py-4 px-4 text-right font-mono-tabular text-xs font-semibold text-[#0F172A] dark:text-white whitespace-nowrap">
                    {doc.difficulty}/10
                  </td>
                  <td className="py-4 px-4 text-right font-mono-tabular text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {doc.pages} tr.
                  </td>
                  <td className="py-4 px-4 text-right font-mono-tabular text-xs whitespace-nowrap">
                    {doc.reviewsCount > 0 ? (
                      <span className="inline-flex items-center justify-end gap-1 text-amber-600 dark:text-amber-400">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {doc.rating.toFixed(1)} ({doc.reviewsCount})
                      </span>
                    ) : (
                      <span className="text-slate-400 dark:text-slate-500">Chưa có đánh giá</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right font-mono-tabular whitespace-nowrap">
                    {ENABLE_LATEX_SALES ? (
                      <>
                        <span className="text-xs text-slate-400">
                          {formatVND(doc.standardPrice)} /{' '}
                        </span>
                        <span className="font-bold text-[#0F172A] dark:text-white">
                          {formatVND(doc.masterPrice)}
                        </span>
                      </>
                    ) : (
                      <span className="font-bold text-[#0F172A] dark:text-white">
                        {formatVND(doc.standardPrice)}
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenPreview(doc, 'preview')}
                        className="px-2.5 py-1.5 rounded-md border border-slate-200 dark:border-white/15 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        {isOwned ? 'Đọc ngay' : 'Đọc thử 5 tr.'}
                      </button>
                      {isOwned ? (
                        <button
                          type="button"
                          onClick={() => onOpenInLibrary(doc.id)}
                          className="px-2.5 py-1.5 rounded-md bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Đã sở hữu
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onAddToCart(doc, defaultBuyTier)}
                          className="px-2.5 py-1.5 rounded-md bg-[#D97706] hover:bg-amber-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          + Giỏ
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
