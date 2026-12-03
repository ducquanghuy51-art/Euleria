'use client';

import React from 'react';
import { BookOpen, Check } from 'lucide-react';
import { AcademicDocument, LibraryEntry } from '../../types/store';
import { formatVND } from '../../utils/storeLogic';

interface LearningPathModuleCardProps {
  doc: AcademicDocument;
  ownedEntry?: LibraryEntry;
  displayPrice: number;
  onSelectDocument: (doc: AcademicDocument, tab?: 'preview' | 'details') => void;
}

export const LearningPathModuleCard: React.FC<LearningPathModuleCardProps> = ({
  doc,
  ownedEntry,
  displayPrice,
  onSelectDocument,
}) => {
  const isOwned = Boolean(ownedEntry);

  return (
    <article
      className={`rounded-xl border p-4 sm:p-5 flex flex-col justify-between transition-colors ${
        isOwned
          ? 'bg-emerald-50/40 dark:bg-emerald-950/15 border-emerald-200/80 dark:border-emerald-500/30'
          : 'bg-[#FAF8F5]/70 dark:bg-slate-900/80 border-slate-200/90 dark:border-white/10 hover:border-indigo-400 dark:hover:border-indigo-500/60'
      }`}
    >
      <div>
        {/* Layer 1: Step Order, Code & Quiet Level/Ownership */}
        <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular">
          <span className="font-semibold text-indigo-600 dark:text-indigo-400">
            Bước 0{doc.moduleOrder} · {doc.code}
          </span>
          {isOwned && ownedEntry ? (
            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-sans font-medium">
              <Check className="w-3.5 h-3.5" />
              Đã sở hữu ({ownedEntry.progressPercent}%)
            </span>
          ) : (
            <span className="text-slate-500 dark:text-slate-400">Cấp độ {doc.level}</span>
          )}
        </div>

        {/* Layer 2: Unclamped 2-line Monograph Title */}
        <h4 className="mt-2 font-serif-academic font-semibold text-base text-[#0F172A] dark:text-white leading-snug">
          <button
            type="button"
            onClick={() => onSelectDocument(doc, 'preview')}
            className="text-left line-clamp-2 hover:text-indigo-600 dark:hover:text-indigo-400 hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-indigo-600 rounded-xs"
          >
            {doc.title}
          </button>
        </h4>

        {/* Layer 3: Single Flat Technical Line */}
        <p className="mt-1.5 text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
          {doc.pages} trang · {doc.problemsCount} bài toán
        </p>
      </div>

      {/* Layer 4: Price & Unified Preview Action */}
      <div className="mt-4 pt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2 text-xs">
        <span className="font-mono-tabular font-bold text-sm text-[#0F172A] dark:text-white">
          {isOwned ? 'Đã mở khóa' : formatVND(displayPrice)}
        </span>
        <button
          type="button"
          onClick={() => onSelectDocument(doc, 'preview')}
          className="inline-flex items-center gap-1.5 font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer whitespace-nowrap"
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span>{isOwned ? 'Đọc ngay' : 'Đọc thử 5 tr.'}</span>
        </button>
      </div>
    </article>
  );
};
