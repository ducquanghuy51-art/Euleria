'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { AcademicDocument, ENABLE_LATEX_SALES } from '../types/store';
import { HERO_COLLECTION_IMAGE } from '../data/documents';
import { BookMockup3D } from './BookMockup3D';
import { formatVND } from '../utils/storeLogic';

interface HeroSectionProps {
  featuredDoc: AcademicDocument;
  secondaryDocs: AcademicDocument[];
  onPreviewDocument: (doc: AcademicDocument) => void;
  onAddBundleToCart: () => void;
  onExplorePaths: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredDoc,
  secondaryDocs,
  onPreviewDocument,
  onAddBundleToCart,
  onExplorePaths,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  const bundleOriginalPrice = ENABLE_LATEX_SALES ? 670000 : 440000;
  const bundleDiscountedPrice = ENABLE_LATEX_SALES ? 469000 : 308000;

  return (
    <section className="relative pt-6 pb-10 sm:pt-10 sm:pb-14 border-b border-slate-200/80 dark:border-white/10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Main 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Editorial Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono-tabular text-amber-700 dark:text-amber-400 mb-4">
                <span>ẤN PHẨM HỌC THUẬT CHỌN LỌC 2026</span>
                <span aria-hidden="true">·</span>
                <span>CHUẨN CHẾ BẢN SPRINGER & MIT PRESS</span>
              </div>

              <h1
                className="font-serif-academic font-bold text-[#0F172A] dark:text-[#F8FAFC] tracking-tight leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(2.15rem, 3.6vw, 3.35rem)' }}
              >
                {ENABLE_LATEX_SALES
                  ? 'Trọn bộ Chuyên khảo Toán Olympic Quốc tế & Mã nguồn LaTeX'
                  : 'Trọn bộ Chuyên khảo Toán Olympic Quốc tế & Sách điện tử PDF'}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#475569] dark:text-slate-300 leading-relaxed max-w-[64ch]">
                {ENABLE_LATEX_SALES ? (
                  <>
                    Hệ thống chuyên khảo chuyên sâu dành cho học sinh đội tuyển VMO, IMO và giáo
                    viên chuyên Toán. Mỗi ấn phẩm kết hợp lý thuyết định lý sắc bén, bình luận tư
                    duy giải toán và toàn bộ mã nguồn{' '}
                    <span className="font-mono-tabular text-sm">.tex</span> vector có thể chỉnh sửa
                    trực tiếp.
                  </>
                ) : (
                  <>
                    Hệ thống chuyên khảo điện tử (PDF chất lượng cao) dành cho học sinh đội tuyển
                    VMO, IMO và giáo viên chuyên Toán. Mỗi ấn phẩm kết hợp lý thuyết định lý sắc
                    bén, bình luận tư duy giải toán và hệ thống bài tập chọn lọc có lời giải chi
                    tiết.
                  </>
                )}
              </p>

              {/* Featured Bundle Highlight Box */}
              <div className="mt-6 p-4 sm:p-5 rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono-tabular text-amber-700 dark:text-amber-400 font-semibold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>VIP BUNDLE · BỘ 4 CHUYÊN ĐỀ SỐ HỌC OLYMPIC</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#0F172A] dark:text-slate-100">
                    Bạn đã sở hữu <span className="font-mono-tabular font-bold">2/4</span> chuyên
                    đề. Hoàn thiện 2 quyển còn lại (
                    {ENABLE_LATEX_SALES ? 'Master Edition' : 'Bản PDF Chất lượng cao'}) với ưu đãi{' '}
                    <span className="font-mono-tabular font-bold text-amber-600 dark:text-amber-400">
                      -30%
                    </span>
                    .
                  </p>
                </div>
                <div className="flex items-baseline gap-2 shrink-0">
                  <span className="text-xs font-mono-tabular line-through text-slate-400">
                    {formatVND(bundleOriginalPrice)}
                  </span>
                  <span className="text-lg font-mono-tabular font-bold text-[#0F172A] dark:text-white">
                    {formatVND(bundleDiscountedPrice)}
                  </span>
                </div>
              </div>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onAddBundleToCart}
                className="px-5 py-3 rounded-lg bg-[#D97706] hover:bg-amber-600 text-white font-semibold text-sm inline-flex items-center gap-2 shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Hoàn thiện Bộ Số học (-30%)</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onPreviewDocument(featuredDoc)}
                className="px-5 py-3 rounded-lg bg-white dark:bg-[#111827] hover:bg-slate-100 dark:hover:bg-slate-800 text-[#0F172A] dark:text-white border border-slate-300 dark:border-white/15 font-medium text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <span>Đọc thử 5 trang ({featuredDoc.code})</span>
              </button>

