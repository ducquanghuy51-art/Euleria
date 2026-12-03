'use client';

import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ENABLE_LATEX_SALES } from '../../types/store';
import { formatVND } from '../../utils/storeLogic';

interface CheckoutSuccessStepProps {
  transferCode: string;
  totalPaid: number;
  count: number;
  onGoToLibrary: () => void;
}

export const CheckoutSuccessStep: React.FC<CheckoutSuccessStepProps> = ({
  transferCode,
  totalPaid,
  count,
  onGoToLibrary,
}) => {
  return (
    <div className="py-8 px-4 text-center space-y-5">
      <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
        <Check className="w-8 h-8" />
      </div>

      <div>
        <div className="text-xs font-mono-tabular uppercase font-semibold text-emerald-600 dark:text-emerald-400">
          XÁC NHẬN GIAO DỊCH #{transferCode}
        </div>
        <h3 className="mt-1 font-serif-academic text-2xl font-bold text-[#0F172A] dark:text-white">
          Đã Mở khóa {count} Chuyên khảo vào Thư viện!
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
          <span className="font-bold text-[#0F172A] dark:text-white">{transferCode}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Tổng thanh toán:</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            {formatVND(totalPaid)}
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
          onClick={onGoToLibrary}
          className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Mở "Thư viện của tôi" & Tải File PDF ngay</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
