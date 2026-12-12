import { COLLECTION_PACKS_SEED } from '@/data/packsAndScenesSeed';
import { CollectionPack } from '@/entities/CollectionPack';

export const PackRepository = {
  findAll(): CollectionPack[] {
    return COLLECTION_PACKS_SEED;
  },

  findBySlug(slug: string): CollectionPack | undefined {
    return COLLECTION_PACKS_SEED.find((p) => p.slug === slug);
  },
};
