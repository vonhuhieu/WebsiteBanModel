'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';

export function FloatingZalo() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-30 flex flex-col items-center gap-3">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Lên đầu trang"
          className="w-10 h-10 rounded-full bg-[#16171A]/90 border border-white/15 text-white hover:border-[#F5B301] hover:text-[#F5B301] flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <a
        href="https://zalo.me/0358299361"
        target="_blank"
        rel="noopener noreferrer"
        title="Hỗ trợ trực tuyến qua Zalo"
        className="group relative w-13 h-13 rounded-full bg-[#0068FF] hover:bg-[#0055d4] text-white flex items-center justify-center shadow-xl shadow-[#0068FF]/30 transition-transform hover:scale-105"
      >
        <span className="absolute inset-0 rounded-full bg-[#0068FF] animate-ping opacity-25 pointer-events-none" />
        <div className="relative flex flex-col items-center leading-none">
          <MessageCircle className="w-5 h-5" />
          <span className="text-[9px] font-extrabold tracking-tight mt-0.5">Zalo</span>
        </div>
      </a>
    </div>
  );
}
