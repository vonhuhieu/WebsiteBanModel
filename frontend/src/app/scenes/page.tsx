import React from 'react';
import type { Metadata } from 'next';
import { SceneRepository } from '@/repositories/SceneRepository';
import { ScenesView } from '@/components/views/ScenesView';

export const metadata: Metadata = {
  title: '3D Software & Full Scenes — File Scene Nội Thất Sẵn Ánh Sáng Corona/V-Ray',
  description:
    'Kho Full 3D Scenes phòng khách, phòng ngủ, Penthouse đã thiết lập sẵn Camera, HDRI, IES và toàn bộ đồ nội thất.',
};

export default function ScenesPage() {
  const scenes = SceneRepository.findAllScenes();
  return <ScenesView scenes={scenes} />;
}
