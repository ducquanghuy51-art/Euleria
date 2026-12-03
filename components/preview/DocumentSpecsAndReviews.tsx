'use client';

import React from 'react';
import { Lock, Star } from 'lucide-react';
import {
  AcademicDocument,
  AuthUser,
  ENABLE_LATEX_SALES,
  LibraryEntry,
  ReviewSubmissionInput,
} from '../../types/store';
import { ReviewSubmissionForm } from './ReviewSubmissionForm';

interface DocumentSpecsAndReviewsProps {
  document: AcademicDocument;
  user: AuthUser | null;
  ownedEntry?: LibraryEntry;
  onSignIn?: () => Promise<void>;
  onSubmitReview?: (docId: string, input: ReviewSubmissionInput) => Promise<void>;
}

export const DocumentSpecsAndReviews: React.FC<DocumentSpecsAndReviewsProps> = ({
  document,
  user,
  ownedEntry,
  onSignIn,
  onSubmitReview,
}) => {
  const hasReviews = document.reviewsCount > 0;
  const userExistingReview = user
    ? document.reviews.find((rev) => rev.authorId === user.uid)
    : undefined;

  return (
    <div className="space-y-6">
      {/* Technical Specifications Grid */}
      <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 p-6">
        <h3 className="font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white mb-4">
          Thông số Kỹ thuật của Ấn phẩm
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-slate-900">
            <span className="text-slate-400 block">Tổng số trang</span>
            <span className="font-mono-tabular text-base font-bold text-[#0F172A] dark:text-white mt-0.5 block">
              {document.pages} trang A4
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-slate-900">
            <span className="text-slate-400 block">Số bài toán Olympic</span>
            <span className="font-mono-tabular text-base font-bold text-[#0F172A] dark:text-white mt-0.5 block">
              {document.problemsCount} bài có giải
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-slate-900">
            <span className="text-slate-400 block">Định dạng bàn giao</span>
            <span className="font-mono-tabular text-base font-bold text-indigo-600 dark:text-indigo-400 mt-0.5 block">
              {ENABLE_LATEX_SALES ? 'PDF + .TEX Vector' : 'PDF Vector Sắc nét'}
            </span>
          </div>
          <div className="p-3 rounded-lg bg-[#FAF8F5] dark:bg-slate-900">
            <span className="text-slate-400 block">Cập nhật & Dung lượng</span>
            <span className="font-mono-tabular text-base font-bold text-[#0F172A] dark:text-white mt-0.5 block">
              {document.updatedAt} ({document.fileSize})
            </span>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/10">
          <h4 className="text-xs font-mono-tabular uppercase font-semibold text-slate-500 dark:text-slate-400 mb-2">
            Các Định lý & Kỹ thuật Trọng tâm trong Chuyên khảo:
          </h4>
          <div className="text-xs sm:text-sm text-[#0F172A] dark:text-slate-200 leading-relaxed">
            {document.keyTheorems.join(' · ')}
          </div>
        </div>
      </div>

      {/* Verified Buyer Reviews */}
      <div className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white">
              Đánh giá Xác thực từ Độc giả Sở hữu
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {hasReviews
                ? `Điểm trung bình ${document.rating.toFixed(1)}/5.0 từ ${document.reviewsCount} độc giả đã xác minh quyền sở hữu.`
                : 'Chưa có đánh giá thực tế từ độc giả đã xác minh quyền sở hữu.'}
            </p>
          </div>
          {hasReviews && (
            <div className="flex items-center gap-1 text-amber-500 font-mono-tabular text-sm font-bold">
              <Star className="w-4 h-4 fill-current" />
              <span>{document.rating.toFixed(1)} / 5.0</span>
            </div>
          )}
        </div>

        {/* Review Submission Gate */}
        {ownedEntry && user && onSubmitReview ? (
          <ReviewSubmissionForm
            docId={document.id}
            defaultAuthorName={user.displayName}
            verifiedTier={ownedEntry.purchasedTier}
            existingReview={userExistingReview}
            onSubmitReview={onSubmitReview}
          />
        ) : (
          <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900/60 border border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4 text-slate-400 shrink-0" />
              <span>
                {user
                  ? 'Chỉ tài khoản đã sở hữu chuyên khảo này mới có thể gửi đánh giá xác thực.'
                  : 'Đăng nhập tài khoản đã sở hữu chuyên khảo để gửi đánh giá xác thực.'}
              </span>
            </div>
            {!user && onSignIn && (
              <button
                type="button"
                onClick={onSignIn}
                className="font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Đăng nhập Google
              </button>
            )}
          </div>
        )}

        {/* Reviews List or Honest Empty State */}
        {hasReviews ? (
          <div className="space-y-4">
            {document.reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900/80 border border-slate-200/80 dark:border-white/10"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-semibold text-sm text-[#0F172A] dark:text-white">
                      {rev.reviewerName}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {' '}
                      · {rev.role}
                      {rev.organization ? ` · ${rev.organization}` : ''}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-mono-tabular">
                    <span className="inline-flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3 h-3 fill-current" />
                      {rev.rating.toFixed(1)}
                    </span>
                    <span className="text-emerald-700 dark:text-emerald-400">
                      {ENABLE_LATEX_SALES
                        ? `✓ Đã sở hữu ${
                            rev.verifiedTier === 'master' ? 'Master Edition' : 'Standard PDF'
                          }`
                        : '✓ Đã sở hữu Ấn bản PDF'}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] dark:text-slate-300 leading-relaxed">
                  "{rev.comment}"
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  {rev.outcome ? (
                    <span className="font-medium text-indigo-600 dark:text-indigo-400">
                      Kết quả thực tế: {rev.outcome}
                    </span>
                  ) : (
                    <span />
                  )}
                  {rev.date && (
                    <span className="font-mono-tabular text-[11px] text-slate-400">{rev.date}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 px-4 rounded-xl border border-dashed border-slate-200 dark:border-white/10 text-center">
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
              Ấn phẩm này chưa có đánh giá công khai. Các nhận xét hiển thị tại đây hoàn toàn từ
              tài khoản đã xác minh sở hữu chuyên khảo trong thư viện.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
