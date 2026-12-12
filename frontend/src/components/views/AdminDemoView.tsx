'use client';

import React, { useState } from 'react';
import {
  Database,
  HardDrive,
  Search,
  TrendingUp,
  UploadCloud,
  CheckCircle2,
  Globe,
  Cpu,
  RefreshCw,
  Snowflake,
} from 'lucide-react';
import { AdminStatsService } from '@/services/AdminStatsService';
import { Model3DMapper } from '@/mappers/Model3DMapper';
import { useAppStore } from '@/controllers/AppStoreContext';

export function AdminDemoView() {
  const { showToast, festiveMode, toggleFestiveMode } = useAppStore();
  const metrics = AdminStatsService.getOverviewMetrics();
  const storageNodes = AdminStatsService.getStorageNodes();
  const [jobs, setJobs] = useState(AdminStatsService.getRecentBulkJobs());
  const [syncing, setSyncing] = useState(false);

  const handleSimulateBulkImport = () => {
    setSyncing(true);
    setTimeout(() => {
      const added = Math.floor(1200 + Math.random() * 2500);
      setJobs((prev) => [
        {
          id: `JOB-${Math.floor(8850 + Math.random() * 900)}`,
          source: 'Cloud_Source_800K/Auto_Sync_Batch_New.csv',
          addedCount: added,
          status: 'HOÀN TẤT',
          duration: '48 giây',
          time: 'Vừa xong',
        },
        ...prev,
      ]);
      setSyncing(false);
      showToast(`Đã đồng bộ & tự động tạo Watermark + Index SEO cho +${added.toLocaleString('vi-VN')} models!`);
    }, 1100);
  };

  return (
    <div className="pt-[104px] lg:pt-[120px] max-w-[1440px] mx-auto px-4 lg:px-8 pb-16">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 bg-[#16171A] border border-[#F5B301]/30 rounded-xl p-6">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#F5B301]/15 text-[#F5B301] text-[11px] font-bold uppercase tracking-wider mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>CỔNG QUẢN TRỊ KHO 800,000+ MODELS (DEMO CHÀO HÀNG)</span>
          </span>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-white uppercase">
            HỆ THỐNG VẬN HÀNH & ĐỒNG BỘ HÀNG LOẠT
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            Thiết kế chuyên biệt để nhập kho 800,000+ models tự động (Bulk Import CSV/NAS/Drive → Tự đóng Watermark → Index Meilisearch & Google Sitemap).
          </p>
        </div>

        <button
          type="button"
          disabled={syncing}
          onClick={handleSimulateBulkImport}
          className="px-5 py-3 rounded-lg bg-[#F5B301] hover:bg-[#ffca2c] disabled:opacity-60 text-[#16171A] font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 shrink-0 transition-colors cursor-pointer"
        >
          {syncing ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <UploadCloud className="w-4 h-4" />
          )}
          <span>{syncing ? 'Đang chạy Pipeline Import...' : 'Chạy thử Bulk Import (+2,000 Models)'}</span>
        </button>
      </div>

      {/* Seasonal Theme Control Bar (Noel / Default) */}
      <div className="mb-8 bg-[#16171A] border border-white/10 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#7FD1C2]/15 text-[#7FD1C2] flex items-center justify-center shrink-0">
            <Snowflake className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">
              Chủ đề Lễ hội theo mùa (Seasonal Theme — Giáng Sinh / Tết)
            </div>
            <div className="text-xs text-white/55">
              Bật/tắt hiệu ứng Tuyết rơi + Ông già Noel cưỡi tuần lộc kéo banner slogan trên toàn bộ website chỉ với 1 chạm.
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={toggleFestiveMode}
          className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider shrink-0 transition-colors cursor-pointer ${
            festiveMode
              ? 'bg-[#7FD1C2] text-[#16171A] hover:bg-[#9be0d4]'
              : 'bg-white/10 text-white/75 hover:bg-white/15'
          }`}
        >
          {festiveMode ? 'Đang BẬT: Hiệu ứng Noel ❄' : 'Đang TẮT (Mặc định)'}
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard
          icon={<Database className="w-5 h-5 text-[#F5B301]" />}
          label="Tổng kho 3D Models"
          value={metrics.totalModels.toLocaleString('vi-VN')}
          sub="14 danh mục • 115 danh mục con"
        />
        <KpiCard
          icon={<Search className="w-5 h-5 text-[#7FD1C2]" />}
          label="Tốc độ tìm kiếm (Meilisearch)"
          value={`${metrics.avgSearchLatencyMs} ms`}
          sub="Full-text + Filter đa tiêu chí"
        />
        <KpiCard
          icon={<Globe className="w-5 h-5 text-[#0EA5E9]" />}
          label="Trang đã Index SEO (Next.js SSR)"
          value={metrics.seoIndexedPages.toLocaleString('vi-VN')}
          sub="Auto Sitemap Index (50K URL/file)"
        />
        <KpiCard
          icon={<TrendingUp className="w-5 h-5 text-emerald-400" />}
          label="Doanh thu tháng (VietQR tự động)"
          value={Model3DMapper.formatVnd(metrics.monthlyRevenueVnd)}
          sub={`${metrics.activeArchitects.toLocaleString('vi-VN')} kiến trúc sư hoạt động`}
        />
      </div>

      {/* Storage Nodes + Bulk Import History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#16171A] border border-white/10 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-[#F5B301]" />
            <h2 className="font-display font-bold text-base tracking-wider text-white uppercase">
              Hạ tầng lưu trữ CDN ({metrics.totalStorageTb} TB)
            </h2>
          </div>

          {storageNodes.map((node) => {
            const pct = Math.round((node.usedTb / node.totalTb) * 100);
            return (
              <div key={node.id} className="p-4 rounded-lg bg-[#262626] border border-white/5 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">{node.name}</div>
                    <div className="text-[11px] text-white/50">{node.provider}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                    {node.status}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-black/50 overflow-hidden">
                  <div
                    style={{ width: `${pct}%` }}
                    className="h-full bg-gradient-to-r from-[#F5B301] to-[#7FD1C2]"
                  />
                </div>
                <div className="flex justify-between text-[11px] text-white/60">
                  <span>{node.usedTb} TB / {node.totalTb} TB ({pct}%)</span>
                  <span>{node.modelsIndexed.toLocaleString('vi-VN')} models</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-7 bg-[#16171A] border border-white/10 rounded-xl p-6">
          <h2 className="font-display font-bold text-base tracking-wider text-white uppercase mb-4">
            Lịch sử đồng bộ hàng loạt (Bulk Import Pipeline)
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-white/50 uppercase">
                  <th className="pb-3 pr-3">Mã Job</th>
                  <th className="pb-3 pr-3">Nguồn dữ liệu</th>
                  <th className="pb-3 pr-3">Số lượng</th>
                  <th className="pb-3 pr-3">Thời gian</th>
                  <th className="pb-3">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {jobs.map((job) => (
                  <tr key={job.id} className="hover:bg-white/5">
                    <td className="py-3 pr-3 font-mono text-[#7FD1C2] font-semibold">{job.id}</td>
                    <td className="py-3 pr-3 text-white/85 max-w-[240px] truncate">{job.source}</td>
                    <td className="py-3 pr-3 font-bold text-[#F5B301]">
                      +{job.addedCount.toLocaleString('vi-VN')}
                    </td>
                    <td className="py-3 pr-3 text-white/55">
                      <div>{job.time}</div>
                      <div className="text-[10px] text-white/40">{job.duration}</div>
                    </td>
                    <td className="py-3">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3" /> {job.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="bg-[#16171A] border border-white/10 rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-white/55">{label}</span>
        {icon}
      </div>
      <div className="font-display font-bold text-2xl text-white">{value}</div>
      <div className="text-[11px] text-white/45 mt-1">{sub}</div>
    </div>
  );
}
