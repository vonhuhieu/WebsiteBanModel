export type CartItemType = 'model' | 'pack' | 'scene';

export interface CartItem {
  id: string;
  type: CartItemType;
  title: string;
  subtitle: string;
  thumbnail: string;
  priceVnd: number;
  slug: string;
}
