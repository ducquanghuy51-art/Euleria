'use client';

import React from 'react';
import { BookOpen, Check, FileText, ShoppingBag, Sparkles } from 'lucide-react';
import { AcademicDocument, ENABLE_LATEX_SALES, PricingTier } from '../../types/store';
import { formatVND, getDocumentPrice } from '../../utils/storeLogic';

interface PurchaseSidebarProps {
  document: AcademicDocument;
  selectedTier: PricingTier;
  companionDoc: AcademicDocument | null;
  onSelectTier: (tier: PricingTier) => void;
  onAddToCart: (doc: AcademicDocument, tier: PricingTier) => void;
  onAddFrequentlyBoughtTogether: (primaryDoc: AcademicDocument, companionDoc: AcademicDocument) => void;
  onOpenCheckoutDirect: (doc: AcademicDocument, tier: PricingTier) => void;
}

export const PurchaseSidebar: React.FC<PurchaseSidebarProps> = ({
  document,
  selectedTier,
  companionDoc,
  onSelectTier,
  onAddToCart,
  onAddFrequentlyBoughtTogether,
  onOpenCheckoutDirect,
}) => {
  const companionBundleOriginalPrice = companionDoc
    ? ENABLE_LATEX_SALES
      ? document.masterPrice + companionDoc.masterPrice
      : document.standardPrice + companionDoc.standardPrice
    : 0;

  return (
    <div className="lg:col-span-4 lg:overflow-y-auto p-4 sm:p-6 bg-white dark:bg-[#111827] flex flex-col justify-between space-y-6">
      <div className="space-y-5">
        {/* Social Proof Header */}
        <div className="pb-4 border-b border-slate-100 dark:border-white/10">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono-tabular">
            {document.reviewsCount > 0 ? (
              <span>
                ★ {document.rating.toFixed(1)}/5 ({document.reviewsCount} đánh giá thực tế)
              </span>
            ) : (
              <span>Chưa có đánh giá từ độc giả</span>
            )}
            <span>Ấn phẩm PDF Vector</span>
          </div>
          <p className="mt-1.5 text-xs text-[#475569] dark:text-slate-300">
            Tác giả:{' '}
            <strong className="text-[#0F172A] dark:text-white">
              {document.authors.join(', ')}
            </strong>
          </p>
        </div>

        {/* Edition Selection (Master Edition gated behind ENABLE_LATEX_SALES) */}
        {ENABLE_LATEX_SALES ? (
          <div role="radiogroup" aria-label="Chọn phiên bản tài liệu" className="space-y-3">
            <div className="text-xs font-mono-tabular uppercase font-semibold text-slate-500 dark:text-slate-400">
              Lựa chọn Phiên bản Sở hữu:
            </div>

            <div
              onClick={() => onSelectTier('master')}
              role="radio"
              aria-checked={selectedTier === 'master'}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTier('master');
                }
              }}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                selectedTier === 'master'
                  ? 'border-[#D97706] bg-amber-50/40 dark:bg-amber-950/20'
                  : 'border-slate-200 dark:border-white/10 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono-tabular font-bold text-amber-700 dark:text-amber-400 mb-1 whitespace-nowrap">
                <span className="inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  BẢN CHUYÊN GIA (MASTER)
                </span>
                <span>PHỔ BIẾN NHẤT</span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <span className="font-serif-academic font-bold text-base text-[#0F172A] dark:text-white">
                  PDF + Mã nguồn LaTeX + Bộ đề
                </span>
                <span className="font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                  {formatVND(document.masterPrice)}
                </span>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs text-[#475569] dark:text-slate-300">
                {document.masterBonusItems.map((bonus, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <span>{bonus}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              onClick={() => onSelectTier('standard')}
              role="radio"
              aria-checked={selectedTier === 'standard'}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTier('standard');
                }
              }}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                selectedTier === 'standard'
                  ? 'border-indigo-600 bg-indigo-50/30 dark:bg-indigo-950/20'
                  : 'border-slate-200 dark:border-white/10 hover:border-slate-300'
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono-tabular font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>ẤN BẢN ĐIỆN TỬ · STANDARD PDF</span>
                  </div>
                  <div className="font-serif-academic font-bold text-base text-[#0F172A] dark:text-white mt-0.5">
                    File PDF Vector Chất lượng cao ({document.pages} trang)
                  </div>
                </div>
                <span className="font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                  {formatVND(document.standardPrice)}
                </span>
              </div>

              <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                Bản PDF sắc nét in ấn trực tiếp, có bookmark mục lục từng chương (Không kèm mã
                nguồn .tex).
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="text-xs font-mono-tabular uppercase font-semibold text-slate-500 dark:text-slate-400">
              Thông tin Ấn bản Điện tử PDF:
            </div>

            <div className="p-4 rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/30 dark:bg-indigo-950/20">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div className="text-[11px] font-mono-tabular font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span>ẤN BẢN ĐIỆN TỬ · STANDARD PDF</span>
                  </div>
                  <div className="font-serif-academic font-bold text-base text-[#0F172A] dark:text-white mt-0.5">
                    File PDF Vector Chất lượng cao ({document.pages} trang)
                  </div>
                </div>
                <span className="font-mono-tabular text-lg font-bold text-[#0F172A] dark:text-white">
                  {formatVND(document.standardPrice)}
                </span>
              </div>

              <ul className="mt-3 space-y-1.5 text-xs text-[#475569] dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <span>
                    Trọn bộ {document.pages} trang A4 PDF Vector sắc nét ({document.fileSize}), hỗ
                    trợ đọc trên mọi thiết bị & in ấn trực tiếp
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <span>
                    Đầy đủ {document.problemsCount} bài toán Olympic kèm lời giải chi tiết và bình
                    luận kỹ thuật
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <span>
                    Tích hợp Bookmark mục lục tương tác từng chương và quyền cập nhật trọn đời
                  </span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Primary Purchase Actions */}
        <div className="space-y-2.5 pt-2">
          <button
            type="button"
            onClick={() => onOpenCheckoutDirect(document, selectedTier)}
            className="w-full py-3 px-4 rounded-xl bg-[#D97706] hover:bg-amber-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <span>Mua ngay 1 chạm · {formatVND(getDocumentPrice(document, selectedTier))}</span>
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(document, selectedTier)}
            className="w-full py-2.5 px-4 rounded-xl bg-[#4F46E5] hover:bg-indigo-500 text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              Thêm vào Giỏ hàng (
              {ENABLE_LATEX_SALES
                ? selectedTier === 'master'
                  ? 'Master Edition'
                  : 'Standard PDF'
                : 'Ấn bản PDF'}
              )
            </span>
          </button>
        </div>

        {/* Smart Upsell & Frequently Bought Together */}
        {companionDoc && (
          <div className="p-4 rounded-xl bg-[#FAF8F5] dark:bg-slate-900/90 border border-slate-200/90 dark:border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono-tabular text-indigo-600 dark:text-indigo-400 font-semibold">
              <span>THƯỜNG ĐƯỢC MUA CÙNG NHAU</span>
              <span className="text-amber-600 dark:text-amber-400">GIẢM NGAY 20%</span>
            </div>

            <p className="text-xs text-[#475569] dark:text-slate-300 leading-relaxed">
              Mua kèm thêm <strong>1 chuyên khảo PDF</strong> nữa để kích hoạt ưu đãi{' '}
              <strong className="text-amber-600 dark:text-amber-400">
                Giảm ngay 20% toàn bộ đơn hàng
              </strong>
              :
            </p>

            <div className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-white/10">
              <div className="text-[11px] font-mono-tabular text-slate-400">
                + {companionDoc.code} · {companionDoc.category}
              </div>
              <div className="text-xs font-semibold text-[#0F172A] dark:text-white line-clamp-1">
                {companionDoc.title}
              </div>
              <div className="mt-1 flex items-center justify-between text-xs font-mono-tabular">
                <span className="text-slate-400 line-through">
                  Tổng: {formatVND(companionBundleOriginalPrice)}
                </span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  Còn: {formatVND(Math.round(companionBundleOriginalPrice * 0.8))}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onAddFrequentlyBoughtTogether(document, companionDoc)}
              className="w-full py-2 px-3 rounded-lg border border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              + Thêm cả bộ 2 chuyên khảo vào giỏ (-20%)
            </button>
          </div>
        )}
      </div>

      {/* Instant Guarantee Footer */}
      <div className="pt-4 border-t border-slate-100 dark:border-white/10 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
        <div className="flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span>
            {ENABLE_LATEX_SALES
              ? 'Kích hoạt tải file PDF & LaTeX tức thì sau khi quét mã VietQR.'
              : 'Kích hoạt tải file PDF tức thì sau khi quét mã VietQR.'}
          </span>
        </div>
        <div>Cập nhật miễn phí trọn đời các bản sửa lỗi & bổ sung đề IMO mới.</div>
      </div>
    </div>
  );
};
