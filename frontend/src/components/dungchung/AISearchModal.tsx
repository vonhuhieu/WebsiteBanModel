'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, Sparkles, Upload, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { useAppStore } from '@/controllers/AppStoreContext';
import { Model3DService } from '@/services/Model3DService';
import { Model3DMapper } from '@/mappers/Model3DMapper';

const SAMPLE_PRESETS = [
  { key: 'armchair', label: 'Ghế Armchair Da Ý', image: '/images/model-armchair.jpg' },
  { key: 'sofa', label: 'Sofa Cong Bouclé', image: '/images/model-sofa.jpg' },
  { key: 'lighting', label: 'Đèn Thả Đồng Thau', image: '/images/model-pendant.jpg' },
  { key: 'bathtub', label: 'Bồn Tắm Đá Tự Nhiên', image: '/images/model-bathtub.jpg' },
  { key: 'dining', label: 'Bàn Ăn Đá Marble', image: '/images/model-table.jpg' },
  { key: 'bedroom', label: 'Giường Ngủ Master Ý', image: '/images/model-bed.jpg' },
];

export function AISearchModal() {
  const { isAISearchOpen, setAISearchOpen } = useAppStore();
  const [selectedPreset, setSelectedPreset] = useState<string>('armchair');
  const [scanning, setScanning] = useState(false);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);

  if (!isAISearchOpen) return null;

  const matches = Model3DService.findVisualMatches(selectedPreset);

  const handleSelectPreset = (key: string) => {
    setUploadedPreview(null);
    setScanning(true);
    setSelectedPreset(key);
    setTimeout(() => setScanning(false), 450);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedPreview(url);
    setScanning(true);
    setSelectedPreset('sofa');
    setTimeout(() => setScanning(false), 650);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => setAISearchOpen(false)}
      />

      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#16171A] border border-[#7FD1C2]/30 rounded-xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#141414]">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-full bg-[#7FD1C2]/15 border border-[#7FD1C2]/50 flex items-center justify-center text-[#7FD1C2]">
              <Sparkles className="w-4 h-4" />
            </span>
            <div>
              <h2 className="font-display font-bold text-base tracking-wider text-white uppercase">
                AI Visual Search — Tìm 3D Model bằng Hình Ảnh
              </h2>
              <p className="text-xs text-white/50">
                Quét vector hình khối trên kho 813,030 models trong &lt; 0.5 giây
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setAISearchOpen(false)}
            className="text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left: Upload / Sample Picker */}
          <div className="md:col-span-5 space-y-4">
            <label className="block border-2 border-dashed border-[#7FD1C2]/40 hover:border-[#7FD1C2] rounded-xl p-5 text-center cursor-pointer bg-[#262626]/60 transition-colors">
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              {uploadedPreview ? (
                <img
                  src={uploadedPreview}
                  alt="Uploaded reference"
                  className="w-32 h-32 mx-auto rounded-lg object-cover mb-2"
                />
              ) : (
                <Upload className="w-8 h-8 text-[#7FD1C2] mx-auto mb-2" />
              )}
              <div className="text-sm font-medium text-white">
                Tải ảnh nội thất từ máy tính
              </div>
              <div className="text-xs text-white/50 mt-1">
                Hỗ trợ JPG, PNG, WebP (hoặc chọn ảnh mẫu bên dưới)
              </div>
            </label>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-2.5">
                Hoặc thử nhanh với ảnh mẫu:
              </div>
              <div className="grid grid-cols-3 gap-2">
                {SAMPLE_PRESETS.map((preset) => (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => handleSelectPreset(preset.key)}
                    className={`relative rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedPreset === preset.key && !uploadedPreview
                        ? 'border-[#7FD1C2] ring-2 ring-[#7FD1C2]/30'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={preset.image}
                      alt={preset.label}
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Matching Results */}
          <div className="md:col-span-7">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#7FD1C2] flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                {scanning ? 'Đang phân tích đặc trưng 3D...' : 'Kết quả tương đồng nhất'}
              </span>
              <span className="text-[11px] text-white/40">Vector Index: 813,030 models</span>
            </div>

            {scanning ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="aspect-square rounded-lg bg-white/5 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {matches.map(({ model, similarity }) => (
                  <Link
                    key={model.id}
                    href={`/3dmodels/${model.slug}`}
                    onClick={() => setAISearchOpen(false)}
                    className="group rounded-lg bg-[#262626] overflow-hidden border border-white/5 hover:border-[#7FD1C2]/60 transition-all"
                  >
                    <div className="relative aspect-square bg-[#EAEAEA]">
                      <img
                        src={model.thumbnail}
                        alt={model.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#16171A]/90 text-[#7FD1C2] text-[10px] font-bold">
                        {similarity}%
                      </span>
                    </div>
                    <div className="p-2">
                      <div className="text-[11px] text-white truncate group-hover:text-[#F5B301]">
                        {model.title}
                      </div>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[11px] font-bold text-[#F5B301]">
                          {Model3DMapper.formatVnd(model.priceVnd)}
                        </span>
                        <ArrowUpRight className="w-3 h-3 text-white/40 group-hover:text-[#7FD1C2]" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