              <button
                type="button"
                onClick={onExplorePaths}
                className="px-3.5 py-3 text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Xem lộ trình 3 bộ sưu tập →
              </button>
            </div>
          </div>

          {/* Right Layered 3D Showcase Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative h-full min-h-[360px] rounded-2xl overflow-hidden border border-slate-200/90 dark:border-white/10 bg-slate-900 flex flex-col justify-between p-6">
              {/* Background Studio Photography */}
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

              {/* Measured Contrast Scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-slate-950/40"
              />

              {/* Top Showcase Header */}
              <div className="relative z-10 flex items-center justify-between text-xs font-mono-tabular text-slate-300">
                <span>
                  {ENABLE_LATEX_SALES ? 'ẤN BẢN HARDCOVER & LATEX' : 'ẤN BẢN CHUYÊN KHẢO PDF'}
                </span>
                <span>IMO / VMO ARCHIVE</span>
              </div>

              {/* Layered 3D Books Row */}
              <div className="relative z-10 my-6 flex items-center justify-center gap-4 sm:gap-6">
                {secondaryDocs[0] && (
                  <div
                    onClick={() => onPreviewDocument(secondaryDocs[0])}
                    className="hidden sm:block transform -translate-y-2 scale-90 opacity-90 hover:opacity-100 transition-transform cursor-pointer"
                    title={`Nhấn để đọc thử: ${secondaryDocs[0].title}`}
                  >
                    <BookMockup3D document={secondaryDocs[0]} size="sm" />
                  </div>
                )}

                <div
                  onClick={() => onPreviewDocument(featuredDoc)}
                  className="z-20 transform hover:scale-105 transition-transform cursor-pointer"
                  title={`Nhấn để đọc thử: ${featuredDoc.title}`}
                >
                  <BookMockup3D document={featuredDoc} size="md" />
                </div>

                {secondaryDocs[1] && (
                  <div
                    onClick={() => onPreviewDocument(secondaryDocs[1])}
                    className="hidden sm:block transform translate-y-2 scale-90 opacity-90 hover:opacity-100 transition-transform cursor-pointer"
                    title={`Nhấn để đọc thử: ${secondaryDocs[1].title}`}
                  >
                    <BookMockup3D document={secondaryDocs[1]} size="sm" />
                  </div>
                )}
              </div>

              {/* Bottom Caption */}
              <div className="relative z-10 pt-3 border-t border-white/15 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono-tabular text-amber-400">
                    TIÊU ĐIỂM TUẦN NÀY · {featuredDoc.code}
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
                  Xem mục lục
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Authoritative KPI Strip Below Hero Split */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="text-2xl sm:text-3xl font-mono-tabular font-bold text-[#0F172A] dark:text-white">
              2.330+ trang
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#475569] dark:text-slate-400">
              {ENABLE_LATEX_SALES
                ? 'Chuyên khảo biên soạn chuẩn học thuật kèm mã nguồn LaTeX gốc'
                : 'Chuyên khảo biên soạn chuẩn học thuật định dạng PDF độ phân giải cao'}
            </p>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-mono-tabular font-bold text-[#0F172A] dark:text-white">
              1.350+ bài toán
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#475569] dark:text-slate-400">
              Tuyển chọn từ VMO, IMO Shortlist, RMM & Putnam có lời giải bình luận
            </p>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-mono-tabular font-bold text-[#0F172A] dark:text-white">
              4.95 / 5.0 ★
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#475569] dark:text-slate-400">
              Đánh giá xác thực từ 1.620+ học sinh đội tuyển & giáo viên chuyên Toán
            </p>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-mono-tabular font-bold text-amber-600 dark:text-amber-400">
              {ENABLE_LATEX_SALES ? '100% Vector .tex' : '100% PDF Vector'}
            </div>
            <p className="mt-1 text-xs sm:text-sm text-[#475569] dark:text-slate-400">
              {ENABLE_LATEX_SALES
                ? 'Tặng kèm hình vẽ TikZ-Euclide & Asymptote chỉnh sửa trực tiếp ở gói Master'
                : 'Bản PDF vector sắc nét tích hợp Mục lục tương tác, đọc & in ấn trên mọi thiết bị'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
