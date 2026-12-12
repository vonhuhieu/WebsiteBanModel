import { CATEGORIES_SEED, TOTAL_LIBRARY_COUNT } from '@/data/categoriesSeed';
import { Category } from '@/entities/Category';

export const CategoryRepository = {
  findAll(): Category[] {
    return CATEGORIES_SEED;
  },

  findById(id: string): Category | undefined {
    return CATEGORIES_SEED.find((c) => c.id === id);
  },

  getTotalLibraryCount(): number {
    return TOTAL_LIBRARY_COUNT;
  },
};
