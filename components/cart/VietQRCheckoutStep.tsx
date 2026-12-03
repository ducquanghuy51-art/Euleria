'use client';

import React from 'react';
import { Clock, Copy, QrCode } from 'lucide-react';
import { formatVND, VietQRPaymentDetails } from '../../utils/storeLogic';

interface VietQRCheckoutStepProps {
  qrDetails: VietQRPaymentDetails;
  minutes: string;
  seconds: string;
  copiedField: string | null;
  onCopy: (label: string, value: string) => void;
}

export const VietQRCheckoutStep: React.FC<VietQRCheckoutStepProps> = ({
  qrDetails,
  minutes,
  seconds,
  copiedField,
  onCopy,
}) => {
  return (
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
          Mở ứng dụng Ngân hàng bất kỳ hoặc MoMo / ZaloPay để quét mã VietQR (Số tiền & Nội dung đã
          được điền tự động).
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
                onClick={() => onCopy('acc', qrDetails.accountNumber)}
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
                onClick={() => onCopy('memo', qrDetails.transferCode)}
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
  );
};
