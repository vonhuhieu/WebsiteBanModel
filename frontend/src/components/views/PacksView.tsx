'use client';

import React from 'react';
import { Package, CheckCircle2, ShoppingBag, HardDrive, Sparkles } from 'lucide-react';
import { CollectionPack } from '@/entities/CollectionPack';
import { Model3DMapper } from '@/mappers/Model3DMapper';
import { useAppStore } from '@/controllers/AppStoreContext';

interface PacksViewProps {
  packs: CollectionPack[];
}

export function PacksView({ packs }: PacksViewProps) {
  const { addToCart, setCheckoutOpen } = useAppStore();

  return (
    <div className="pt-[84px] lg:pt-[96px] pb-16">
      {/* Editorial Hero Banner matching 3dsblack /packs */}
      <section className="relative bg-[#141414] border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="/images/hero-2.jpg"
            alt="Collection Packs"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/85 to-transparent" />
        </div>

        <div className="relative max-w-[1440px] mx-auto px-4 lg:px-8 py-14 lg:py-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5B301]/15 border border-[#F5B301]/40 text-[#F5B301] text-xs font-bold tracking-widest uppercase mb-4">
              <Package className="w-3.5 h-3.5" />
              <span>{packs.length} PACKS ĐỘC QUYỀN</span>
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-5xl tracking-[0.1em] text-white uppercase">
              COLLECTION PACKS
            </h1>
            <p className="text-sm sm:text-base text-white/70 mt-3 leading-relaxed">
              Bộ sưu tập 3D Model tuyển chọn theo thương hiệu & chủ đề kiến trúc — Mua trọn bộ tiết kiệm đến 50% chi phí, kèm Catalog PDF tra cứu nhanh.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs text-[#7FD1C2] bg-[#16171A]/90 border border-[#7FD1C2]/30 rounded-lg px-4 py-3">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Mua Pack bất kỳ tặng ngay 10% điểm thưởng POINT!</span>
          </div>
        </div>
      </section>

      {/* 3-Column Poster-Style Bundle Grid */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {packs.map((pack) => (
            <article
              key={pack.id}
              className="group bg-[#16171A] border border-white/10 hover:border-[#F5B301]/50 rounded-xl overflow-hidden flex flex-col shadow-xl transition-all"
            >
              <div className="relative aspect-[3/4] max-h-[420px] overflow-hidden bg-[#141414]">
                <img
                  src={pack.coverImage}
                  alt={pack.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16171A] via-black/20 to-transparent" />

                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-black/75 text-[#F5B301] text-[11px] font-bold tracking-wider">
                    {pack.year}
                  </span>
                  {pack.isHot && (
                    <span className="px-2.5 py-1 rounded bg-[#C82333] text-white text-[10px] font-bold uppercase tracking-wider">
                      HOT PACK
                    </span>
                  )}
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-[11px] font-semibold tracking-wider text-[#7FD1C2] uppercase mb-1">
                    {pack.brandFocus}
                  </div>
                  <h2 className="font-display font-bold text-xl tracking-wide text-white leading-snug">
                    {pack.title}
                  </h2>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-xs text-white/65 leading-relaxed">{pack.subtitle}</p>

                  <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 text-white/80">
                      <Package className="w-3.5 h-3.5 text-[#F5B301]" />
                      {pack.modelsCount} Models
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 text-white/80">
                      <HardDrive className="w-3.5 h-3.5 text-[#7FD1C2]" />
                      {pack.sizeGb} GB
                    </span>
                    {pack.renderEngines.map((eng) => (
                      <span
                        key={eng}
                        className="px-2 py-1 rounded bg-white/5 text-white/70"
                      >
                        {eng}
                      </span>
                    ))}
                  </div>

                  <ul className="mt-4 space-y-1.5 text-xs text-white/65">
                    {pack.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-baseline justify-between mb-3.5">
                    <span className="text-xl font-extrabold text-[#F5B301]">
                      {Model3DMapper.formatVndUpper(pack.priceVnd)}
                    </span>
                    <span className="text-xs text-white/40 line-through">
                      {Model3DMapper.formatVndUpper(pack.originalPriceVnd)}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => addToCart(Model3DMapper.packToCartItem(pack))}
                      className="py-2.5 px-3 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Thêm giỏ</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(Model3DMapper.packToCartItem(pack));
                        setCheckoutOpen(true);
                      }}
                      className="py-2.5 px-3 rounded-lg bg-[#F5B301] hover:bg-[#ffca2c] text-[#16171A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Mua ngay
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
