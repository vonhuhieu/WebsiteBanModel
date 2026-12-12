import React from 'react';
import type { Metadata } from 'next';
import { AdminDemoView } from '@/components/views/AdminDemoView';

export const metadata: Metadata = {
  title: 'Admin Demo — Quản trị kho 800,000+ 3D Models',
  description: 'Bảng điều khiển vận hành kho 800,000+ models, đồng bộ Bulk Import và hạ tầng Cloudflare R2 / Meilisearch.',
};

export default function AdminPage() {
  return <AdminDemoView />;
}
