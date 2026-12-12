import { CartItem } from '@/entities/CartItem';
import { Order } from '@/entities/Order';
import { OrderMapper } from '@/mappers/OrderMapper';

export interface CheckoutSummary {
  subtotalVnd: number;
  pointsEarned: number;
  pointsDiscountVnd: number;
  totalVnd: number;
  qualifiesForPoints: boolean;
}

export const CartAndCheckoutService = {
  /**
   * Thêm sản phẩm vào giỏ hàng (tránh trùng lặp vì tài nguyên số chỉ cần mua 1 lần)
   */
  addItem(cart: CartItem[], item: CartItem): { nextCart: CartItem[]; alreadyExists: boolean } {
    if (cart.some((c) => c.id === item.id)) {
      return { nextCart: cart, alreadyExists: true };
    }
    return { nextCart: [...cart, item], alreadyExists: false };
  },

  removeItem(cart: CartItem[], itemId: string): CartItem[] {
    return cart.filter((c) => c.id !== itemId);
  },

  /**
   * Tính tổng đơn & chương trình tích điểm POINT chuẩn 3dsblack:
   * - Mua từ 2 sản phẩm trở lên được tặng 10% giá trị quy đổi thành POINT (1 POINT = 1,000 VNĐ)
   */
  calculateSummary(cart: CartItem[], availableUserPoints: number, usePoints: boolean): CheckoutSummary {
    const subtotalVnd = cart.reduce((sum, item) => sum + item.priceVnd, 0);
    const qualifiesForPoints = cart.length >= 2 || subtotalVnd >= 100000;
    const pointsEarned = qualifiesForPoints ? Math.floor((subtotalVnd * 0.1) / 1000) : 0;

    const maxDiscountVnd = Math.min(availableUserPoints * 1000, Math.floor(subtotalVnd * 0.5));
    const pointsDiscountVnd = usePoints ? maxDiscountVnd : 0;
    const totalVnd = Math.max(0, subtotalVnd - pointsDiscountVnd);

    return {
      subtotalVnd,
      pointsEarned,
      pointsDiscountVnd,
      totalVnd,
      qualifiesForPoints,
    };
  },

  createPaidOrder(cart: CartItem[], availableUserPoints: number, usePoints: boolean): {
    order: Order;
    pointsUsed: number;
  } {
    const summary = this.calculateSummary(cart, availableUserPoints, usePoints);
    const order = OrderMapper.createOrder({
      items: cart,
      subtotalVnd: summary.subtotalVnd,
      pointsEarned: summary.pointsEarned,
      pointsDiscountVnd: summary.pointsDiscountVnd,
      totalVnd: summary.totalVnd,
    });
    const pointsUsed = Math.floor(summary.pointsDiscountVnd / 1000);
    return { order, pointsUsed };
  },
};
