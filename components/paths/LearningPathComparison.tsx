'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  AcademicDocument,
  ENABLE_LATEX_SALES,
  LearningPathSeries,
  LibraryEntry,
} from '../../types/store';

interface LearningPathComparisonProps {
  seriesList: LearningPathSeries[];
  documents: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  isAuthenticated?: boolean;
}

function getSeriesAudienceNote(seriesId: string): string {
  switch (seriesId) {
    case 'series-number-theory':
      return 'Học sinh đội tuyển VMO, IMO hướng tới giải trọn vẹn câu Số học bậc cao; giáo viên xây dựng hệ thống chuyên đề đội tuyển.';
    case 'series-analysis-algebra':
      return 'Học sinh cần hệ thống hóa tư duy Giải tích – Đại số cho bài thi HSG Quốc gia và các bài toán Phương trình hàm, Đa thức IMO Shortlist.';
    case 'series-comb-geom-latex':
      return ENABLE_LATEX_SALES
        ? 'Học sinh thi VMO/IMO muốn hoàn thiện tư duy Tổ hợp – Hình học phẳng hiện đại, đồng thời làm chủ chế bản LaTeX/TikZ.'
        : 'Học sinh thi VMO/IMO và người tự học nâng cao muốn nắm vững phương pháp Tổ hợp rời rạc và Hình học phẳng xạ ảnh.';
    default:
      return 'Học sinh đội tuyển Toán Olympic và giảng viên cần tài liệu chuyên sâu có hệ thống.';
  }
}

export const LearningPathComparison: React.FC<LearningPathComparisonProps> = ({
  seriesList,
  documents,
  library,
  isAuthenticated = false,
}) => {
  const scrollToSeries = (seriesId: string) => {
    const el = document.getElementById(`path-${seriesId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-labelledby="path-comparison-heading"
      className="py-10 sm:py-14 bg-[#FAF8F5] dark:bg-[#090D16]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        <div className="mb-8">
          <div className="text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
            02. ĐỊNH HƯỚNG CHỌN LỘ TRÌNH PHÙ HỢP
          </div>
          <h2
            id="path-comparison-heading"
            className="mt-1.5 font-serif-academic text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-[#F8FAFC]"
          >
            Nên Bắt đầu từ Lộ trình nào theo Mục tiêu Thi đấu?
          </h2>
          <p className="mt-1.5 text-sm text-[#475569] dark:text-slate-400 max-w-[66ch]">
            Đối chiếu đối tượng phù hợp, trình tự học khuyến nghị và các định lý trụ cột của từng
            lộ trình trước khi chọn học.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {seriesList.map((series, index) => {
            const seriesDocs = series.documentIds
              .map((id) => documents.find((d) => d.id === id))
              .filter((d): d is AcademicDocument => Boolean(d))
              .sort((a, b) => a.moduleOrder - b.moduleOrder);

            const coreTheorems = seriesDocs
              .map((d) => d.keyTheorems[0])
              .filter(Boolean)
              .join(' · ');

            const isComplete =
              isAuthenticated &&
              seriesDocs.length > 0 &&
              seriesDocs.every((d) => Boolean(library[d.id]));

            const firstDoc = seriesDocs[0];
            const lastDoc = seriesDocs[seriesDocs.length - 1];
            const sequenceText =
              firstDoc && lastDoc
                ? firstDoc.id === lastDoc.id
                  ? `Bắt đầu trực tiếp với ${firstDoc.code} (Cấp độ ${firstDoc.level}).`
                  : `Học tuần tự ${seriesDocs.length} bước từ ${firstDoc.code} (${firstDoc.level}) đến ${lastDoc.code} (${lastDoc.level}).`
                : 'Học tuần tự theo các bước trong lộ trình.';

            return (
              <article
                key={series.id}
                className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div>
                    <div className="text-[11px] font-mono-tabular font-semibold text-indigo-600 dark:text-indigo-400">
                      ĐỊNH HƯỚNG 0{index + 1} · {series.categoryFocus.toUpperCase()}
                    </div>
                    <h3 className="mt-1.5 font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white leading-snug">
                      {series.title}
                    </h3>
                  </div>

                  <dl className="space-y-3 text-xs leading-relaxed border-t border-slate-100 dark:border-white/10 pt-4">
                    <div>
                      <dt className="font-mono-tabular uppercase text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        Ai nên học
                      </dt>
                      <dd className="mt-0.5 text-[#475569] dark:text-slate-300">
                        {getSeriesAudienceNote(series.id)}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono-tabular uppercase text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        Thứ tự khuyên dùng
                      </dt>
                      <dd className="mt-0.5 text-[#0F172A] dark:text-slate-200 font-medium">
                        {sequenceText}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-mono-tabular uppercase text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        Trọng tâm định lý
                      </dt>
                      <dd className="mt-0.5 text-[#475569] dark:text-slate-300">
                        {coreTheorems}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                  {isComplete ? (
                    <Link
                      href="/thu-vien"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>Đã hoàn tất · Mở Thư viện</span>
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToSeries(series.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                    >
                      <span>Xem các chuyên đề ở Lộ trình 0{index + 1}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
