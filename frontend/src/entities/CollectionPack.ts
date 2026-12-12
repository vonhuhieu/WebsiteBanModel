export interface CollectionPack {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  coverImage: string;
  priceVnd: number;
  originalPriceVnd: number;
  modelsCount: number;
  sizeGb: number;
  year: number;
  brandFocus: string;
  renderEngines: string[];
  highlights: string[];
  isHot?: boolean;
}
