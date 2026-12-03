'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, LogIn, QrCode, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import { AcademicDocument, CartItem, LibraryEntry, PricingTier } from '../types/store';
import {
  calculateCartTotals,
  formatVND,
  generateVietQRPayload,
  getCartUpsellDoc,
} from '../utils/storeLogic';
import { CartItemsStep } from './cart/CartItemsStep';
import { VietQRCheckoutStep } from './cart/VietQRCheckoutStep';
import { CheckoutSuccessStep } from './cart/CheckoutSuccessStep';

interface CartDrawerAndCheckoutProps {
  isOpen: boolean;
  initialStep?: 'cart' | 'vietqr';
  onClose: () => void;
  cart: CartItem[];
  documents: AcademicDocument[];
  library: Record<string, LibraryEntry>;
  isAuthenticated: boolean;
  isAuthLoading?: boolean;
  onSignIn: () => void;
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
  library,
  isAuthenticated,
  isAuthLoading = false,
  onSignIn,
  promoCode,
  onChangePromoCode,
  onUpdateItemTier,
  onRemoveItem,
  onAddQuickUpsellDoc,
  onCompletePurchase,
  onNavigateToLibrary,
}) => {
  const [step, setStep] = useState<'cart' | 'vietqr' | 'success'>(initialStep);
  const [countdownSeconds, setCountdownSeconds] = useState(600);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [lastReceipt, setLastReceipt] = useState<{
    transferCode: string;
    totalPaid: number;
    count: number;
  } | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
    }
  }, [isOpen, initialStep]);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const timer = setTimeout(() => closeButtonRef.current?.focus(), 40);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
      previousFocusRef.current = null;
    };
  }, [isOpen, onClose]);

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

  const suggestedUpsellDoc = useMemo(
    () => getCartUpsellDoc(documents, library, cart),
    [cart, documents, library]
  );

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
        aria-hidden="true"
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
            <h2 className="font-serif-academic text-lg font-bold text-[#0F172A] dark:text-white">
              {step === 'cart'
                ? `Giỏ Tài liệu Học thuật (${totals.itemCount})`
                : step === 'vietqr'
                ? 'Thanh toán Siêu tốc VietQR 1 Chạm'
                : 'Mở khóa Ấn phẩm Thành công'}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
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
            <CheckoutSuccessStep
              transferCode={lastReceipt.transferCode}
              totalPaid={lastReceipt.totalPaid}
              count={lastReceipt.count}
              onGoToLibrary={() => {
                onClose();
                onNavigateToLibrary();
              }}
            />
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
            <CartItemsStep
              cart={cart}
              documents={documents}
              totals={totals}
              promoCode={promoCode}
              suggestedUpsellDoc={suggestedUpsellDoc}
              onChangePromoCode={onChangePromoCode}
              onUpdateItemTier={onUpdateItemTier}
              onRemoveItem={onRemoveItem}
              onAddQuickUpsellDoc={onAddQuickUpsellDoc}
            />
          ) : (
            <VietQRCheckoutStep
              qrDetails={qrDetails}
              minutes={minutes}
              seconds={seconds}
              copiedField={copiedField}
              onCopy={handleCopy}
            />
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
                  <span className="font-mono-tabular">
                    -{formatVND(totals.upsellDiscountAmount)}
                  </span>
                </div>
              )}

              {totals.appliedPromo && (
                <div className="flex justify-between text-indigo-600 dark:text-indigo-400 font-medium">
                  <span>
                    Mã {totals.appliedPromo.code} (-{totals.appliedPromo.percent}%):
                  </span>
                  <span className="font-mono-tabular">
                    -{formatVND(totals.promoDiscountAmount)}
                  </span>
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
              isAuthenticated ? (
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
                  disabled={isAuthLoading}
                  onClick={onSignIn}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#4F46E5] hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>
                    {isAuthLoading
                      ? 'Đang kết nối Google...'
                      : 'Đăng nhập Google để thanh toán & lưu sách'}
                  </span>
                </button>
              )
            ) : !isAuthenticated ? (
              <button
                type="button"
                disabled={isAuthLoading}
                onClick={onSignIn}
                className="w-full py-3.5 px-5 rounded-xl bg-[#4F46E5] hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Đăng nhập Google để hoàn tất mở khóa</span>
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
