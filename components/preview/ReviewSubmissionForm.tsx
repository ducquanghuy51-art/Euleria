'use client';

import React, { useEffect, useState } from 'react';
import { Check, Star } from 'lucide-react';
import { BuyerReview, PricingTier, ReviewSubmissionInput } from '../../types/store';

interface ReviewSubmissionFormProps {
  docId: string;
  defaultAuthorName: string;
  verifiedTier: PricingTier;
  existingReview?: BuyerReview;
  onSubmitReview: (docId: string, input: ReviewSubmissionInput) => Promise<void>;
}

const ROLE_OPTIONS = [
  'Học sinh Đội tuyển VMO/IMO',
  'Giáo viên Chuyên Toán',
  'Sinh viên / Nghiên cứu sinh',
  'Độc giả tự học chuyên sâu',
] as const;

export const ReviewSubmissionForm: React.FC<ReviewSubmissionFormProps> = ({
  docId,
  defaultAuthorName,
  verifiedTier,
  existingReview,
  onSubmitReview,
}) => {
  const [rating, setRating] = useState<number>(existingReview?.rating ?? 5);
  const [authorName, setAuthorName] = useState<string>(
    existingReview?.reviewerName || defaultAuthorName
  );
  const [role, setRole] = useState<string>(existingReview?.role || ROLE_OPTIONS[0]);
  const [organization, setOrganization] = useState<string>(existingReview?.organization || '');
  const [outcome, setOutcome] = useState<string>(existingReview?.outcome || '');
  const [comment, setComment] = useState<string>(existingReview?.comment || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    setRating(existingReview?.rating ?? 5);
    setAuthorName(existingReview?.reviewerName || defaultAuthorName);
    setRole(existingReview?.role || ROLE_OPTIONS[0]);
    setOrganization(existingReview?.organization || '');
    setOutcome(existingReview?.outcome || '');
    setComment(existingReview?.comment || '');
    setErrorMessage(null);
    setSuccessMessage(null);
  }, [docId, defaultAuthorName, existingReview]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const trimmedName = authorName.trim();
    const trimmedComment = comment.trim();

    if (trimmedName.length === 0) {
      setErrorMessage('Vui lòng nhập tên hiển thị của bạn.');
      return;
    }
    if (trimmedComment.length < 10) {
      setErrorMessage('Nhận xét cần tối thiểu 10 ký tự để đảm bảo chất lượng học thuật.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmitReview(docId, {
        authorName: trimmedName.slice(0, 80),
        role: role.slice(0, 80),
        organization: organization.trim().slice(0, 120),
        rating,
        comment: trimmedComment.slice(0, 1000),
        outcome: outcome.trim().slice(0, 200),
      });
      setSuccessMessage(
        existingReview
          ? 'Đã cập nhật đánh giá xác thực của bạn lên hệ thống.'
          : 'Cảm ơn bạn! Đánh giá xác thực đã được lưu và hiển thị công khai.'
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Không thể gửi đánh giá vào lúc này. Vui lòng thử lại.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-5 rounded-xl bg-[#FAF8F5] dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="font-serif-academic text-base font-bold text-[#0F172A] dark:text-white">
            {existingReview ? 'Cập nhật Đánh giá của Bạn' : 'Viết Đánh giá Xác thực'}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tài khoản của bạn đã xác minh sở hữu{' '}
            <span className="font-medium text-emerald-700 dark:text-emerald-400">
              {verifiedTier === 'master' ? 'Master Edition' : 'Ấn bản PDF'}
            </span>
            .
          </p>
        </div>

        {/* Star Selector */}
        <div className="flex items-center gap-1" role="group" aria-label="Chọn số sao đánh giá">
          {[1, 2, 3, 4, 5].map((star) => {
            const active = star <= rating;
            return (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`${star} sao`}
                aria-pressed={rating === star}
                className={`p-1 rounded-md transition-colors cursor-pointer ${
                  active
                    ? 'text-amber-500 hover:text-amber-600'
                    : 'text-slate-300 dark:text-slate-600 hover:text-amber-400'
                }`}
              >
                <Star className={`w-4 h-4 ${active ? 'fill-current' : ''}`} />
              </button>
            );
          })}
          <span className="ml-1.5 text-xs font-mono-tabular font-semibold text-[#0F172A] dark:text-white">
            {rating}/5
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={`review-author-${docId}`}
            className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1"
          >
            Tên hiển thị công khai *
          </label>
          <input
            id={`review-author-${docId}`}
            type="text"
            required
            maxLength={80}
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder="Ví dụ: Nguyễn Minh Quân"
            className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 text-xs text-[#0F172A] dark:text-white focus:outline-none focus:border-indigo-600"
          />
        </div>

        <div>
          <label
            htmlFor={`review-role-${docId}`}
            className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1"
          >
            Vai trò học thuật *
          </label>
          <select
            id={`review-role-${docId}`}
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 text-xs text-[#0F172A] dark:text-white focus:outline-none focus:border-indigo-600"
          >
            {ROLE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`review-org-${docId}`}
            className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1"
          >
            Trường / Đơn vị công tác (tùy chọn)
          </label>
          <input
            id={`review-org-${docId}`}
            type="text"
            maxLength={120}
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Ví dụ: THPT Chuyên KHTN"
            className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 text-xs text-[#0F172A] dark:text-white focus:outline-none focus:border-indigo-600"
          />
        </div>

        <div>
          <label
            htmlFor={`review-outcome-${docId}`}
            className="block text-[11px] font-medium text-slate-600 dark:text-slate-300 mb-1"
          >
            Kết quả thực tế sau khi học (tùy chọn)
          </label>
          <input
            id={`review-outcome-${docId}`}
            type="text"
            maxLength={200}
            value={outcome}
            onChange={(e) => setOutcome(e.target.value)}
            placeholder="Ví dụ: Giải Nhì VMO / Dùng làm tài liệu bồi dưỡng"
            className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 text-xs text-[#0F172A] dark:text-white focus:outline-none focus:border-indigo-600"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-1">
          <label
            htmlFor={`review-comment-${docId}`}
            className="text-[11px] font-medium text-slate-600 dark:text-slate-300"
          >
            Nhận xét chi tiết về cấu trúc chứng minh & hệ thống bài tập *
          </label>
          <span className="text-[11px] font-mono-tabular text-slate-400">
            {comment.length}/1000
          </span>
        </div>
        <textarea
          id={`review-comment-${docId}`}
          required
          minLength={10}
          maxLength={1000}
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Chia sẻ đánh giá thực tế của bạn (tối thiểu 10 ký tự)..."
          className="w-full px-3 py-2 rounded-lg bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 text-xs text-[#0F172A] dark:text-white focus:outline-none focus:border-indigo-600 resize-y"
        />
      </div>

      {errorMessage && (
        <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">{errorMessage}</p>
      )}

      {successMessage && (
        <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5 shrink-0" />
          <span>{successMessage}</span>
        </p>
      )}

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 rounded-lg bg-[#4F46E5] hover:bg-indigo-500 disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer"
        >
          {isSubmitting
            ? 'Đang lưu đánh giá...'
            : existingReview
              ? 'Cập nhật đánh giá'
              : 'Gửi đánh giá xác thực'}
        </button>
      </div>
    </form>
  );
};
