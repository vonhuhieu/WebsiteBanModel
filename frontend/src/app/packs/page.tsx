import React from 'react';
import type { Metadata } from 'next';
import { PackRepository } from '@/repositories/PackRepository';
import { PacksView } from '@/components/views/PacksView';

export const metadata: Metadata = {
  title: 'Collection Packs — Bộ sưu tập 3D Model trọn bộ giá ưu đãi',
  description:
    'Mua trọn bộ Collection Packs nội thất Minotti, Poliform, Baxter, Lighting & Wabi-Sabi tiết kiệm đến 50% chi phí.',
};

export default function PacksPage() {
  const packs = PackRepository.findAll();
  return <PacksView packs={packs} />;
}
