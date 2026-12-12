import React from 'react';
import type { Metadata } from 'next';
import { SceneRepository } from '@/repositories/SceneRepository';
import { InteriorView } from '@/components/views/InteriorView';

export const metadata: Metadata = {
  title: 'Interior Design — Công trình thực tế từ kho 3DSVAULT',
  description:
    'Bộ sưu tập các không gian nội thất biệt thự, Penthouse và căn hộ cao cấp ứng dụng kho 800,000+ 3D Models.',
};

export default function InteriorPage() {
  const projects = SceneRepository.findAllInteriorProjects();
  return <InteriorView projects={projects} />;
}
