'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBasket, Heart, Package } from 'lucide-react';
import { Model3D } from '@/entities/Model3D';
import { Model3DMapper } from '@/mappers/Model3DMapper';
import { useAppStore } from '@/controllers/AppStoreContext';

interface ModelCardProps {
  model: Model3D;
  showPrice?: boolean;
}

export function ModelCard({ model, showPrice = false }: ModelCardProps) {
  const { addToCart, favorites, toggleFavorite } = useAppStore();
  const isFav = favorites.includes(model.id);

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#EAEAEA] shadow-md">
        <Link href={`/3dmodels/${model.slug}`} className="block w-full h-full">
          <img
            src={model.thumbnail}
            alt={model.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Top-left badges (NEW, Thực tế, Pack) */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 pointer-events-none">
          {model.isNew && (
            <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-[#16171A]/85 text-[#F5B301] rounded">
              NEW
            </span>
          )}
          {model.isRealProduct && (
            <span className="px-2 py-0.5 text-[10px] font-semibold bg-[#0EA5E9]/90 text-white rounded">
              Thực tế
            </span>
          )}
          {model.isPackItem && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-semibold bg-[#F5B301] text-[#16171A] rounded">
              <Package className="w-2.5 h-2.5" />
              Pack
            </span>
          )}
        </div>

        {/* Bottom-left Corona / V-Ray render engine badges */}
        <div className="absolute bottom-2 left-2 flex items-center gap-1 pointer-events-none">
          {model.renderEngines.includes('Corona') && (
            <span
              title="Corona Render"
              className="w-5 h-5 rounded-full bg-orange-500/90 text-white text-[10px] font-black flex items-center justify-center shadow"
            >
              C
            </span>
          )}
          {model.renderEngines.includes('V-Ray') && (
            <span
              title="V-Ray Render"
              className="w-5 h-5 rounded-full bg-sky-600/90 text-white text-[10px] font-black flex items-center justify-center shadow"
            >
              V
            </span>
          )}
          {model.renderEngines.includes('Blender') && (
            <span
              title="Blender Cycles"
              className="w-5 h-5 rounded-full bg-amber-600/90 text-white text-[10px] font-black flex items-center justify-center shadow"
            >
              B
            </span>
          )}
        </div>

        {/* Bottom-right subtle watermark matching 3dsblack */}
        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/45 text-[9px] font-display tracking-widest text-white/80 pointer-events-none">
          3DSVAULT
        </div>

        {/* Hover circular 44px action buttons */}
        <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3 pointer-events-none">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              addToCart(Model3DMapper.toCartItem(model));
            }}
            title="Thêm vào giỏ hàng"
            className="pointer-events-auto w-11 h-11 rounded-full bg-white text-[#16171A] hover:bg-[#F5B301] flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-200 cursor-pointer"
          >
            <ShoppingBasket className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleFavorite(model.id);
            }}
            title={isFav ? 'Bỏ yêu thích' : 'Lưu yêu thích'}
            className={`pointer-events-auto w-11 h-11 rounded-full flex items-center justify-center shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all duration-200 cursor-pointer ${
              isFav
                ? 'bg-[#C82333] text-white'
                : 'bg-white text-[#16171A] hover:bg-[#C82333] hover:text-white'
            }`}
          >
            <Heart className={`w-5 h-5 ${isFav ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Footer title & optional price */}
      <div className="pt-2.5 px-0.5">
        {showPrice && (
          <div className="text-xs font-bold text-[#F5B301] mb-0.5">
            {Model3DMapper.formatVnd(model.priceVnd)}
          </div>
        )}
        <Link
          href={`/3dmodels/${model.slug}`}
          className="block text-[13px] text-[#E5E7EB] group-hover:text-[#F5B301] truncate transition-colors"
          title={model.title}
        >
          {model.title}
        </Link>
      </div>
    </article>
  );
}
