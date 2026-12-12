import { CategoryRepository } from '@/repositories/CategoryRepository';

export interface StorageNodeMetric {
  id: string;
  name: string;
  provider: string;
  usedTb: number;
  totalTb: number;
  modelsIndexed: number;
  status: 'ONLINE' | 'SYNCING';
}

export const AdminStatsService = {
  getOverviewMetrics() {
    const totalModels = CategoryRepository.getTotalLibraryCount();
    return {
      totalModels,
      indexedInSearch: totalModels,
      avgSearchLatencyMs: 28,
      totalStorageTb: 42.6,
      monthlyRevenueVnd: 184500000,
      activeArchitects: 12480,
      seoIndexedPages: 804210,
      conversionRatePercent: 4.8,
    };
  },

  getStorageNodes(): StorageNodeMetric[] {
    return [
      {
        id: 'node-r2-asia',
        name: 'Cloudflare R2 — Asia Pacific (CDN)',
        provider: 'Cloudflare R2 (0đ Egress)',
        usedTb: 28.4,
        totalTb: 40,
        modelsIndexed: 540200,
        status: 'ONLINE',
      },
      {
        id: 'node-s3-archive',
        name: 'Backblaze B2 / S3 — Pack Archive',
        provider: 'S3 Compatible',
        usedTb: 14.2,
        totalTb: 20,
        modelsIndexed: 272830,
        status: 'ONLINE',
      },
    ];
  },

  getRecentBulkJobs() {
    return [
      {
        id: 'JOB-8841',
        source: 'NAS_3D_2026/Furniture/Minotti_Q4.csv',
        addedCount: 4250,
        status: 'HOÀN TẤT',
        duration: '1 phút 42 giây',
        time: 'Hôm nay, 09:15',
      },
      {
        id: 'JOB-8840',
        source: 'GoogleDrive_Vault/Lighting_Corona10_Batch18',
        addedCount: 8920,
        status: 'HOÀN TẤT',
        duration: '3 phút 10 giây',
        time: 'Hôm qua, 22:40',
      },
      {
        id: 'JOB-8839',
        source: 'Auto_Thumbnail_Watermark_Pipeline_v3',
        addedCount: 15400,
        status: 'HOÀN TẤT',
        duration: '5 phút 28 giây',
        time: '10/12/2026, 18:05',
      },
    ];
  },
};
