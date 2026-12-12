export interface Scene3D {
  id: string;
  slug: string;
  title: string;
  category: 'Living Room' | 'Bedroom' | 'Kitchen' | 'Penthouse' | 'Commercial' | 'Villa';
  thumbnail: string;
  priceVnd: number;
  platform: string;
  renderEngine: string;
  sizeGb: number;
  style: string;
  lightingSetup: string;
  downloadsCount: number;
}
