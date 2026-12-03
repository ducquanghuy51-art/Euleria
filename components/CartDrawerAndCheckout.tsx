'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Copy,
  Plus,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  AcademicDocument,
  CartItem,
  ENABLE_LATEX_SALES,
  PricingTier,
} from '../types/store';
import {
  calculateCartTotals,
  formatVND,
  generateVietQRPayload,
  getDocumentPrice,
  VISIBLE_PROMO_CODES,
} from '../utils/storeLogic';

interface CartDrawerAndCheckoutProps {
  isOpen: boolean;
  initialStep?: 'cart' | 'vietqr';
  onClose: () => void;
  cart: CartItem[];
  documents: AcademicDocument[];
  promoCode: string;
  onChangePromoCode: (code: string) => void;
  onUpdateItemTier: (docId: string, tier: PricingTier) => void;
  onRemoveItem: (docId: string) => void;
  onAddQuickUpsellDoc: (doc: AcademicDocument) => void;
  onCompletePurchase: (purchasedItems: CartItem[], totalPaid: number, transferCode: string) => void;
  onNavigateToLibrary: () => void;
}

export const CartDrawerAndCheckout: React.FC<CartDrawerAndCheckoutProps> = ({
  isOpen,
  initialStep = 'cart',
  onClose,
  cart,
  documents,
  promoCode,
  onChangePromoCode,
  onUpdateItemTier,
  onRemoveItem,
  onAddQuickUpsellDoc,
  onCompletePurchase,
  onNavigateToLibrary,
}) => {
  const [step, setStep] = useState<'cart' | 'vietqr' | 'success'>(initialStep);
  const [countdownSeconds, setCountdownSeconds] = useState(600); // 10 minutes
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [lastReceipt, setLastReceipt] = useState<{
    transferCode: string;
    totalPaid: number;
    count: number;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
    }
  }, [isOpen, initialStep]);

  useEffect(() => {
    if (!isOpen || step !== 'vietqr') return;
    const timer = setInterval(() => {
      setCountdownSeconds((prev) => (prev > 0 ? prev - 1 : 600));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, step]);

  const totals = useMemo(
    () => calculateCartTotals(cart, documents, promoCode),
    [cart, documents, promoCode]
  );

  const qrDetails = useMemo(
    () => generateVietQRPayload(totals.finalTotal, `${cart.length}M2026`),
    [totals.finalTotal, cart.length]
  );

  // Suggest an un-carted companion document for 1-click Smart Upsell
  const suggestedUpsellDoc = useMemo(() => {
    const cartDocIds = new Set(cart.map((c) => c.documentId));
    return documents.find((d) => !cartDocIds.has(d.id)) || null;
  }, [cart, documents]);

  if (!isOpen) return null;

  const minutes = String(Math.floor(countdownSeconds / 60)).padStart(2, '0');
  const seconds = String(countdownSeconds % 60).padStart(2, '0');

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1600);
  };

  const handleConfirmPayment = () => {
    setLastReceipt({
      transferCode: qrDetails.transferCode,
      totalPaid: totals.finalTotal,
      count: cart.length,
    });
    onCompletePurchase(cart, totals.finalTotal, qrDetails.transferCode);
    setStep('success');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ tài liệu và Thanh toán siêu tốc VietQR"
      className="fixed inset-0 z-50 flex justify-end"
    >
      {/* Glass Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-over Glassmorphism Drawer */}
      <div className="relative z-10 w-full max-w-lg h-full backdrop-blur-md bg-[#FAF8F5]/95 dark:bg-[#090D16]/95 border-l border-slate-200 dark:border-white/10 shadow-2xl flex flex-col justify-between overflow-hidden">
        {/* Top Drawer Header */}
        <div className="px-6 py-4 bg-white/80 dark:bg-[#111827]/80 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'vietqr' ? (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                aria-label="Quay lại giỏ hàng"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <ShoppingBag className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            )}
            <div>
              <h2 className="font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white">
                {step === 'cart'
                  ? `Giỏ Tài liệu Học thuật (${totals.itemCount})`
                  : step === 'vietqr'
                  ? 'Thanh toán Siêu tốc VietQR 1 Chạm'
                  : 'Mở khóa Ấn phẩm Thành công'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
            className="p-2 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {step === 'success' && lastReceipt ? (
            <div className="py-8 px-4 text-center space-y-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                <Check className="w-8 h-8" />
              </div>

              <div>
                <div className="text-xs font-mono-tabular uppercase font-semibold text-emerald-600 dark:text-emerald-400">
                  XÁC NHẬN GIAO DỊCH #{lastReceipt.transferCode}
                </div>
                <h3 className="mt-1 font-serif-academic text-2xl font-bold text-[#0F172A] dark:text-white">
                  Đã Mở khóa {lastReceipt.count} Chuyên khảo vào Thư viện!
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#475569] dark:text-slate-300">
                  {ENABLE_LATEX_SALES
                    ? 'Toàn bộ file PDF độ phân giải cao và mã nguồn LaTeX (.tex) gốc đã sẵn sàng để tải xuống và theo dõi tiến độ nghiên cứu.'
                    : 'Toàn bộ file PDF độ phân giải cao đã sẵn sàng để tải xuống và theo dõi tiến độ nghiên cứu trong Thư viện.'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 text-left text-xs font-mono-tabular space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Mã đối soát VietQR:</span>
                  <span className="font-bold text-[#0F172A] dark:text-white">
                    {lastReceipt.transferCode}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Tổng thanh toán:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    {formatVND(lastReceipt.totalPaid)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Bản quyền & Cập nhật:</span>
                  <span className="text-[#0F172A] dark:text-white">Trọn đời (Vĩnh viễn)</span>
                </div>
              </div>

              <div className="pt-3 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigateToLibrary();
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Mở "Thư viện của tôi" & Tải File PDF ngay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <ShoppingBag className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
              <div>
                <h3 className="font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white">
                  Giỏ tài liệu của bạn đang trống
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                  Khám phá các chuyên khảo Toán Olympic hoặc chọn lộ trình bộ sưu tập để nhận ưu đãi
                  đến 30%.
                </p>
              </div>
              {suggestedUpsellDoc && (
                <button
                  type="button"
                  onClick={() => onAddQuickUpsellDoc(suggestedUpsellDoc)}
                  className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
                >
                  + Thêm thử "{suggestedUpsellDoc.code}" vào giỏ
                </button>
              )}
            </div>
          ) : step === 'cart' ? (
            <>
              {/* CRO Trigger #3: Smart Upsell Progress Bar */}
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

                      {/* Edition Info / Tier Switcher inside Cart */}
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
                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#FAF8F5] dark:bg-slate-900 border border-slate-200 dark:border-white/10 text-xs font-mono-tabular uppercase text-[#0F172A] dark:text-white"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                  <span className="text-slate-400">Áp dụng nhanh:</span>
                  {VISIBLE_PROMO_CODES.map((p) => (
                    <button
                      key={p.code}
                      type="button"
                      onClick={() => onChangePromoCode(p.code)}
                      className={`px-2 py-0.5 rounded font-mono-tabular transition-colors cursor-pointer ${
                        promoCode.toUpperCase() === p.code
                          ? 'bg-indigo-600 text-white font-semibold'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {p.code} (-{p.percent}%)
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* CRO Trigger #6: Instant VietQR 1-Touch Checkout View */
            <div className="space-y-4">
              {/* 10-Minute Discount Reservation Countdown Banner */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-medium">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>Giữ mã ưu đãi & giá giảm trong:</span>
                </div>
                <span className="font-mono-tabular text-sm font-bold text-amber-700 dark:text-amber-400">
                  {minutes}:{seconds}
                </span>
              </div>

              {/* Simulated VietQR Matrix Card */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200 dark:border-white/10 text-center space-y-4">
                <div className="flex items-center justify-between text-xs font-mono-tabular text-slate-500 border-b border-slate-100 dark:border-white/10 pb-2.5">
                  <span className="font-bold text-indigo-600 dark:text-indigo-400">
                    VIETQR · NAPAS 247
                  </span>
                  <span>TỰ ĐỘNG KÍCH HOẠT TẢI FILE</span>
                </div>

                {/* Crisp SVG QR Code Representation */}
                <div className="w-48 h-48 mx-auto p-3 rounded-xl bg-white border-2 border-indigo-600/20 shadow-sm flex flex-col items-center justify-center relative">
                  <QrCode className="w-36 h-36 text-[#0F172A]" strokeWidth={1.5} />
                  <div className="mt-1 text-[10px] font-mono-tabular font-bold text-indigo-700">
                    {qrDetails.transferCode}
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Mở ứng dụng Ngân hàng bất kỳ hoặc MoMo / ZaloPay để quét mã VietQR (Số tiền & Nội
                  dung đã được điền tự động).
                </p>

                {/* Bank Transfer Details Table */}
                <div className="text-left rounded-xl bg-[#FAF8F5] dark:bg-slate-900 p-3.5 space-y-2.5 text-xs border border-slate-200/80 dark:border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Ngân hàng thụ hưởng:</span>
                    <span className="font-semibold text-[#0F172A] dark:text-white">
                      {qrDetails.bankName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Số tài khoản:</span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-tabular font-bold text-[#0F172A] dark:text-white">
                        {qrDetails.accountNumber}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy('acc', qrDetails.accountNumber)}
                        className="text-indigo-600 dark:text-indigo-400 hover:underline text-[11px] cursor-pointer"
                      >
                        {copiedField === 'acc' ? 'Đã chép' : 'Chép'}
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Số tiền tự động:</span>
                    <span className="font-mono-tabular text-sm font-bold text-amber-600 dark:text-amber-400">
                      {formatVND(qrDetails.amount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-white/10">
                    <span className="text-slate-500">Nội dung CK:</span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-tabular font-bold text-indigo-600 dark:text-indigo-400">
                        {qrDetails.transferCode}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy('memo', qrDetails.transferCode)}
                        className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline text-[11px] cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        {copiedField === 'memo' ? 'Đã chép' : 'Chép'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Sticky Summary & Primary CTA */}
        {cart.length > 0 && step !== 'success' && (
          <div className="p-6 bg-white dark:bg-[#111827] border-t border-slate-200 dark:border-white/10 space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Tạm tính ({totals.itemCount} ấn phẩm):</span>
                <span className="font-mono-tabular">{formatVND(totals.subtotal)}</span>
              </div>

              {totals.upsellDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                  <span>Ưu đãi Combo / Đơn hàng (-20%):</span>
                  <span className="font-mono-tabular">-{formatVND(totals.upsellDiscountAmount)}</span>
                </div>
              )}

              {totals.appliedPromo && (
                <div className="flex justify-between text-indigo-600 dark:text-indigo-400 font-medium">
                  <span>
                    Mã {totals.appliedPromo.code} (-{totals.appliedPromo.percent}%):
                  </span>
                  <span className="font-mono-tabular">-{formatVND(totals.promoDiscountAmount)}</span>
                </div>
              )}

              <div className="pt-2 border-t border-slate-200 dark:border-white/10 flex items-baseline justify-between">
                <span className="text-sm font-bold text-[#0F172A] dark:text-white">
                  Tổng thanh toán:
                </span>
                <div className="text-right">
                  <span className="font-mono-tabular text-xl font-bold text-[#0F172A] dark:text-white">
                    {formatVND(totals.finalTotal)}
                  </span>
                  {totals.totalSaved > 0 && (
                    <span className="block text-[11px] font-mono-tabular text-emerald-600 dark:text-emerald-400">
                      Tổng tiết kiệm: {formatVND(totals.totalSaved)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('vietqr')}
                className="w-full py-3.5 px-5 rounded-xl bg-[#D97706] hover:bg-amber-600 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <QrCode className="w-4 h-4" />
                <span>Thanh toán Siêu tốc VietQR 1 Chạm</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmPayment}
                className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Xác nhận đã chuyển khoản (Mở khóa ngay)</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
