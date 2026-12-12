'use client';

import React, { useState } from 'react';
import { Layers, Sun, HardDrive, ShoppingBag, Download } from 'lucide-react';
import { Scene3D } from '@/entities/Scene3D';
import { Model3DMapper } from '@/mappers/Model3DMapper';
import { useAppStore } from '@/controllers/AppStoreContext';

interface ScenesViewProps {
  scenes: Scene3D[];
}

export function ScenesView({ scenes }: ScenesViewProps) {
  const { addToCart } = useAppStore();
  const [activeCat, setActiveCat] = useState<string>('ALL');

  const categories = ['ALL', 'Living Room', 'Bedroom', 'Penthouse', 'Commercial', 'Villa'];
  const filtered =
    activeCat === 'ALL' ? scenes : scenes.filter((s) => s.category === activeCat);

  return (
    <div className="pt-[104px] lg:pt-[120px] max-w-[1520px] mx-auto px-4 lg:px-8 pb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-display tracking-[0.2em] uppercase text-[#7FD1C2]">
            FULL LIGHTING • CAMERA • ASSETS
          </span>
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[0.12em] text-white uppercase mt-1">
            3D SOFTWARE & FULL SCENES
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-2 max-w-2xl">
            Trọn bộ file Scene nội thất & kiến trúc hoàn chỉnh đã thiết lập sẵn Camera, Ánh sáng Corona/V-Ray và toàn bộ đồ nội thất — Mở lên là Render ngay.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                activeCat === cat
                  ? 'bg-[#F5B301] text-[#16171A]'
                  : 'bg-[#16171A] text-white/70 border border-white/15 hover:text-white'
              }`}
            >
              {cat === 'ALL' ? 'Tất cả' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((scene) => (
          <article
            key={scene.id}
            className="group bg-[#16171A] border border-white/10 hover:border-[#F5B301]/50 rounded-xl overflow-hidden flex flex-col transition-all"
          >
            <div className="relative aspect-video overflow-hidden bg-[#141414]">
              <img
                src={scene.thumbnail}
                alt={scene.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/75 text-[#F5B301] text-[10px] font-bold uppercase tracking-wider">
                {scene.category}
              </span>
              <span className="absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-black/60 text-[10px] text-white/80 flex items-center gap-1">
                <Download className="w-3 h-3" /> {scene.downloadsCount}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h2 className="font-display font-bold text-base text-white group-hover:text-[#F5B301] transition-colors">
                  {scene.title}
                </h2>
                <div className="mt-3 space-y-1.5 text-xs text-white/60">
                  <div className="flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-[#F5B301]" />
                    <span>{scene.platform} • {scene.renderEngine}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sun className="w-3.5 h-3.5 text-[#7FD1C2]" />
                    <span>{scene.lightingSetup}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <HardDrive className="w-3.5 h-3.5 text-white/50" />
                    <span>Dung lượng: {scene.sizeGb} GB ({scene.style})</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-lg font-bold text-[#F5B301]">
                  {Model3DMapper.formatVnd(scene.priceVnd)}
                </span>
                <button
                  type="button"
                  onClick={() => addToCart(Model3DMapper.sceneToCartItem(scene))}
                  className="px-4 py-2 rounded-lg bg-[#F5B301] hover:bg-[#ffca2c] text-[#16171A] text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Thêm vào giỏ</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
