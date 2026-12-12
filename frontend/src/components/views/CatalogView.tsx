'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ChevronDown,
  ChevronRight,
  Sparkles,
  SlidersHorizontal,
  X,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import { Category } from '@/entities/Category';
import { Model3D, ModelFilterCriteria, ModelForm, ModelStyle, RenderEngine } from '@/entities/Model3D';
import { COLOR_SWATCHES, MATERIAL_FILTERS } from '@/data/categoriesSeed';
import { DEFAULT_FILTER_CRITERIA, Model3DService } from '@/services/Model3DService';
import { ModelCard } from '@/components/dungchung/ModelCard';
import { useAppStore } from '@/controllers/AppStoreContext';

interface CatalogViewProps {
  categories: Category[];
  recentlyPurchased: Model3D[];
}

const STYLE_OPTIONS: ModelStyle[] = ['Modern', 'Classic', 'Ethnic', 'Minimalist'];
const RENDER_OPTIONS: RenderEngine[] = ['Corona', 'V-Ray', 'Blender'];
const FORM_OPTIONS: ModelForm[] = ['Square', 'Circle', 'Oval', 'Rectangle', 'Organic', 'L-Shape'];

export function CatalogView({ categories, recentlyPurchased }: CatalogViewProps) {
  const searchParams = useSearchParams();
  const { setAISearchOpen } = useAppStore();

  const [criteria, setCriteria] = useState<ModelFilterCriteria>(DEFAULT_FILTER_CRITERIA);
  const [expandedCatId, setExpandedCatId] = useState<string | null>('furniture');
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync URL query params (?q=...&category=...)
  useEffect(() => {
    const q = searchParams.get('q') || '';
    const cat = searchParams.get('category');
    setCriteria((prev) => ({
      ...prev,
      searchQuery: q,
      categoryId: cat || prev.categoryId,
    }));
    if (cat) setExpandedCatId(cat);
  }, [searchParams]);

  const { items, estimatedTotalInLibrary } = useMemo(
    () => Model3DService.filterAndSortModels(criteria),
    [criteria]
  );

  const toggleArrayValue = <T extends string>(arr: T[], val: T): T[] =>
    arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];

  const resetAllFilters = () => {
    setCriteria(DEFAULT_FILTER_CRITERIA);
  };

  const hasActiveFilters =
    Boolean(criteria.searchQuery) ||
    Boolean(criteria.categoryId) ||
    criteria.onlyRealProduct ||
    criteria.colors.length > 0 ||
    criteria.styles.length > 0 ||
    criteria.forms.length > 0 ||
    criteria.materials.length > 0 ||
    criteria.renderEngines.length > 0;

  const sidebarContent = (
    <div className="space-y-6">
      {/* CATEGORIES */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display font-bold text-xs tracking-[0.18em] text-white uppercase">
            CATEGORIES
          </h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-[11px] text-[#F5B301] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear All</span>
            </button>
          )}
        </div>

        <div className="space-y-1 max-h-[380px] overflow-y-auto pr-1">
          {categories.map((cat) => {
            const isExpanded = expandedCatId === cat.id;
            const isActiveCat = criteria.categoryId === cat.id;
            return (
              <div key={cat.id} className="rounded-md overflow-hidden">
                <div
                  className={`flex items-center justify-between px-2.5 py-2 text-xs rounded transition-colors cursor-pointer ${
                    isActiveCat
                      ? 'bg-[#F5B301]/15 text-[#F5B301] font-semibold'
                      : 'text-white/80 hover:bg-white/5 hover:text-white'
                  }`}
                  onClick={() => {
                    setExpandedCatId(isExpanded ? null : cat.id);
                    setCriteria((prev) => ({
                      ...prev,
                      categoryId: prev.categoryId === cat.id && !prev.subcategoryName ? null : cat.id,
                      subcategoryName: null,
                    }));
                  }}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-70" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-50" />
                    )}
                    <span className="truncate tracking-wide">{cat.name}</span>
                  </span>
                  <span className="text-[10px] text-white/45 shrink-0 ml-2">
                    {cat.totalCount.toLocaleString('vi-VN')}
                  </span>
                </div>

                {isExpanded && (
                  <div className="pl-6 pr-2 py-1 space-y-1 border-l border-white/10 ml-3 mt-0.5">
                    {cat.subcategories.map((sub) => {
                      const isActiveSub =
                        isActiveCat && criteria.subcategoryName === sub.name;
                      return (
                        <button
                          key={sub.name}
                          type="button"
                          onClick={() =>
                            setCriteria((prev) => ({
                              ...prev,
                              categoryId: cat.id,
                              subcategoryName: isActiveSub ? null : sub.name,
                            }))
                          }
                          className={`w-full flex items-center justify-between py-1 text-[11px] text-left transition-colors cursor-pointer ${
                            isActiveSub
                              ? 'text-[#F5B301] font-semibold'
                              : 'text-white/60 hover:text-white'
                          }`}
                        >
                          <span className="truncate">{sub.name}</span>
                          <span className="text-[10px] text-white/35 ml-2">
                            {sub.count.toLocaleString('vi-VN')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* COLORS (4x4 Swatches matching 3dsblack) */}
      <div className="pt-4 border-t border-white/10">
        <h3 className="font-display font-bold text-xs tracking-[0.18em] text-white uppercase mb-3">
          COLORS
        </h3>
        <div className="grid grid-cols-8 lg:grid-cols-4 gap-2.5">
          {COLOR_SWATCHES.map((swatch) => {
            const active = criteria.colors.includes(swatch.name);
            return (
              <button
                key={swatch.name}
                type="button"
                title={swatch.name}
                onClick={() =>
                  setCriteria((prev) => ({
                    ...prev,
                    colors: toggleArrayValue(prev.colors, swatch.name),
                  }))
                }
                style={{ backgroundColor: swatch.hex }}
                className={`w-6 h-6 rounded-full mx-auto transition-transform cursor-pointer ${
                  active
                    ? 'ring-2 ring-[#F5B301] ring-offset-2 ring-offset-[#16171A] scale-110'
                    : 'border border-white/20 hover:scale-110'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* STYLE */}
      <div className="pt-4 border-t border-white/10">
        <h3 className="font-display font-bold text-xs tracking-[0.18em] text-white uppercase mb-3">
          STYLE
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {STYLE_OPTIONS.map((style) => {
            const active = criteria.styles.includes(style);
            return (
              <button
                key={style}
                type="button"
                onClick={() =>
                  setCriteria((prev) => ({
                    ...prev,
                    styles: toggleArrayValue(prev.styles, style),
                  }))
                }
                className={`px-2.5 py-1 rounded-full text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F5B301] text-[#16171A] border-[#F5B301] font-bold'
                    : 'bg-transparent text-white/70 border-white/15 hover:border-white/40'
                }`}
              >
                {style}
              </button>
            );
          })}
        </div>
      </div>

      {/* RENDER ENGINE */}
      <div className="pt-4 border-t border-white/10">
        <h3 className="font-display font-bold text-xs tracking-[0.18em] text-white uppercase mb-3">
          RENDER ENGINE
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {RENDER_OPTIONS.map((engine) => {
            const active = criteria.renderEngines.includes(engine);
            return (
              <button
                key={engine}
                type="button"
                onClick={() =>
                  setCriteria((prev) => ({
                    ...prev,
                    renderEngines: toggleArrayValue(prev.renderEngines, engine),
                  }))
                }
                className={`px-2.5 py-1 rounded-full text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#7FD1C2] text-[#16171A] border-[#7FD1C2] font-bold'
                    : 'bg-transparent text-white/70 border-white/15 hover:border-white/40'
                }`}
              >
                {engine}
              </button>
            );
          })}
        </div>
      </div>

      {/* FORM */}
      <div className="pt-4 border-t border-white/10">
        <h3 className="font-display font-bold text-xs tracking-[0.18em] text-white uppercase mb-3">
          FORM
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {FORM_OPTIONS.map((form) => {
            const active = criteria.forms.includes(form);
            return (
              <button
                key={form}
                type="button"
                onClick={() =>
                  setCriteria((prev) => ({
                    ...prev,
                    forms: toggleArrayValue(prev.forms, form),
                  }))
                }
                className={`px-2.5 py-1 rounded text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F5B301]/20 text-[#F5B301] border-[#F5B301]'
                    : 'text-white/65 border-white/15 hover:border-white/35'
                }`}
              >
                {form}
              </button>
            );
          })}
        </div>
      </div>

      {/* MATERIALS */}
      <div className="pt-4 border-t border-white/10">
        <h3 className="font-display font-bold text-xs tracking-[0.18em] text-white uppercase mb-3">
          MATERIALS
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {MATERIAL_FILTERS.map((mat) => {
            const active = criteria.materials.includes(mat);
            return (
              <button
                key={mat}
                type="button"
                onClick={() =>
                  setCriteria((prev) => ({
                    ...prev,
                    materials: toggleArrayValue(prev.materials, mat),
                  }))
                }
                className={`px-2 py-1 rounded text-[11px] border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F5B301] text-[#16171A] border-[#F5B301] font-semibold'
                    : 'text-white/65 border-white/10 bg-white/5 hover:border-white/30'
                }`}
              >
                {mat}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-[104px] lg:pt-[116px] max-w-[1720px] mx-auto px-4 lg:px-6 pb-12">
      <div className="flex gap-6 items-start">
        {/* 1. LEFT STICKY SIDEBAR (Desktop) */}
        <aside className="hidden lg:block w-[250px] xl:w-[265px] shrink-0 sticky top-[112px] bg-[#16171A] border border-white/10 rounded-xl p-4 max-h-[calc(100vh-130px)] overflow-y-auto">
          {sidebarContent}
        </aside>

        {/* 2. CENTER CATALOG AREA */}
        <div className="flex-1 min-w-0">
          {/* Top Filter Bar matching 3dsblack.com */}
          <div className="bg-[#16171A] border border-white/10 rounded-xl p-3.5 mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 text-xs text-white"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Bộ lọc</span>
              </button>

              <button
                type="button"
                onClick={() => setCriteria((prev) => ({ ...prev, onlyRealProduct: false }))}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  !criteria.onlyRealProduct
                    ? 'bg-[#F5B301] text-[#16171A]'
                    : 'bg-white/5 text-white/75 border border-white/15 hover:text-white'
                }`}
              >
                Tất cả
              </button>

              <button
                type="button"
                onClick={() =>
                  setCriteria((prev) => ({
                    ...prev,
                    onlyRealProduct: !prev.onlyRealProduct,
                  }))
                }
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  criteria.onlyRealProduct
                    ? 'bg-[#0EA5E9] text-white border-[#0EA5E9]'
                    : 'bg-white/5 text-white/80 border-white/15 hover:border-white/35'
                }`}
              >
                <span>Sản phẩm thực tế</span>
                <span className="px-1.5 py-0.5 rounded-full bg-black/35 text-[10px] font-bold">
                  9,780
                </span>
              </button>

              <button
                type="button"
                onClick={() => setAISearchOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#7FD1C2]/70 text-[#7FD1C2] hover:bg-[#7FD1C2]/15 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Search</span>
              </button>

              <span className="text-xs text-white/50 ml-1">
                <strong className="text-white">
                  {estimatedTotalInLibrary.toLocaleString('vi-VN')}
                </strong>{' '}
                models
              </span>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <label htmlFor="catalog-sort" className="text-xs text-white/50 hidden sm:inline">
                Sắp xếp:
              </label>
              <select
                id="catalog-sort"
                value={criteria.sortBy}
                onChange={(e) =>
                  setCriteria((prev) => ({
                    ...prev,
                    sortBy: e.target.value as ModelFilterCriteria['sortBy'],
                  }))
                }
                className="bg-[#262626] border border-white/15 rounded-lg px-3 py-1.5 text-xs text-white outline-none focus:border-[#F5B301]"
              >
                <option value="default">Mặc định</option>
                <option value="newest">Mới nhất</option>
                <option value="oldest">Cũ nhất</option>
                <option value="most_bought">Nhiều lượt mua</option>
                <option value="most_viewed">Nhiều lượt xem</option>
                <option value="price_asc">Giá thấp → cao</option>
                <option value="price_desc">Giá cao → thấp</option>
              </select>
            </div>
          </div>

          {/* Search Query Chip */}
          {criteria.searchQuery && (
            <div className="mb-4 flex items-center gap-2 text-xs text-white/70">
              <span>Kết quả tìm kiếm cho:</span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5B301]/15 text-[#F5B301] font-semibold">
                &ldquo;{criteria.searchQuery}&rdquo;
                <button
                  type="button"
                  onClick={() => setCriteria((prev) => ({ ...prev, searchQuery: '' }))}
                  className="hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            </div>
          )}

          {/* 5-Column Product Grid */}
          {items.length === 0 ? (
            <div className="bg-[#16171A] border border-white/10 rounded-xl p-12 text-center">
              <p className="text-white/80 font-medium mb-2">
                Không tìm thấy model phù hợp với bộ lọc hiện tại
              </p>
              <p className="text-xs text-white/45 mb-5">
                Hãy thử xóa bớt tiêu chí lọc hoặc dùng AI Search để quét bằng hình ảnh.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-5 py-2.5 rounded bg-[#F5B301] text-[#16171A] text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Đặt lại tất cả bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
              {items.map((model) => (
                <ModelCard key={model.id} model={model} />
              ))}
            </div>
          )}
        </div>

        {/* 3. RIGHT STICKY SIDEBAR: RECENTLY PURCHASED (matching 3dsblack) */}
        <aside className="hidden 2xl:block w-[195px] shrink-0 sticky top-[112px] bg-[#16171A] border border-white/10 rounded-xl p-3.5">
          <div className="flex items-center gap-1.5 mb-3 pb-2 border-b border-white/10">
            <ShoppingBag className="w-3.5 h-3.5 text-[#F5B301]" />
            <h2 className="font-display font-bold text-[11px] tracking-[0.16em] text-[#F5B301] uppercase">
              RECENTLY PURCHASED
            </h2>
          </div>

          <div className="space-y-3">
            {recentlyPurchased.map((model) => (
              <Link
                key={model.id}
                href={`/3dmodels/${model.slug}`}
                className="group block"
              >
                <div className="aspect-square rounded-md overflow-hidden bg-[#EAEAEA] mb-1.5">
                  <img
                    src={model.thumbnail}
                    alt={model.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-[11px] text-white/75 group-hover:text-[#F5B301] line-clamp-1 transition-colors">
                  {model.title}
                </div>
              </Link>
            ))}
          </div>
        </aside>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="absolute inset-0 bg-black/75"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-[300px] max-w-[85vw] bg-[#16171A] h-full p-5 overflow-y-auto">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <span className="font-display font-bold text-sm tracking-wider text-white uppercase">
                Bộ lọc 3D Models
              </span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="text-white/60 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </div>
  );
}
