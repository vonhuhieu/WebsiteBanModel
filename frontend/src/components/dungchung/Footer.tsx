import React from 'react';
import Link from 'next/link';
import { Database, ShieldCheck, Zap, Search } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#16171A] border-t border-white/10 mt-16">
      <div className="max-w-[1680px] mx-auto px-4 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-8 rounded border border-[#F5B301]/70 bg-[#262626] flex items-center justify-center font-display font-bold text-base text-[#F5B301]">
              3D
            </span>
            <span className="font-display font-bold text-lg tracking-[0.2em] text-white">
              3DSVAULT
            </span>
          </div>
          <p className="text-xs text-white/55 leading-relaxed mb-4">
            Thư viện thương mại hơn <strong className="text-[#F5B301]">800,000+ 3D Models</strong> nội thất, kiến trúc, ánh sáng & vật liệu cao cấp chuẩn Corona, V-Ray, 3dsMax, Blender.
          </p>
          <div className="flex items-center gap-2 text-[11px] text-[#7FD1C2]">
            <ShieldCheck className="w-4 h-4" />
            <span>Next.js SSR • Chuẩn SEO Google Rich Results</span>
          </div>
        </div>

        <div>
          <h3 className="font-display font-bold text-xs tracking-[0.18em] uppercase text-white mb-4">
            Danh mục nổi bật
          </h3>
          <ul className="space-y-2 text-xs text-white/60">
            <li><Link href="/3dmodels?category=furniture" className="hover:text-[#F5B301]">Furniture (284,520)</Link></li>
            <li><Link href="/3dmodels?category=lighting" className="hover:text-[#F5B301]">Lighting (124,680)</Link></li>
            <li><Link href="/3dmodels?category=decoration" className="hover:text-[#F5B301]">Decoration (118,940)</Link></li>
            <li><Link href="/3dmodels?category=bathroom" className="hover:text-[#F5B301]">Bathroom (54,320)</Link></li>
            <li><Link href="/3dmodels?category=plants" className="hover:text-[#F5B301]">Plants (48,750)</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-xs tracking-[0.18em] uppercase text-white mb-4">
            Khám phá & Dịch vụ
          </h3>
          <ul className="space-y-2 text-xs text-white/60">
            <li><Link href="/packs" className="hover:text-[#F5B301]">Collection Packs (-33%)</Link></li>
            <li><Link href="/scenes" className="hover:text-[#F5B301]">3D Software & Full Scenes</Link></li>
            <li><Link href="/interior" className="hover:text-[#F5B301]">Interior Design Gallery</Link></li>
            <li><Link href="/account" className="hover:text-[#F5B301]">Chương trình tích điểm POINT</Link></li>
            <li><Link href="/admin" className="hover:text-[#F5B301]">Cổng quản trị kho 800K+ (Demo)</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display font-bold text-xs tracking-[0.18em] uppercase text-white mb-4">
            Hạ tầng quy mô lớn
          </h3>
          <div className="space-y-2.5 text-xs text-white/60">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-[#F5B301] shrink-0" />
              <span>Cloudflare R2 / S3 tốc độ tải max băng thông</span>
            </div>
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-[#7FD1C2] shrink-0" />
              <span>Tìm kiếm 800K+ models dưới 30ms & AI Visual Search</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#F5B301] shrink-0" />
              <span>Thanh toán VietQR tự động kích hoạt sau 3 giây</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 py-4 px-4 text-center text-[11px] text-white/40">
        © 2026 3DSVAULT Architectural Library Demo. Built with Next.js App Router (SSR & SEO Ready).
      </div>
    </footer>
  );
}
