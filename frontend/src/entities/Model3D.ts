export type RenderEngine = 'Corona' | 'V-Ray' | 'Blender' | 'Octane';
export type ModelStyle = 'Modern' | 'Classic' | 'Ethnic' | 'Minimalist';
export type ModelForm = 'Square' | 'Circle' | 'Oval' | 'Rectangle' | 'Organic' | 'L-Shape';

export interface Model3D {
  id: string;
  code: string;
  slug: string;
  title: string;
  categoryId: string;
  categoryName: string;
  subcategoryName: string;
  priceVnd: number;
  originalPriceVnd?: number;
  thumbnail: string;
  gallery: string[];
  platform: string;
  renderEngines: RenderEngine[];
  sizeMb: number;
  dateAdded: string;
  style: ModelStyle;
  form: ModelForm;
  materials: string[];
  colors: string[];
  tags: string[];
  dimensionsMm: string;
  units: string;
  polygons: string;
  description: string;
  isNew?: boolean;
  isRealProduct?: boolean;
  isPackItem?: boolean;
  purchasesCount: number;
  viewsCount: number;
  author: string;
}

export interface ModelFilterCriteria {
  searchQuery: string;
  categoryId: string | null;
  subcategoryName: string | null;
  onlyRealProduct: boolean;
  colors: string[];
  styles: ModelStyle[];
  forms: ModelForm[];
  materials: string[];
  renderEngines: RenderEngine[];
  sortBy: 'default' | 'newest' | 'oldest' | 'most_bought' | 'most_viewed' | 'price_asc' | 'price_desc';
}
