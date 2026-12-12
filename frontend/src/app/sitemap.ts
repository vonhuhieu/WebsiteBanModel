import type { MetadataRoute } from 'next';
import { Model3DRepository } from '@/repositories/Model3DRepository';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://3dsvault.vercel.app';
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/3dmodels`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.95 },
    { url: `${baseUrl}/packs`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/scenes`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/interior`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
  ];

  const modelRoutes: MetadataRoute.Sitemap = Model3DRepository.findAll().map((model) => ({
    url: `${baseUrl}/3dmodels/${model.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...modelRoutes];
}
