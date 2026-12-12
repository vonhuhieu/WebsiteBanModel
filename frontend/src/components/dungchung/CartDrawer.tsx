'use client';

import React from 'react';
import Link from 'next/link';
import { X, Trash2, ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/controllers/AppStoreContext';
import { CartAndCheckoutService } from '@/services/CartAndCheckoutService';
import { Model3DMapper } from '@/mappers/Model3DMapper';

export function CartDrawer() {
  const {
    cart,
    user,
    isCartOpen,
    setCartOpen,
    removeFromCart,
    setCheckoutOpen,
  } = useAppStore();

  if (!isCartOpen) return null;

  const summary = CartAndCheckoutService.calculateSummary(cart, user?.points ?? 0, false);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-xs"
        onClick={() => setCartOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-[#16171A] border-l border-white/10 h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#F5B301]" />
            <h2 className="font-display font-bold text-lg tracking-wider text-white uppercase">
              Giỏ hàng ({cart.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            className="text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Loyalty Points Notice (matching 3dsblack POINT program) */}
        <div className="px-6 py-3 bg-[#F5B301]/10 border-b border-[#F5B301]/20 flex items-center gap-2.5 text-xs text-[#F5B301]">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>
            {summary.qualifiesForPoints
              ? `Đơn hàng đủ điều kiện tặng +${summary.pointsEarned} POINT (1 POINT = 1,000 đ)!`
              : 'Mua từ 2 model trở lên để nhận ngay hoàn 10% điểm thưởng POINT!'}
          </span>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-12 h-12 text-white/20 mb-4" />
              <p className="text-white/70 text-sm mb-2">Giỏ hàng của bạn đang trống</p>
              <p className="text-white/40 text-xs mb-6 max-w-xs">
                Khám phá hơn 800,000+ 3D Models nội thất & kiến trúc chất lượng cao.
              </p>
              <Link
                href="/3dmodels"
                onClick={() => setCartOpen(false)}
                className="px-5 py-2.5 rounded bg-[#F5B301] text-[#16171A] text-xs font-bold uppercase tracking-wider hover:bg-[#ffca2c]"
              >
                Khám phá 3D Models
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3 rounded-lg bg-[#262626] border border-white/5"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-18 h-18 rounded object-cover bg-[#EAEAEA] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    href={item.slug}
                    onClick={() => setCartOpen(false)}
                    className="text-sm font-medium text-white hover:text-[#F5B301] line-clamp-1"
                  >
                    {item.title}
                  </Link>
                  <p className="text-[11px] text-white/50 mt-0.5 line-clamp-1">
                    {item.subtitle}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-bold text-[#F5B301]">
                      {Model3DMapper.formatVnd(item.priceVnd)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-white/40 hover:text-[#C82333] p-1 cursor-pointer"
                      title="Xóa"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-[#141414] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/60">Tạm tính</span>
              <span className="text-xl font-bold text-[#F5B301]">
                {Model3DMapper.formatVnd(summary.subtotalVnd)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
              className="w-full py-3.5 rounded bg-[#F5B301] hover:bg-[#ffca2c] text-[#16171A] font-bold text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Thanh toán VietQR tự động</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
