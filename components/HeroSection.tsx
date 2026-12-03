'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, BookOpen } from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LearningPathSeries,
} from '../types/store';
import { HERO_COLLECTION_IMAGE } from '../data/documents';
import { BookMockup3D } from './BookMockup3D';

interface HeroSectionProps {
  featuredDoc: AcademicDocument;
  secondaryDocs: AcademicDocument[];
  documents: AcademicDocument[];
  seriesList: LearningPathSeries[];
  onPreviewDocument: (doc: AcademicDocument) => void;
  onExploreCatalog: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredDoc,
  secondaryDocs,
  documents,
  seriesList,
  onPreviewDocument,
  onExploreCatalog,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  const totalPages = documents.reduce((acc, doc) => acc + doc.pages, 0);
  const totalProblems = documents.reduce((acc, doc) => acc + doc.problemsCount, 0);

  return (
    <section className="relative pt-8 pb-10 sm:pt-12 sm:pb-14 border-b border-slate-200/80 dark:border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Main 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Editorial Column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold tracking-wide mb-3">
                EULERIA PRESS · CHUYÊN KHẢO TOÁN OLYMPIC
              </div>

              <h1
                className="font-serif-academic font-bold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
              >
                {ENABLE_LATEX_SALES
                  ? 'Chuyên khảo Toán Olympic & Mã nguồn LaTeX Học thuật'
                  : 'Chuyên khảo Toán Olympic Quốc tế & Ấn bản PDF'}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed max-w-[60ch]">
                {ENABLE_LATEX_SALES
                  ? 'Tủ sách chuyên sâu dành cho học sinh đội tuyển VMO, IMO và giảng viên chuyên Toán — hệ thống định lý chặt chẽ kèm toàn bộ mã nguồn LaTeX vector.'
                  : 'Tủ sách điện tử chuyên sâu dành cho học sinh đội tuyển VMO, IMO và giảng viên chuyên Toán — trình bày hệ thống định lý cốt lõi kèm lời giải bình luận.'}
              </p>
            </div>

            {/* Clean, Non-Overwhelming CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="px-5 py-3 rounded-lg bg-[#4F46E5] hover:bg-indigo-500 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Khám phá {documents.length} chuyên khảo</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onPreviewDocument(featuredDoc)}
                className="px-5 py-3 rounded-lg bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-slate-800 text-[#0F172A] dark:text-white border border-slate-300 dark:border-white/15 font-medium text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Đọc thử ({featuredDoc.code})</span>
              </button>

              <Link
                href="/lo-trinh"
                className="px-2 py-2.5 text-sm font-medium text-[#475569] dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>Xem {seriesList.length} lộ trình chuyên đề</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Layered 3D Showcase Column (5 cols) */}
          <div className="lg:col-span-5">
            <div className="relative min-h-[340px] rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/10 bg-slate-900 flex flex-col justify-between p-6">
              {!heroImgError ? (
                <Image
                  src={HERO_COLLECTION_IMAGE}
                  alt="Bộ sưu tập chuyên khảo Toán Olympic Euleria Press"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="object-cover opacity-40"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900"
                />
              )}

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-slate-950/40"
              />

              <div className="relative z-10 flex items-center justify-between text-xs font-mono-tabular text-slate-300">
                <span>
                  {ENABLE_LATEX_SALES ? 'ẤN BẢN HARDCOVER & LATEX' : 'ẤN BẢN CHUYÊN KHẢO PDF'}
                </span>
                <span>VMO · IMO</span>
              </div>

              {/* Layered 3D Books Row */}
              <div className="relative z-10 my-5 flex items-center justify-center gap-4 sm:gap-6">
                {secondaryDocs[0] && (
                  <button
                    type="button"
                    onClick={() => onPreviewDocument(secondaryDocs[0])}
                    aria-label={`Đọc thử chuyên khảo ${secondaryDocs[0].title}`}
                    title={`Nhấn để đọc thử: ${secondaryDocs[0].title}`}
                    className="hidden sm:block transform -translate-y-2 scale-90 opacity-90 hover:opacity-100 transition-transform cursor-pointer rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
                  >
                    <BookMockup3D document={secondaryDocs[0]} size="sm" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onPreviewDocument(featuredDoc)}
                  aria-label={`Đọc thử chuyên khảo ${featuredDoc.title}`}
                  title={`Nhấn để đọc thử: ${featuredDoc.title}`}
                  className="z-20 transform hover:scale-105 transition-transform cursor-pointer rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
                >
                  <BookMockup3D document={featuredDoc} size="md" />
                </button>

                {secondaryDocs[1] && (
                  <button
                    type="button"
                    onClick={() => onPreviewDocument(secondaryDocs[1])}
                    aria-label={`Đọc thử chuyên khảo ${secondaryDocs[1].title}`}
                    title={`Nhấn để đọc thử: ${secondaryDocs[1].title}`}
                    className="hidden sm:block transform translate-y-2 scale-90 opacity-90 hover:opacity-100 transition-transform cursor-pointer rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
                  >
                    <BookMockup3D document={secondaryDocs[1]} size="sm" />
                  </button>
                )}
              </div>

              <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono-tabular text-amber-400">
                    ẤN PHẨM TIÊU BIỂU · {featuredDoc.code}
                  </div>
                  <div className="text-sm font-serif-academic font-medium text-white truncate">
                    {featuredDoc.title}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onPreviewDocument(featuredDoc)}
                  className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-xs font-medium text-white backdrop-blur-xs whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Đọc thử
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Truthful, Dynamically Computed Metrics Strip */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="text-xl sm:text-2xl font-mono-tabular font-bold text-[#0F172A] dark:text-white">
              {documents.length} chuyên khảo
            </div>
            <p className="mt-1 text-xs text-[#475569] dark:text-slate-400">
              Danh mục chọn lọc cho đội tuyển VMO, IMO & bậc Đại học
            </p>
          </div>

          <div>
            <div className="text-xl sm:text-2xl font-mono-tabular font-bold text-[#0F172A] dark:text-white">
              {totalPages.toLocaleString('vi-VN')} trang
            </div>
            <p className="mt-1 text-xs text-[#475569] dark:text-slate-400">
              {ENABLE_LATEX_SALES
                ? 'Biên soạn chuẩn học thuật kèm mã nguồn LaTeX gốc'
                : 'Biên soạn định dạng PDF vector sắc nét, có mục lục tương tác'}
            </p>
          </div>

          <div>
            <div className="text-xl sm:text-2xl font-mono-tabular font-bold text-[#0F172A] dark:text-white">
              {totalProblems.toLocaleString('vi-VN')} bài toán
            </div>
            <p className="mt-1 text-xs text-[#475569] dark:text-slate-400">
              Tuyển chọn từ VMO, IMO Shortlist, Putnam kèm lời giải chi tiết
            </p>
          </div>

          <div>
            <div className="text-xl sm:text-2xl font-mono-tabular font-bold text-indigo-600 dark:text-indigo-400">
              {seriesList.length} lộ trình
            </div>
            <p className="mt-1 text-xs text-[#475569] dark:text-slate-400">
              Hệ thống hóa theo chuyên đề với ưu đãi hoàn thiện bộ sưu tập
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
