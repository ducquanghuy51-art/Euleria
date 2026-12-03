'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Check, FileCode2, FileText, Search, X } from 'lucide-react';
import { AcademicDocument, ENABLE_LATEX_SALES, LibraryEntry } from '../types/store';
import { formatVND } from '../utils/storeLogic';

interface CommandModalProps {
  isOpen: boolean;
  onClose: () => void;
  documents: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  onSelectDocument: (doc: AcademicDocument, initialTab?: 'preview' | 'details') => void;
  onApplyQuickSearch: (query: string) => void;
}

const ALL_THEOREM_TAGS = [
  'Bổ đề LTE',
  'Định lý Zsigmondy',
  'Luật Tương hỗ Gauss',
  'Stolz–Cesàro',
  'Định lý Turán',
  'Phép Nghịch đảo',
  'TikZ-Euclide',
  'IMO',
];

const QUICK_THEOREM_TAGS = ENABLE_LATEX_SALES
  ? ALL_THEOREM_TAGS
  : ALL_THEOREM_TAGS.filter((t) => t !== 'TikZ-Euclide');

export const CommandModal: React.FC<CommandModalProps> = ({
  isOpen,
  onClose,
  documents,
  library,
  onSelectDocument,
  onApplyQuickSearch,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setActiveIndex(0);
      const timer = setTimeout(() => inputRef.current?.focus(), 40);
      return () => clearTimeout(timer);
    }
    setQuery('');
    previousFocusRef.current?.focus?.();
    previousFocusRef.current = null;
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return documents;
    return documents.filter((doc) => {
      const searchable = [
        doc.title,
        doc.subtitle,
        doc.code,
        doc.category,
        doc.level,
        ...doc.authors,
        ...doc.keyTheorems,
        ...doc.formats,
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(q);
    });
  }, [documents, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (results.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => {
          const next = (prev + 1) % results.length;
          itemRefs.current[next]?.scrollIntoView({ block: 'nearest' });
          return next;
        });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => {
          const next = (prev - 1 + results.length) % results.length;
          itemRefs.current[next]?.scrollIntoView({ block: 'nearest' });
          return next;
        });
      } else if (e.key === 'Enter' && document.activeElement === inputRef.current) {
        const chosen = results[activeIndex];
        if (chosen) {
          e.preventDefault();
          onSelectDocument(chosen, 'preview');
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, results, activeIndex, onSelectDocument]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tìm kiếm chuyên khảo, định lý và tài liệu"
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-4"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
      />

      {/* Command Palette Container */}
      <div className="relative z-10 w-full max-w-2xl rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-white/10">
          <Search className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên chuyên khảo, định lý (VD: Zsigmondy, LTE, Gauss, Turán), cấp độ (VMO, IMO)..."
            aria-label="Từ khóa tìm kiếm chuyên khảo hoặc định lý"
            className="w-full bg-transparent text-sm sm:text-base text-[#0F172A] dark:text-[#F8FAFC] placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Xóa từ khóa tìm kiếm"
              className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 px-1.5 py-0.5 cursor-pointer"
            >
              Xóa
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng tìm kiếm"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Theorem Filter Buttons */}
        <div className="px-4 py-2.5 bg-[#FAF8F5] dark:bg-slate-900/70 border-b border-slate-200/70 dark:border-white/10 flex items-center gap-1.5 overflow-x-auto">
          <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap mr-1">
            Định lý & Từ khóa:
          </span>
          {QUICK_THEOREM_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(tag)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                query.toLowerCase() === tag.toLowerCase()
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-white/10 hover:border-indigo-500'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div
          role="listbox"
          aria-label="Kết quả tìm kiếm chuyên khảo"
          className="max-h-[380px] overflow-y-auto divide-y divide-slate-100 dark:divide-white/5"
        >
          {results.length === 0 ? (
            <div className="py-12 px-6 text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Không tìm thấy chuyên khảo nào khớp với "{query}"
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Thử tìm kiếm theo định lý như "LTE", "Gauss", "Stolz", "Brocard" hoặc cấp độ "IMO".
              </p>
            </div>
          ) : (
            results.map((doc, idx) => {
              const isOwned = Boolean(library[doc.id]);
              const isHighlighted = idx === activeIndex;
              return (
                <div
                  key={doc.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  role="option"
                  aria-selected={isHighlighted}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`p-4 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    isHighlighted
                      ? 'bg-indigo-50/70 dark:bg-indigo-950/40'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
                      <span>{doc.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{doc.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>Cấp độ {doc.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{doc.pages} trang</span>
                      {isOwned && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-sans font-medium inline-flex items-center gap-1">
                            <Check className="w-3 h-3" /> Đã sở hữu
                          </span>
                        </>
                      )}
                    </div>
                    <h4 className="mt-1 font-serif-academic font-semibold text-base text-[#0F172A] dark:text-[#F8FAFC] truncate">
                      {doc.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 truncate">
                      Định lý trọng tâm: {doc.keyTheorems.slice(0, 3).join(' · ')}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!isOwned && (
                      <span className="font-mono-tabular text-sm font-semibold text-[#0F172A] dark:text-white mr-2">
                        {formatVND(ENABLE_LATEX_SALES ? doc.masterPrice : doc.standardPrice)}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        onSelectDocument(doc, 'preview');
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/15 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                      <span>{isOwned ? 'Đọc ngay' : 'Đọc thử 5 trang'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectDocument(doc, 'details');
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-medium text-white inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                    >
                      <span>Chi tiết</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-4 py-2.5 bg-[#FAF8F5] dark:bg-slate-900/90 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2 min-w-0">
            {ENABLE_LATEX_SALES ? (
              <>
                <FileCode2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                <span className="truncate">
                  ↑↓ chọn · Enter đọc thử · Esc đóng
                </span>
              </>
            ) : (
              <>
                <FileText className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                <span className="truncate">
                  PDF vector sắc nét · Dùng ↑↓ chọn, Enter đọc thử, Esc đóng
                </span>
              </>
            )}
          </div>
          {query && (
            <button
              type="button"
              onClick={() => {
                onApplyQuickSearch(query);
                onClose();
              }}
              className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lọc toàn bộ danh mục theo "{query}" →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
