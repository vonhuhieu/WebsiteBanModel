import React from 'react';
import { HomeView } from '@/components/views/HomeView';
import { Model3DService } from '@/services/Model3DService';
import { PackRepository } from '@/repositories/PackRepository';

export default function HomePage() {
  const topProducts = Model3DService.getTopProducts(8);
  const featuredPacks = PackRepository.findAll();
  const totalLibraryCount = Model3DService.getTotalLibraryCount();

  return (
    <HomeView
      topProducts={topProducts}
      featuredPacks={featuredPacks}
      totalLibraryCount={totalLibraryCount}
    />
  );
}
