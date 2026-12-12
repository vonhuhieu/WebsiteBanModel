'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Download, Heart, Sparkles, Package, CheckCircle2, LogIn } from 'lucide-react';
import { useAppStore } from '@/controllers/AppStoreContext';
import { Model3DRepository } from '@/repositories/Model3DRepository';
import { Model3DMapper } from '@/mappers/Model3DMapper';
import { ModelCard } from '@/components/dungchung/ModelCard';

export function AccountView() {
  const { user, orders, favorites, setAuthOpen, showToast } = useAppStore();
  const [tab, setTab] = useState<'orders' | 'favorites'>('orders');

  const favModels = favorites
    .map((id) => Model3DRepository.findById(id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  if (!user) {
    return (
      <div className="pt-[130px] pb-20 max-w-lg mx-auto px-4 text-center">
        <div className="bg-[#16171A] border border-white/10 rounded-xl p-8">
          <LogIn className="w-10 h-10 text-[#F5B301] mx-auto mb-4" />
          <h1 className="font-display font-bold text-2xl text-white uppercase">
            Đăng nhập để xem Kho tải xuống
          </h1>
          <p className="text-xs text-white/60 mt-2 mb-6">
            Quản lý lịch sử đơn hàng, tải lại file 3D không giới hạn và theo dõi điểm thưởng POINT.
          </p>
          <button
            type="button"
            onClick={() => setAuthOpen(true)}
            className="px-6 py-3 rounded-lg bg-[#C82333] hover:bg-[#dc2f40] text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            G ĐĂNG NHẬP GOOGLE (DEMO)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[108px] lg:pt-[124px] max-w-[1320px] mx-auto px-4 lg:px-8 pb-16">
      {/* User Summary Card */}
      <div className="bg-[#16171A] border border-white/10 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#F5B301] text-[#16171A] font-display font-bold text-2xl flex items-center justify-center">
            {user.avatar}
          </div>
          <div>
            <div className="inline-flex items-center gap-2">
              <h1 className="font-display font-bold text-xl text-white">{user.name}</h1>
              <span className="px-2 py-0.5 rounded bg-[#F5B301]/20 text-[#F5B301] text-[10px] font-bold">
                {user.tier}
              </span>
            </div>
            <p className="text-xs text-white/55 mt-0.5">{user.email}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="px-5 py-3 rounded-lg bg-[#262626] border border-[#F5B301]/30 text-center">
            <div className="text-[11px] text-white/55 flex items-center justify-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#F5B301]" />
              <span>Điểm thưởng POINT</span>
            </div>
            <div className="text-2xl font-extrabold text-[#F5B301] mt-0.5">
              {user.points} <span className="text-xs font-normal text-white/60">POINT</span>
            </div>
          </div>
          <div className="px-5 py-3 rounded-lg bg-[#262626] border border-white/10 text-center">
            <div className="text-[11px] text-white/55">Đơn đã mua</div>
            <div className="text-2xl font-extrabold text-white mt-0.5">{orders.length}</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-3">
        <button
          type="button"
          onClick={() => setTab('orders')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer ${
            tab === 'orders'
              ? 'bg-[#F5B301] text-[#16171A]'
              : 'text-white/65 hover:text-white'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Kho tải xuống & Đơn hàng ({orders.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('favorites')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer ${
            tab === 'favorites'
              ? 'bg-[#F5B301] text-[#16171A]'
              : 'text-white/65 hover:text-white'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Đã yêu thích ({favModels.length})</span>
        </button>
      </div>

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="bg-[#16171A] border border-white/10 rounded-xl p-10 text-center">
              <p className="text-sm text-white/70 mb-4">
                Bạn chưa có đơn hàng nào. Hãy thêm model vào giỏ và thử thanh toán VietQR Demo!
              </p>
              <Link
                href="/3dmodels"
                className="inline-block px-5 py-2.5 rounded bg-[#F5B301] text-[#16171A] text-xs font-bold uppercase tracking-wider"
              >
                Khám phá 3D Models
              </Link>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-[#16171A] border border-white/10 rounded-xl p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-[#F5B301]">
                      #{order.orderCode}
                    </span>
                    <span className="text-white/50">{order.createdAt}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3 h-3" /> Đã thanh toán
                    </span>
                  </div>
                  <div className="font-bold text-white">
                    Tổng: <span className="text-[#F5B301]">{Model3DMapper.formatVnd(order.totalVnd)}</span>
                    {order.pointsEarned > 0 && (
                      <span className="ml-2 text-[#7FD1C2]">(+{order.pointsEarned} POINT)</span>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3 rounded-lg bg-[#262626]"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.thumbnail}
                          alt={item.title}
                          className="w-14 h-14 rounded object-cover bg-[#EAEAEA]"
                        />
                        <div>
                          <div className="text-sm font-medium text-white">{item.title}</div>
                          <div className="text-[11px] text-white/50">{item.subtitle}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(`Đang tải file "${item.title}.rar" từ Cloudflare R2 CDN (Demo)...`)
                        }
                        className="px-4 py-2 rounded bg-[#F5B301] hover:bg-[#ffca2c] text-[#16171A] text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Tải file (.RAR)</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Favorites Tab */}
      {tab === 'favorites' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {favModels.map((m) => (
            <ModelCard key={m.id} model={m} showPrice />
          ))}
        </div>
      )}
    </div>
  );
}
