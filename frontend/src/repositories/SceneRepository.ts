import { INTERIOR_PROJECTS_SEED, SCENES_SEED } from '@/data/packsAndScenesSeed';
import { Scene3D } from '@/entities/Scene3D';

export const SceneRepository = {
  findAllScenes(): Scene3D[] {
    return SCENES_SEED;
  },

  findAllInteriorProjects() {
    return INTERIOR_PROJECTS_SEED;
  },
};
