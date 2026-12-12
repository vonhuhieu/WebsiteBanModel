'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem } from '@/entities/CartItem';
import { Order } from '@/entities/Order';
import { User } from '@/entities/User';
import { StorageRepository } from '@/repositories/StorageRepository';
import { CartAndCheckoutService } from '@/services/CartAndCheckoutService';

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'warning';
}

interface AppStoreContextValue {
  user: User | null;
  cart: CartItem[];
  favorites: string[];
  orders: Order[];
  isCartOpen: boolean;
  isAuthOpen: boolean;
  isAISearchOpen: boolean;
  isCheckoutOpen: boolean;
  festiveMode: boolean;
  toast: ToastMessage | null;
  setCartOpen: (open: boolean) => void;
  setAuthOpen: (open: boolean) => void;
  setAISearchOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  toggleFestiveMode: () => void;
  loginDemoGoogle: () => void;
  logout: () => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  toggleFavorite: (modelId: string) => void;
  completeCheckout: (usePoints: boolean) => Order;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
}

const DEMO_USER: User = {
  id: 'usr-demo-01',
  name: 'KTS. Minh Quân',
  email: 'minhquan.arch@gmail.com',
  avatar: 'MQ',
  points: 25,
  tier: 'VIP ARCHITECT',
  joinedAt: '12/12/2026',
};

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isAuthOpen, setAuthOpen] = useState(false);
  const [isAISearchOpen, setAISearchOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [festiveMode, setFestiveMode] = useState(true);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setUser(StorageRepository.getItem<User | null>('3dv_user', null));
    setCart(StorageRepository.getItem<CartItem[]>('3dv_cart', []));
    setFavorites(StorageRepository.getItem<string[]>('3dv_favorites', ['m-100994', 'm-100995']));
    setOrders(StorageRepository.getItem<Order[]>('3dv_orders', []));
    setFestiveMode(StorageRepository.getItem<boolean>('3dv_festive', true));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    StorageRepository.setItem('3dv_user', user);
    StorageRepository.setItem('3dv_cart', cart);
    StorageRepository.setItem('3dv_favorites', favorites);
    StorageRepository.setItem('3dv_orders', orders);
    StorageRepository.setItem('3dv_festive', festiveMode);
  }, [user, cart, favorites, orders, festiveMode, hydrated]);

  const showToast = (text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  };

  const loginDemoGoogle = () => {
    setUser(DEMO_USER);
    setAuthOpen(false);
    showToast('Đăng nhập Google thành công — Chào mừng KTS. Minh Quân!');
  };

  const logout = () => {
    setUser(null);
    showToast('Đã đăng xuất khỏi tài khoản.', 'info');
  };

  const addToCart = (item: CartItem) => {
    const { nextCart, alreadyExists } = CartAndCheckoutService.addItem(cart, item);
    if (alreadyExists) {
      showToast('Sản phẩm này đã có sẵn trong giỏ hàng!', 'info');
      setCartOpen(true);
      return;
    }
    setCart(nextCart);
    showToast(`Đã thêm "${item.title}" vào giỏ hàng`);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => CartAndCheckoutService.removeItem(prev, itemId));
  };

  const toggleFavorite = (modelId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(modelId);
      const next = exists ? prev.filter((id) => id !== modelId) : [...prev, modelId];
      showToast(exists ? 'Đã bỏ khỏi danh sách yêu thích' : 'Đã lưu vào danh sách yêu thích', 'info');
      return next;
    });
  };

  const completeCheckout = (usePoints: boolean): Order => {
    const activeUser = user ?? DEMO_USER;
    if (!user) setUser(DEMO_USER);

    const { order, pointsUsed } = CartAndCheckoutService.createPaidOrder(
      cart,
      activeUser.points,
      usePoints
    );

    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setUser({
      ...activeUser,
      points: Math.max(0, activeUser.points - pointsUsed + order.pointsEarned),
    });
    showToast(`Thanh toán thành công đơn ${order.orderCode}! Đã mở khóa link tải.`);
    return order;
  };

  const toggleFestiveMode = () => {
    setFestiveMode((prev) => {
      const next = !prev;
      showToast(
        next
          ? 'Đã bật hiệu ứng Lễ hội Noel (Tuyết rơi & Ông già Noel)'
          : 'Đã tắt hiệu ứng Lễ hội — Chuyển về chế độ kiến trúc tối giản',
        'info'
      );
      return next;
    });
  };

  const value = useMemo<AppStoreContextValue>(
    () => ({
      user,
      cart,
      favorites,
      orders,
      isCartOpen,
      isAuthOpen,
      isAISearchOpen,
      isCheckoutOpen,
      festiveMode,
      toast,
      setCartOpen,
      setAuthOpen,
      setAISearchOpen,
      setCheckoutOpen,
      toggleFestiveMode,
      loginDemoGoogle,
      logout,
      addToCart,
      removeFromCart,
      toggleFavorite,
      completeCheckout,
      showToast,
    }),
    [user, cart, favorites, orders, isCartOpen, isAuthOpen, isAISearchOpen, isCheckoutOpen, festiveMode, toast]
  );

  return <AppStoreContext.Provider value={value}>{children}</AppStoreContext.Provider>;
}

export function useAppStore() {
  const ctx = useContext(AppStoreContext);
  if (!ctx) throw new Error('useAppStore must be used inside AppStoreProvider');
  return ctx;
}
