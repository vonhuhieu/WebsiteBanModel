import { MODELS_SEED, RECENTLY_PURCHASED_IDS } from '@/data/modelsSeed';
import { Model3D } from '@/entities/Model3D';

export const Model3DRepository = {
  findAll(): Model3D[] {
    return MODELS_SEED;
  },

  findBySlug(slug: string): Model3D | undefined {
    return MODELS_SEED.find((m) => m.slug === slug);
  },

  findById(id: string): Model3D | undefined {
    return MODELS_SEED.find((m) => m.id === id);
  },

  findRecentlyPurchased(): Model3D[] {
    return RECENTLY_PURCHASED_IDS.map((id) => MODELS_SEED.find((m) => m.id === id)).filter(
      (item): item is Model3D => Boolean(item)
    );
  },
};
