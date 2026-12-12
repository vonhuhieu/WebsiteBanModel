'use client';

import React from 'react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { useAppStore } from '@/controllers/AppStoreContext';

export function ToastBanner() {
  const { toast } = useAppStore();
  if (!toast) return null;

  const icon =
    toast.tone === 'success' ? (
      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
    ) : toast.tone === 'warning' ? (
      <AlertTriangle className="w-4 h-4 text-[#F5B301] shrink-0" />
    ) : (
      <Info className="w-4 h-4 text-[#7FD1C2] shrink-0" />
    );

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-lg bg-[#16171A] border border-white/15 shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm text-white max-w-[90vw]">
      {icon}
      <span>{toast.text}</span>
    </div>
  );
}
