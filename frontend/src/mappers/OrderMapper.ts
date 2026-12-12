import { CartItem } from '@/entities/CartItem';
import { Order } from '@/entities/Order';

export const OrderMapper = {
  createOrder(params: {
    items: CartItem[];
    subtotalVnd: number;
    pointsEarned: number;
    pointsDiscountVnd: number;
    totalVnd: number;
  }): Order {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(
      now.getMonth() + 1
    ).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(
      2,
      '0'
    )}:${String(now.getMinutes()).padStart(2, '0')}`;

    return {
      id: `ord-${Date.now()}`,
      orderCode: `3DV${randomNum}`,
      createdAt: formattedDate,
      items: params.items,
      subtotalVnd: params.subtotalVnd,
      pointsEarned: params.pointsEarned,
      pointsDiscountVnd: params.pointsDiscountVnd,
      totalVnd: params.totalVnd,
      status: 'PAID',
      paymentMethod: 'VIETQR',
    };
  },
};
