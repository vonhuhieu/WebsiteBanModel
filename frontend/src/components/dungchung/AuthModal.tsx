'use client';

import React from 'react';
import { X, ShieldCheck, Download, Sparkles } from 'lucide-react';
import { useAppStore } from '@/controllers/AppStoreContext';

export function AuthModal() {
  const { isAuthOpen, setAuthOpen, loginDemoGoogle } = useAppStore();

  if (!isAuthOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={() => setAuthOpen(false)}
      />

      <div className="relative w-full max-w-md bg-[#16171A] border border-white/10 rounded-xl p-7 shadow-2xl">
        <button
          type="button"
          onClick={() => setAuthOpen(false)}
          className="absolute top-4 right-4 text-white/50 hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 mx-auto rounded-lg border border-[#F5B301]/70 bg-[#262626] flex items-center justify-center font-display font-bold text-2xl text-[#F5B301] mb-3">
            3D
          </div>
          <h2 className="font-display font-bold text-xl tracking-wider text-white uppercase">
            Đăng nhập 3DSVAULT
          </h2>
          <p className="text-xs text-white/55 mt-1.5">
            Đăng nhập nhanh 1 chạm bằng tài khoản Google — không cần nhớ mật khẩu
          </p>
        </div>

        <button
          type="button"
          onClick={loginDemoGoogle}
          className="w-full py-3.5 px-4 rounded-lg bg-[#C82333] hover:bg-[#dc2f40] text-white font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-3 shadow-lg transition-colors cursor-pointer"
        >
          <span className="w-6 h-6 rounded-full bg-white text-[#C82333] font-serif font-black flex items-center justify-center text-sm">
            G
          </span>
          <span>Tiếp tục với Google (Demo)</span>
        </button>

        <div className="mt-6 pt-5 border-t border-white/10 space-y-2.5 text-xs text-white/60">
          <div className="flex items-center gap-2.5">
            <Download className="w-4 h-4 text-[#F5B301] shrink-0" />
            <span>Tải lại file 3D không giới hạn trong Kho tải xuống cá nhân</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-[#7FD1C2] shrink-0" />
            <span>Tặng ngay 25 POINT khởi đầu cho tài khoản Demo</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Thanh toán VietQR tự động kích hoạt link tải sau 3 giây</span>
          </div>
        </div>
      </div>
    </div>
  );
}
