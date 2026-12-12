import React from 'react';
import type { Metadata } from 'next';
import { AccountView } from '@/components/views/AccountView';

export const metadata: Metadata = {
  title: 'Tài khoản & Kho tải xuống cá nhân',
  description: 'Quản lý lịch sử đơn hàng, tải lại file 3D đã mua và điểm thưởng POINT.',
};

export default function AccountPage() {
  return <AccountView />;
}
