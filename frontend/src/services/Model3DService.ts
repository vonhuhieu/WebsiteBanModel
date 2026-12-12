import { Model3D, ModelFilterCriteria } from '@/entities/Model3D';
import { CategoryRepository } from '@/repositories/CategoryRepository';
import { Model3DRepository } from '@/repositories/Model3DRepository';

export const DEFAULT_FILTER_CRITERIA: ModelFilterCriteria = {
  searchQuery: '',
  categoryId: null,
  subcategoryName: null,
  onlyRealProduct: false,
  colors: [],
  styles: [],
  forms: [],
  materials: [],
  renderEngines: [],
  sortBy: 'default',
};

export const Model3DService = {
  getTopProducts(limit = 8): Model3D[] {
    return [...Model3DRepository.findAll()]
      .sort((a, b) => b.purchasesCount - a.purchasesCount)
      .slice(0, limit);
  },

  getModelBySlug(slug: string): Model3D | undefined {
    return Model3DRepository.findBySlug(slug);
  },

  getRelatedModels(model: Model3D, limit = 8): Model3D[] {
    const all = Model3DRepository.findAll().filter((m) => m.id !== model.id);
    const sameCategory = all.filter((m) => m.categoryId === model.categoryId);
    const others = all.filter((m) => m.categoryId !== model.categoryId);
    return [...sameCategory, ...others].slice(0, limit);
  },

  getRecentlyPurchased(): Model3D[] {
    return Model3DRepository.findRecentlyPurchased();
  },

  getCategories() {
    return CategoryRepository.findAll();
  },

  getTotalLibraryCount(): number {
    return CategoryRepository.getTotalLibraryCount();
  },

  /**
   * Lọc đa tiêu chí & sắp xếp theo đúng cơ chế 3dsblack.com
   */
  filterAndSortModels(criteria: ModelFilterCriteria): {
    items: Model3D[];
    estimatedTotalInLibrary: number;
  } {
    const all = Model3DRepository.findAll();
    const query = criteria.searchQuery.trim().toLowerCase();

    const filtered = all.filter((model) => {
      if (query) {
        const haystack = [
          model.title,
          model.categoryName,
          model.subcategoryName,
          model.code,
          model.author,
          ...model.tags,
          ...model.materials,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      if (criteria.categoryId && model.categoryId !== criteria.categoryId) {
        return false;
      }

      if (
        criteria.subcategoryName &&
        model.subcategoryName.toLowerCase() !== criteria.subcategoryName.toLowerCase()
      ) {
        return false;
      }

      if (criteria.onlyRealProduct && !model.isRealProduct) {
        return false;
      }

      if (
        criteria.colors.length > 0 &&
        !criteria.colors.some((c) => model.colors.includes(c))
      ) {
        return false;
      }

      if (criteria.styles.length > 0 && !criteria.styles.includes(model.style)) {
        return false;
      }

      if (criteria.forms.length > 0 && !criteria.forms.includes(model.form)) {
        return false;
      }

      if (
        criteria.materials.length > 0 &&
        !criteria.materials.some((mat) => model.materials.includes(mat))
      ) {
        return false;
      }

      if (
        criteria.renderEngines.length > 0 &&
        !criteria.renderEngines.some((eng) => model.renderEngines.includes(eng))
      ) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      switch (criteria.sortBy) {
        case 'newest':
          return b.id.localeCompare(a.id);
        case 'oldest':
          return a.id.localeCompare(b.id);
        case 'most_bought':
          return b.purchasesCount - a.purchasesCount;
        case 'most_viewed':
          return b.viewsCount - a.viewsCount;
        case 'price_asc':
          return a.priceVnd - b.priceVnd;
        case 'price_desc':
          return b.priceVnd - a.priceVnd;
        default:
          return 0;
      }
    });

    // Tính số lượng hiển thị phản ánh kho 800,000+ models khi chọn danh mục
    let estimatedTotal = CategoryRepository.getTotalLibraryCount();
    if (criteria.categoryId) {
      const cat = CategoryRepository.findById(criteria.categoryId);
      if (cat) {
        estimatedTotal = cat.totalCount;
        if (criteria.subcategoryName) {
          const sub = cat.subcategories.find(
            (s) => s.name.toLowerCase() === criteria.subcategoryName?.toLowerCase()
          );
          if (sub) estimatedTotal = sub.count;
        }
      }
    }

    const hasNarrowFilter =
      Boolean(query) ||
      criteria.onlyRealProduct ||
      criteria.colors.length > 0 ||
      criteria.styles.length > 0 ||
      criteria.forms.length > 0 ||
      criteria.materials.length > 0 ||
      criteria.renderEngines.length > 0;

    if (hasNarrowFilter) {
      estimatedTotal = sorted.length === 0 ? 0 : Math.max(sorted.length, Math.round(estimatedTotal * (sorted.length / all.length) * 0.35));
    }

    return {
      items: sorted,
      estimatedTotalInLibrary: estimatedTotal,
    };
  },

  /**
   * AI Visual Search Demo: Tìm các model có độ tương đồng hình ảnh cao nhất theo preset/từ khóa
   */
  findVisualMatches(presetKey: string): Array<{ model: Model3D; similarity: number }> {
    const all = Model3DRepository.findAll();
    const keywordMap: Record<string, string[]> = {
      armchair: ['armchair', 'leather', 'chair', 'baxter'],
      sofa: ['sofa', 'boucle', 'linen', 'living'],
      lighting: ['chandelier', 'pendant', 'brass', 'lighting'],
      bathtub: ['bathtub', 'travertine', 'bathroom', 'stone'],
      dining: ['table', 'dining', 'marble', 'penthouse'],
      bedroom: ['bed', 'bedroom', 'linen', 'poliform'],
    };

    const keywords = keywordMap[presetKey] || ['modern', 'luxury'];

    return all
      .map((model) => {
        const text = `${model.title} ${model.categoryName} ${model.subcategoryName} ${model.tags.join(' ')}`.toLowerCase();
        const hits = keywords.filter((kw) => text.includes(kw)).length;
        const similarity = hits > 0 ? Math.min(99, 82 + hits * 6) : 64 + (model.purchasesCount % 15);
        return { model, similarity };
      })
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 6);
  },
};
