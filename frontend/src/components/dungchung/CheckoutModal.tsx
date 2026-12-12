'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, QrCode, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { useAppStore } from '@/controllers/AppStoreContext';
import { CartAndCheckoutService } from '@/services/CartAndCheckoutService';
import { Model3DMapper } from '@/mappers/Model3DMapper';

export function CheckoutModal() {
  const router = useRouter();
  const {
    cart,
    user,
    isCheckoutOpen,
    setCheckoutOpen,
    completeCheckout,
  } = useAppStore();

  const [usePoints, setUsePoints] = useState(false);
  const [processing, setProcessing] = useState(false);

  if (!isCheckoutOpen) return null;

  const availablePoints = user?.points ?? 25;
  const summary = CartAndCheckoutService.calculateSummary(cart, availablePoints, usePoints);
  const transferRef = `3DV${String(Date.now()).slice(-6)}`;

  const handleConfirmPayment = () => {
    setProcessing(true);
    setTimeout(() => {
      completeCheckout(usePoints);
      setProcessing(false);
      setCheckoutOpen(false);
      router.push('/account');
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => setCheckoutOpen(false)}
      />

      <div className="relative w-full max-w-2xl bg-[#16171A] border border-white/10 rounded-xl shadow-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/10 bg-[#141414] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-[#F5B301]" />
            <h2 className="font-display font-bold text-base tracking-wider text-white uppercase">
              Thanh toán tự động VietQR 24/7
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(false)}
            className="text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: VietQR Code Card */}
          <div className="bg-white rounded-xl p-5 text-[#16171A] flex flex-col items-center text-center">
            <div className="text-xs font-extrabold tracking-widest uppercase text-[#C82333] mb-1">
              VIETQR • NAPAS 247
            </div>
            <div className="text-[11px] text-neutral-500 mb-3">
              Quét mã bằng ứng dụng ngân hàng để mở khóa tải ngay
            </div>

            {/* Clean stylized QR graphic for demo */}
            <div className="w-44 h-44 rounded-lg border-4 border-[#16171A] p-2.5 bg-white grid grid-cols-7 grid-rows-7 gap-1 mb-3">
              {Array.from({ length: 49 }).map((_, idx) => {
                const isCorner =
                  (idx < 3 || (idx >= 7 && idx < 10) || (idx >= 14 && idx < 17)) ||
                  (idx >= 4 && idx <= 6) ||
                  (idx >= 42 && idx <= 44);
                const filled = isCorner || (idx * 17 + 5) % 3 !== 0;
                return (
                  <div
                    key={idx}
                    className={`rounded-[1px] ${filled ? 'bg-[#16171A]' : 'bg-transparent'}`}
                  />
                );
              })}
            </div>

            <div className="w-full text-left bg-neutral-100 rounded-lg p-3 text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-neutral-500">Ngân hàng:</span>
                <span className="font-bold">MB Bank (Quân Đội)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Số TK:</span>
                <span className="font-bold">0358299361</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Nội dung CK:</span>
                <span className="font-bold text-[#C82333]">{transferRef}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-neutral-200">
                <span className="text-neutral-500">Số tiền:</span>
                <span className="font-extrabold text-sm text-[#16171A]">
                  {Model3DMapper.formatVnd(summary.totalVnd)}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Summary & Point Redemption */}
          <div className="flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60">
                Chi tiết đơn hàng ({cart.length} sản phẩm)
              </h3>

              <div className="max-h-36 overflow-y-auto space-y-2 pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between text-xs gap-2">
                    <span className="text-white/80 truncate">{item.title}</span>
                    <span className="text-[#F5B301] font-semibold shrink-0">
                      {Model3DMapper.formatVnd(item.priceVnd)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Redeem Points Toggle */}
              <label className="flex items-center justify-between p-3 rounded-lg bg-[#262626] border border-white/10 cursor-pointer">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F5B301]" />
                  <div>
                    <div className="text-xs font-semibold text-white">
                      Dùng điểm thưởng ({availablePoints} POINT)
                    </div>
                    <div className="text-[11px] text-white/50">
                      Giảm tối đa 50% đơn hàng
                    </div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={usePoints}
                  onChange={(e) => setUsePoints(e.target.checked)}
                  className="accent-[#F5B301] w-4 h-4"
                />
              </label>

              <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs">
                <div className="flex justify-between text-white/60">
                  <span>Tạm tính</span>
                  <span>{Model3DMapper.formatVnd(summary.subtotalVnd)}</span>
                </div>
                {summary.pointsDiscountVnd > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Giảm từ POINT</span>
                    <span>-{Model3DMapper.formatVnd(summary.pointsDiscountVnd)}</span>
                  </div>
                )}
                {summary.pointsEarned > 0 && (
                  <div className="flex justify-between text-[#7FD1C2]">
                    <span>Điểm thưởng nhận sau đơn</span>
                    <span>+{summary.pointsEarned} POINT</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
                  <span>Tổng thanh toán</span>
                  <span className="text-[#F5B301]">
                    {Model3DMapper.formatVnd(summary.totalVnd)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                disabled={processing}
                onClick={handleConfirmPayment}
                className="w-full py-3.5 rounded-lg bg-[#F5B301] hover:bg-[#ffca2c] disabled:opacity-60 text-[#16171A] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {processing
                    ? 'Đang xác nhận giao dịch...'
                    : 'Giả lập đã chuyển khoản & Mở khóa tải'}
                </span>
              </button>
              <p className="text-[11px] text-white/45 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Webhook SePay / Casso tự động duyệt đơn trong 3 giây ở bản thật
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
