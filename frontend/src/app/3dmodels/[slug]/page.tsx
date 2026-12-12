import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Model3DService } from '@/services/Model3DService';
import { Model3DRepository } from '@/repositories/Model3DRepository';
import { Model3DMapper } from '@/mappers/Model3DMapper';
import { ModelDetailView } from '@/components/views/ModelDetailView';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Model3DRepository.findAll().map((model) => ({
    slug: model.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const model = Model3DService.getModelBySlug(slug);
  if (!model) {
    return { title: 'Không tìm thấy Model 3D' };
  }

  return {
    title: `${model.title} (${model.platform}) — ${Model3DMapper.formatVnd(model.priceVnd)}`,
    description: `${model.description} Định dạng: ${model.platform}, Render: ${model.renderEngines.join(', ')}, Kích thước: ${model.dimensionsMm}mm.`,
    keywords: [model.title, model.categoryName, model.subcategoryName, ...model.tags],
    openGraph: {
      title: `${model.title} | 3DSVAULT`,
      description: `${model.categoryName} • ${model.platform} • ${Model3DMapper.formatVnd(model.priceVnd)}`,
      images: [{ url: model.thumbnail, width: 1000, height: 1000, alt: model.title }],
    },
  };
}

export default async function ModelDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const model = Model3DService.getModelBySlug(slug);

  if (!model) {
    notFound();
  }

  const relatedModels = Model3DService.getRelatedModels(model, 8);
  const productJsonLd = Model3DMapper.toProductJsonLd(model);
  const breadcrumbJsonLd = Model3DMapper.toBreadcrumbJsonLd(model);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ModelDetailView model={model} relatedModels={relatedModels} />
    </>
  );
}
