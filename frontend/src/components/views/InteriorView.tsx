import React from 'react';
import Link from 'next/link';
import { MapPin, Maximize2, Layers, ArrowRight } from 'lucide-react';

interface InteriorProject {
  id: string;
  title: string;
  location: string;
  area: string;
  style: string;
  image: string;
  modelsUsed: number;
  designer: string;
}

export function InteriorView({ projects }: { projects: InteriorProject[] }) {
  return (
    <div className="pt-[104px] lg:pt-[120px] max-w-[1520px] mx-auto px-4 lg:px-8 pb-16">
      <div className="mb-10 text-center max-w-2xl mx-auto">
        <span className="text-xs font-display tracking-[0.22em] uppercase text-[#F5B301]">
          IN DESIGN • ARCHITECTURAL INSPIRATION
        </span>
        <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-[0.12em] text-white uppercase mt-2">
          INTERIOR DESIGN SHOWCASE
        </h1>
        <p className="text-xs sm:text-sm text-white/60 mt-2.5">
          Không gian thiết kế thực tế được dựng hình 100% từ kho tài nguyên 3DSVAULT. Bấm vào từng dự án để khám phá bộ model sử dụng.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {projects.map((p) => (
          <article
            key={p.id}
            className="group bg-[#16171A] border border-white/10 hover:border-[#F5B301]/50 rounded-xl overflow-hidden transition-all"
          >
            <div className="relative aspect-16/10 overflow-hidden">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#16171A] via-transparent to-transparent" />
              <span className="absolute top-4 left-4 px-3 py-1 rounded bg-black/70 text-[#F5B301] text-[11px] font-bold tracking-wider uppercase">
                {p.style}
              </span>
            </div>

            <div className="p-6">
              <div className="text-[11px] text-[#7FD1C2] font-semibold uppercase tracking-wider">
                Thiết kế bởi {p.designer}
              </div>
              <h2 className="font-display font-bold text-xl text-white mt-1 group-hover:text-[#F5B301] transition-colors">
                {p.title}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/65">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F5B301]" />
                  {p.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-[#7FD1C2]" />
                  {p.area}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-white/50" />
                  {p.modelsUsed} Models trong kho
                </span>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex justify-end">
                <Link
                  href="/3dmodels"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5B301] hover:underline"
                >
                  <span>Xem các 3D Models trong dự án</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
