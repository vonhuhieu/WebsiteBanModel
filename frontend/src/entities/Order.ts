import { CartItem } from '@/entities/CartItem';

export interface Order {
  id: string;
  orderCode: string;
  createdAt: string;
  items: CartItem[];
  subtotalVnd: number;
  pointsEarned: number;
  pointsDiscountVnd: number;
  totalVnd: number;
  status: 'PAID' | 'PENDING';
  paymentMethod: 'VIETQR' | 'POINTS';
}
