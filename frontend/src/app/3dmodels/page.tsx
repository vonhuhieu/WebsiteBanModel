import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { CatalogView } from '@/components/views/CatalogView';
import { Model3DService } from '@/services/Model3DService';

export const metadata: Metadata = {
  title: 'Kho 800,000+ 3D Models — Lọc theo Danh mục, Màu sắc, Vật liệu & Render',
  description:
    'Duyệt kho hơn 800,000+ 3D Models nội thất, đèn, phòng tắm, decor, cây cảnh chuẩn 3dsMax Corona & V-Ray với bộ lọc đa tiêu chí và AI Visual Search.',
};

export default function ModelsCatalogPage() {
  const categories = Model3DService.getCategories();
  const recentlyPurchased = Model3DService.getRecentlyPurchased();

  return (
    <Suspense
      fallback={
        <div className="pt-32 text-center text-sm text-white/60">
          Đang tải kho 800,000+ 3D Models...
        </div>
      }
    >
      <CatalogView categories={categories} recentlyPurchased={recentlyPurchased} />
    </Suspense>
  );
}
