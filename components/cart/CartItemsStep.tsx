'use client';

import React from 'react';
import { Plus, Sparkles, Tag, Trash2, X } from 'lucide-react';
import {
  AcademicDocument,
  CartItem,
  ENABLE_LATEX_SALES,
  PricingTier,
} from '../../types/store';
import {
  CartCalculationResult,
  formatVND,
  getDocumentPrice,
  VISIBLE_PROMO_CODES,
} from '../../utils/storeLogic';

interface CartItemsStepProps {
  cart: CartItem[];
  documents: AcademicDocument[];
  totals: CartCalculationResult;
  promoCode: string;
  suggestedUpsellDoc: AcademicDocument | null;
  onChangePromoCode: (code: string) => void;
  onUpdateItemTier: (docId: string, tier: PricingTier) => void;
  onRemoveItem: (docId: string) => void;
  onAddQuickUpsellDoc: (doc: AcademicDocument) => void;
}

export const CartItemsStep: React.FC<CartItemsStepProps> = ({
  cart,
  documents,
  totals,
  promoCode,
  suggestedUpsellDoc,
  onChangePromoCode,
  onUpdateItemTier,
  onRemoveItem,
  onAddQuickUpsellDoc,
}) => {
  return (
    <>
      {/* Smart Upsell Progress Bar */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10">
        <div className="flex items-center justify-between gap-2 text-xs font-medium">
          {totals.upsellUnlocked ? (
            <span className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
              Đã kích hoạt Giảm ngay 20% toàn bộ đơn hàng (Tiết kiệm{' '}
              {formatVND(totals.upsellDiscountAmount)})!
            </span>
          ) : (
            <span className="text-[#0F172A] dark:text-slate-200">
              Mua thêm <strong>1 tài liệu</strong> (hoặc{' '}
              <strong className="font-mono-tabular text-amber-600 dark:text-amber-400">
                {formatVND(totals.amountNeededForUpsell)}
              </strong>
              ) nữa để được{' '}
              <strong className="text-amber-600 dark:text-amber-400">
                Giảm ngay 20% toàn bộ đơn hàng
              </strong>
            </span>
          )}
        </div>

        <div className="mt-2.5 w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-600 to-amber-500 transition-all duration-300"
            style={{ width: `${totals.upsellProgressPercent}%` }}
          />
        </div>
      </div>

      {/* Cart Items List */}
      <div className="space-y-3">
        {cart.map((item) => {
          const doc = documents.find((d) => d.id === item.documentId);
          if (!doc) return null;
          const price = getDocumentPrice(doc, item.tier);

          return (
            <div
              key={item.documentId}
              className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono-tabular text-indigo-600 dark:text-indigo-400">
                    {doc.code} · {doc.category} · {doc.pages} trang
                  </div>
                  <h4 className="font-serif-academic font-bold text-sm sm:text-base text-[#0F172A] dark:text-white">
                    {doc.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveItem(doc.id)}
                  aria-label={`Xóa ${doc.title} khỏi giỏ hàng`}
                  className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-white/5">
                {ENABLE_LATEX_SALES ? (
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-[#FAF8F5] dark:bg-slate-900">
                    <button
                      type="button"
                      onClick={() => onUpdateItemTier(doc.id, 'standard')}
                      className={`px-2 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                        item.tier === 'standard'
                          ? 'bg-white dark:bg-slate-800 text-[#0F172A] dark:text-white shadow-2xs font-semibold'
                          : 'text-slate-500'
                      }`}
                    >
                      Standard PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateItemTier(doc.id, 'master')}
                      className={`px-2 py-1 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                        item.tier === 'master'
                          ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 font-semibold'
                          : 'text-slate-500'
                      }`}
                    >
                      Master (+LaTeX)
                    </button>
                  </div>
                ) : (
                  <span className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400">
                    Ấn bản PDF Chất lượng cao ({doc.fileSize})
                  </span>
                )}

                <span className="font-mono-tabular text-sm font-bold text-[#0F172A] dark:text-white">
                  {formatVND(price)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 1-Click Frequently Bought Together Upsell Card inside Cart */}
      {suggestedUpsellDoc && (
        <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-500/30 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[10px] font-mono-tabular uppercase font-bold text-indigo-600 dark:text-indigo-400">
              GỢI Ý MUA KÈM ĐỂ GIẢM 20% TOÀN ĐƠN
            </div>
            <div className="text-xs font-serif-academic font-bold text-[#0F172A] dark:text-white truncate mt-0.5">
              {suggestedUpsellDoc.title}
            </div>
            <div className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
              {ENABLE_LATEX_SALES
                ? `${formatVND(suggestedUpsellDoc.masterPrice)} (Master Edition + .tex)`
                : `${formatVND(suggestedUpsellDoc.standardPrice)} (Ấn bản PDF Chất lượng cao)`}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onAddQuickUpsellDoc(suggestedUpsellDoc)}
            className="px-3 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Thêm ngay</span>
          </button>
        </div>
      )}

      {/* Promo Code Input & Quick Chips */}
      <div className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-white/10 space-y-2.5">
        <label
          htmlFor="promo-input"
          className="text-xs font-medium text-slate-600 dark:text-slate-300 flex items-center gap-1.5"
        >
          <Tag className="w-3.5 h-3.5 text-indigo-600" />
          <span>Mã học bổng / Ưu đãi học thuật:</span>
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              id="promo-input"
              type="text"
              value={promoCode}
              onChange={(e) => onChangePromoCode(e.target.value)}
              placeholder={
                ENABLE_LATEX_SALES
                  ? 'Nhập mã (VD: IMO2026, LATEXPRO)'
                  : 'Nhập mã (VD: IMO2026, OLYMPIC50)'
              }
              className="w-full px-3 py-1.5 pr-8 rounded-lg bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-mono-tabular uppercase text-[#0F172A] dark:text-white"
            />
            {promoCode && (
              <button
                type="button"
                onClick={() => onChangePromoCode('')}
                aria-label="Xóa mã ưu đãi"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="text-slate-400">Áp dụng nhanh:</span>
          {VISIBLE_PROMO_CODES.map((p) => {
            const isSelected = promoCode.toUpperCase() === p.code;
            return (
              <button
                key={p.code}
                type="button"
                onClick={() => onChangePromoCode(isSelected ? '' : p.code)}
                className={`px-2 py-0.5 rounded font-mono-tabular transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {p.code} (-{p.percent}%)
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
