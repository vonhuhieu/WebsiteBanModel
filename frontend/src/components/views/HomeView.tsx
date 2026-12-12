'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, Database, Layers, Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import { Model3D } from '@/entities/Model3D';
import { CollectionPack } from '@/entities/CollectionPack';
import { ModelCard } from '@/components/dungchung/ModelCard';
import { ScrollReveal } from '@/components/dungchung/ScrollReveal';
import { Model3DMapper } from '@/mappers/Model3DMapper';
import { useAppStore } from '@/controllers/AppStoreContext';

interface HomeViewProps {
  topProducts: Model3D[];
  featuredPacks: CollectionPack[];
  totalLibraryCount: number;
}

const HERO_SLIDES = [
  {
    id: '01',
    image: '/images/hero-1.jpg',
    credit: 'DESIGNED BY DENAC • CORONA 10',
    title: 'KHO 800,000+ 3D MODELS KIẾN TRÚC & NỘI THẤT',
    subtitle:
      'Thư viện chuẩn 3dsMax, Corona, V-Ray, Blender với mesh sạch, vật liệu PBR 4K–8K và tải tốc độ cao 24/7.',
  },
  {
    id: '02',
    image: '/images/hero-2.jpg',
    credit: 'PENTHOUSE EDITION 2026 • V-RAY 6',
    title: 'COLLECTION PACKS & FULL SCENES HẠNG SANG',
    subtitle:
      'Tiết kiệm 70% thời gian dựng hình với các bộ sưu tập Minotti, Poliform, Baxter và tìm kiếm AI bằng hình ảnh.',
  },
];

