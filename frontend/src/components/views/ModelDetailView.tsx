'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ShoppingBasket,
  Heart,
  Zap,
  CheckCircle2,
  ShieldCheck,
  FileArchive,
  Sparkles,
} from 'lucide-react';
import { Model3D } from '@/entities/Model3D';
import { Model3DMapper } from '@/mappers/Model3DMapper';
import { ModelCard } from '@/components/dungchung/ModelCard';
import { useAppStore } from '@/controllers/AppStoreContext';
import { COLOR_SWATCHES } from '@/data/categoriesSeed';

interface ModelDetailViewProps {
  model: Model3D;
  relatedModels: Model3D[];
}

export function ModelDetailView({ model, relatedModels }: ModelDetailViewProps) {
  const {
    user,
    addToCart,
    favorites,
    toggleFavorite,
    setAuthOpen,
    setCheckoutOpen,
  } = useAppStore();

  const [activeImage, setActiveImage] = useState(model.thumbnail);
  const isFav = favorites.includes(model.id);

  const handleBuyNow = () => {
    addToCart(Model3DMapper.toCartItem(model));
    setCheckoutOpen(true);
  };

  return (
    <div className="pt-[84px] lg:pt-[96px] pb-16">
      {/* Dark Breadcrumb Strip (#141414 matching 3dsblack) */}
      <div className="bg-[#141414] border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-3.5 text-xs text-white/55 flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-[#F5B301]">
            Trang chủ
          </Link>
          <span>/</span>
          <Link href="/3dmodels" className="hover:text-[#F5B301]">
            3D Models
          </Link>
          <span>/</span>
          <Link
            href={`/3dmodels?category=${model.categoryId}`}
            className="hover:text-[#F5B301]"
          >
            {model.categoryName}
          </Link>
          <span>/</span>
          <span className="text-white/90 font-medium truncate">{model.title}</span>
        </div>
      </div>

      {/* Main 2-Column Hero */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12">
          {/* Left: High-res 1:1 Studio Preview + Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#EAEAEA] shadow-xl">
              <img
                src={activeImage}
                alt={model.title}
                className="w-full h-full object-cover"
              />
              {/* Render Engine Badges */}
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                {model.renderEngines.map((eng) => (
                  <span
                    key={eng}
                    className="px-2.5 py-1 rounded bg-[#16171A]/85 text-white text-xs font-bold shadow"
                  >
                    {eng}
                  </span>
                ))}
              </div>
              <div className="absolute bottom-4 right-4 px-2.5 py-1 rounded bg-black/50 text-xs font-display tracking-[0.2em] text-white/85">
                3DSVAULT | STUDIO
              </div>
            </div>

            {model.gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {model.gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveImage(img)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                      activeImage === img
                        ? 'border-[#F5B301]'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${model.title} góc ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info, Price, CTAs & Technical Specs Table */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="text-xs font-display font-bold tracking-[0.2em] text-[#7FD1C2] uppercase">
              {model.categoryName} — {model.subcategoryName}
            </div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-white mt-2 leading-snug">
              {model.title}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#F5B301]">
                {Model3DMapper.formatVnd(model.priceVnd)}
              </span>
              {model.originalPriceVnd && (
                <span className="text-sm text-white/40 line-through">
                  {Model3DMapper.formatVnd(model.originalPriceVnd)}
                </span>
              )}
              <span className="ml-auto text-xs text-white/50">
                {model.purchasesCount} lượt mua • {model.viewsCount.toLocaleString('vi-VN')} xem
              </span>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="py-3.5 px-5 rounded-lg bg-[#F5B301] hover:bg-[#ffca2c] text-[#16171A] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  <span>Mua & Tải ngay</span>
                </button>
                <button
                  type="button"
                  onClick={() => addToCart(Model3DMapper.toCartItem(model))}
                  className="py-3.5 px-5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBasket className="w-4 h-4" />
                  <span>Thêm vào giỏ</span>
                </button>
              </div>

              <div className="flex items-center gap-3">
                {!user && (
                  <button
                    type="button"
                    onClick={() => setAuthOpen(true)}
                    className="flex-1 py-2.5 px-4 rounded-lg bg-[#C82333] hover:bg-[#dc2f40] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span className="font-serif font-black">G</span>
                    <span>Đăng nhập Google để tích POINT</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => toggleFavorite(model.id)}
                  className={`py-2.5 px-4 rounded-lg border text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    isFav
                      ? 'bg-[#C82333]/20 border-[#C82333] text-[#C82333]'
                      : 'border-white/15 text-white/75 hover:border-white/40 hover:text-white'
                  } ${user ? 'w-full' : ''}`}
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                  <span>{isFav ? 'Đã lưu yêu thích' : 'Lưu yêu thích'}</span>
                </button>
              </div>
            </div>

            {/* Technical Specifications Card (#2E2E2E matching 3dsblack) */}
            <div className="mt-6 bg-[#2E2E2E] border border-white/10 rounded-xl overflow-hidden text-xs">
              <div className="px-4 py-3 bg-[#16171A] border-b border-white/10 flex items-center justify-between">
                <span className="font-display font-bold tracking-[0.15em] text-white uppercase">
                  THÔNG SỐ KỸ THUẬT
                </span>
                <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Đã kiểm duyệt texture
                </span>
              </div>
              <div className="divide-y divide-white/10">
                <SpecRow label="ID" value={model.code} mono />
                <SpecRow label="Platform" value={model.platform} />
                <SpecRow label="Render" value={model.renderEngines.join(' + ')} />
                <SpecRow label="Size" value={`${model.sizeMb} MB (.rar / .zip)`} />
                <SpecRow label="Dimensions" value={`${model.dimensionsMm} (${model.units})`} />
                <SpecRow label="Polygons" value={model.polygons} />
                <SpecRow label="Date" value={model.dateAdded} />
                <SpecRow label="Style" value={model.style} />
                <SpecRow label="Form" value={model.form} />
                <SpecRow label="Material" value={model.materials.join(', ')} />
                <div className="px-4 py-2.5 flex items-center justify-between gap-4">
                  <span className="text-white/55">Color</span>
                  <div className="flex items-center gap-1.5">
                    {model.colors.map((c) => {
                      const swatch = COLOR_SWATCHES.find((s) => s.name === c);
                      return (
                        <span
                          key={c}
                          title={c}
                          style={{ backgroundColor: swatch?.hex ?? '#888' }}
                          className="w-4 h-4 rounded-full border border-white/25 inline-block"
                        />
                      );
                    })}
                  </div>
                </div>
                <div className="px-4 py-2.5 flex items-center justify-between gap-4">
                  <span className="text-white/55">Tags</span>
                  <div className="flex flex-wrap justify-end gap-1">
                    {model.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/3dmodels?q=${encodeURIComponent(tag)}`}
                        className="px-2 py-0.5 rounded bg-white/10 hover:bg-[#F5B301] hover:text-[#16171A] text-[10px] text-white/80 transition-colors"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Description Box */}
            <div className="mt-4 bg-[#16171A] border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-white mb-2">
                <FileArchive className="w-4 h-4 text-[#F5B301]" />
                <span>Mô tả chi tiết gói tải về</span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">{model.description}</p>
              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Link tải trực tiếp CDN không giới hạn tốc độ
                </span>
                <span className="flex items-center gap-1 text-[#F5B301]">
                  <Sparkles className="w-3.5 h-3.5" /> Tác giả: {model.author}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Models (Models tương tự — showing gold VND price like 3dsblack) */}
      <section className="max-w-[1440px] mx-auto px-4 lg:px-8 mt-16 pt-10 border-t border-white/10">
        <h2 className="font-display font-bold text-xl sm:text-2xl tracking-[0.14em] text-white uppercase mb-6">
          MODELS TƯƠNG TỰ
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {relatedModels.map((item) => (
            <ModelCard key={item.id} model={item} showPrice />
          ))}
        </div>
      </section>
    </div>
  );
}

function SpecRow({
  label,
  value,
  mono = false,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="px-4 py-2.5 flex items-center justify-between gap-4">
      <span className="text-white/55 shrink-0">{label}</span>
      <span
        className={`text-white/95 text-right truncate ${
          mono ? 'font-mono text-[11px] text-[#7FD1C2]' : 'font-medium'
        }`}
      >
        {value}
      </span>
    </div>
  );
}