export function HomeView({ topProducts, featuredPacks, totalLibraryCount }: HomeViewProps) {
  const { setAISearchOpen, addToCart } = useAppStore();
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const activeSlide = HERO_SLIDES[slideIdx];

  return (
    <div className="min-h-screen">
      {/* Full-Bleed Architectural Hero Slider */}
      <section className="relative h-[88vh] min-h-[600px] max-h-[960px] w-full overflow-hidden bg-[#141414]">
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              idx === slideIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover scale-[1.01]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#262626] via-black/35 to-black/50" />
          </div>
        ))}

        {/* Hero Overlay Content */}
        <div className="relative z-10 h-full max-w-[1680px] mx-auto px-4 lg:px-8 flex flex-col justify-end pb-16 lg:pb-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 border border-[#F5B301]/40 text-[#F5B301] text-[11px] font-display tracking-[0.2em] uppercase mb-4">
              <span>{activeSlide.credit}</span>
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-[52px] leading-[1.12] tracking-wide text-white uppercase">
              {activeSlide.title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
              {activeSlide.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/3dmodels"
                className="px-7 py-3.5 bg-[#F5B301] hover:bg-[#ffca2c] text-[#16171A] font-display font-bold text-xs sm:text-sm tracking-[0.16em] uppercase rounded transition-colors inline-flex items-center gap-2"
              >
                <span>Khám phá {totalLibraryCount.toLocaleString('vi-VN')} Models</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setAISearchOpen(true)}
                className="px-6 py-3.5 bg-black/45 hover:bg-[#7FD1C2]/15 border border-[#7FD1C2]/70 text-[#7FD1C2] font-display font-semibold text-xs sm:text-sm tracking-[0.14em] uppercase rounded backdrop-blur-xs transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI Visual Search</span>
              </button>
            </div>
          </div>

          {/* Slide Indicators (01 / 02 matching 3dsblack) */}
          <div className="mt-10 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`font-display text-sm tracking-widest pb-1 border-b-2 transition-all cursor-pointer ${
                    idx === slideIdx
                      ? 'text-[#F5B301] border-[#F5B301] font-bold'
                      : 'text-white/45 border-transparent hover:text-white'
                  }`}
                >
                  {s.id}
                </button>
              ))}
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Slide trước"
                className="w-9 h-9 rounded-full border border-white/25 hover:border-[#F5B301] text-white hover:text-[#F5B301] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Slide tiếp theo"
                className="w-9 h-9 rounded-full border border-white/25 hover:border-[#F5B301] text-white hover:text-[#F5B301] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 800K+ Value Metrics Strip */}
      <section className="max-w-[1680px] mx-auto px-4 lg:px-8 -mt-6 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 bg-[#16171A] border border-white/10 rounded-xl p-5 shadow-2xl">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#F5B301]/15 text-[#F5B301] flex items-center justify-center shrink-0">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-lg sm:text-xl text-white">
                813,030+
              </div>
              <div className="text-[11px] text-white/55">3D Models cập nhật mỗi ngày</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#7FD1C2]/15 text-[#7FD1C2] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-lg sm:text-xl text-white">
                AI Search
              </div>
              <div className="text-[11px] text-white/55">Tìm model bằng hình ảnh &lt; 0.5s</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#0EA5E9]/15 text-[#0EA5E9] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-lg sm:text-xl text-white">
                Corona & V-Ray
              </div>
              <div className="text-[11px] text-white/55">Full 3dsMax, OBJ, FBX, Blender</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-bold text-lg sm:text-xl text-white">
                VietQR 3s
              </div>
              <div className="text-[11px] text-white/55">Mở khóa link tải & tích POINT</div>
            </div>
          </div>
        </div>
      </section>

      {/* TOP PRODUCTS (4-Column Grid matching 3dsblack homepage) */}
      <section className="max-w-[1680px] mx-auto px-4 lg:px-8 pt-16 pb-10">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-3xl sm:text-[40px] tracking-[0.14em] text-white uppercase">
            TOP PRODUCTS
          </h2>
          <p className="text-xs sm:text-sm text-white/55 mt-2">
            Những mẫu 3D nội thất & kiến trúc được kiến trúc sư tải nhiều nhất tuần này
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {topProducts.map((model, idx) => (
            <ScrollReveal key={model.id} delayMs={(idx % 4) * 85}>
              <ModelCard model={model} showPrice={false} />
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/3dmodels"
            className="inline-flex items-center gap-2.5 px-10 py-3.5 border border-white/40 hover:border-[#F5B301] hover:bg-[#F5B301] text-white hover:text-[#16171A] font-display font-bold text-xs tracking-[0.22em] uppercase transition-all"
          >
            <span>SHOP NOW</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Featured Collection Packs Showcase */}
      <section className="max-w-[1680px] mx-auto px-4 lg:px-8 py-14 border-t border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-display tracking-[0.2em] uppercase text-[#F5B301]">
              TIẾT KIỆM ĐẾN 50%
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-[0.12em] text-white uppercase mt-1">
              COLLECTION PACKS NỔI BẬT
            </h2>
          </div>
          <Link
            href="/packs"
            className="text-xs font-display font-semibold tracking-[0.15em] uppercase text-[#F5B301] hover:underline inline-flex items-center gap-1.5"
          >
            <span>Xem tất cả 11 Packs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPacks.slice(0, 3).map((pack, idx) => (
            <ScrollReveal key={pack.id} delayMs={idx * 110}>
              <div className="group h-full bg-[#16171A] border border-white/10 hover:border-[#F5B301]/50 rounded-xl overflow-hidden flex flex-col transition-all">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={pack.coverImage}
                  alt={pack.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16171A] via-transparent to-transparent" />
                {pack.isHot && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#C82333] text-white text-[10px] font-bold uppercase tracking-wider">
                    BEST SELLER
                  </span>
                )}
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/70 text-white text-[11px] font-medium">
                  {pack.modelsCount} Models • {pack.sizeGb} GB
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] text-[#7FD1C2] font-medium mb-1">
                    {pack.brandFocus}
                  </div>
                  <h3 className="font-display font-bold text-lg tracking-wide text-white group-hover:text-[#F5B301] transition-colors">
                    {pack.title}
                  </h3>
                  <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
                    {pack.subtitle}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-lg font-bold text-[#F5B301]">
                      {Model3DMapper.formatVndUpper(pack.priceVnd)}
                    </div>
                    <div className="text-[11px] text-white/40 line-through">
                      {Model3DMapper.formatVndUpper(pack.originalPriceVnd)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => addToCart(Model3DMapper.packToCartItem(pack))}
                    className="px-4 py-2 rounded bg-white/10 hover:bg-[#F5B301] text-white hover:text-[#16171A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Thêm gói
                  </button>
                </div>
              </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
