'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Search,
  Sparkles,
  ShoppingBag,
  Menu,
  X,
  Database,
  User as UserIcon,
  LogOut,
  Snowflake,
} from 'lucide-react';
import { useAppStore } from '@/controllers/AppStoreContext';

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    user,
    cart,
    festiveMode,
    setCartOpen,
    setAuthOpen,
    setAISearchOpen,
    toggleFestiveMode,
    logout,
  } = useAppStore();

  const [searchInput, setSearchInput] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchInput.trim();
    router.push(q ? `/3dmodels?q=${encodeURIComponent(q)}` : '/3dmodels');
    setMobileOpen(false);
  };

  const navLinkClass = (href: string) =>
    `relative text-[13px] xl:text-[14px] font-display font-semibold tracking-[0.12em] uppercase transition-colors ${
      pathname === href || (href !== '/' && pathname.startsWith(href))
        ? 'text-[#F5B301]'
        : 'text-white/90 hover:text-[#F5B301]'
    }`;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isHome && !scrolled
            ? 'bg-gradient-to-b from-black/75 via-black/35 to-transparent'
            : 'bg-[#16171A]/95 backdrop-blur-md border-b border-white/10 shadow-lg'
        }`}
      >
        <div className="max-w-[1680px] mx-auto px-4 lg:px-8 h-[84px] lg:h-[96px] flex items-center justify-between gap-4">
          {/* Left: Minimalist Search + AI Search */}
          <div className="hidden lg:flex items-center gap-2.5 w-[270px] xl:w-[310px]">
            <form onSubmit={handleSearchSubmit} className="relative flex-1">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Tìm 800,000+ models..."
                className="w-full bg-transparent border-b border-white/30 focus:border-[#F5B301] pb-1.5 pr-7 text-sm text-white placeholder:text-white/50 outline-none transition-colors"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm"
                className="absolute right-0 top-0.5 text-white/70 hover:text-[#F5B301] transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
            <button
              type="button"
              onClick={() => setAISearchOpen(true)}
              title="AI Visual Search — Tìm model bằng hình ảnh"
              className="flex items-center justify-center w-8 h-8 rounded-full border border-[#7FD1C2]/70 text-[#7FD1C2] hover:bg-[#7FD1C2]/15 transition-all shrink-0 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Mở menu"
            className="lg:hidden text-white p-2 -ml-2 hover:text-[#F5B301]"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Center: Symmetric Navigation + Monogram Logo */}
          <nav className="flex items-center gap-6 xl:gap-9">
            <Link href="/packs" className={`hidden lg:inline-block ${navLinkClass('/packs')}`}>
              COLLECTION PACK
            </Link>
            <Link
              href="/3dmodels"
              className={`hidden lg:inline-flex items-center gap-1.5 ${navLinkClass('/3dmodels')}`}
            >
              <span>3D MODELS</span>
              <span className="px-1.5 py-0.5 text-[10px] font-sans font-bold bg-[#0EA5E9] text-white rounded-full leading-none">
                -33%
              </span>
            </Link>

            {/* Centered Architectural Monogram Logo */}
            <Link href="/" className="flex flex-col items-center group px-1">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-md border border-[#F5B301]/70 bg-[#16171A]/80 flex items-center justify-center font-display font-bold text-xl text-[#F5B301] tracking-tighter group-hover:bg-[#F5B301] group-hover:text-[#16171A] transition-colors">
                  3D
                </span>
                <div className="flex flex-col leading-none">
                  <span className="font-display font-bold text-lg tracking-[0.22em] text-white">
                    3DSVAULT
                  </span>
                  <span className="text-[9px] tracking-[0.28em] text-[#F5B301] uppercase mt-0.5">
                    800K+ ARCHITECTURAL
                  </span>
                </div>
              </div>
            </Link>

            <Link href="/scenes" className={`hidden lg:inline-block ${navLinkClass('/scenes')}`}>
              3D SOFTWARE
            </Link>
            <Link href="/interior" className={`hidden lg:inline-block ${navLinkClass('/interior')}`}>
              IN DESIGN
            </Link>
          </nav>

          {/* Right: Admin Demo + Cart + Google Auth */}
          <div className="flex items-center gap-2.5 xl:gap-3">
            <Link
              href="/admin"
              title="Demo Trang Quản Trị Kho 800K+ Models"
              className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border border-white/15 bg-white/5 hover:border-[#F5B301]/60 hover:text-[#F5B301] text-xs text-white/80 transition-colors"
            >
              <Database className="w-3.5 h-3.5 text-[#F5B301]" />
              <span>Admin 800K</span>
            </Link>

            <button
              type="button"
              onClick={toggleFestiveMode}
              title={festiveMode ? 'Tắt hiệu ứng Giáng Sinh' : 'Bật hiệu ứng Giáng Sinh'}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                festiveMode
                  ? 'text-[#7FD1C2] bg-[#7FD1C2]/10 hover:bg-[#7FD1C2]/20'
                  : 'text-white/45 hover:text-white'
              }`}
            >
              <Snowflake className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Giỏ hàng"
              className="relative p-2 text-white/90 hover:text-[#F5B301] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F5B301] text-[#16171A] text-[10px] font-bold flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>

            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  href="/account"
                  className="flex items-center gap-2 px-3 py-1.5 rounded bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                >
                  <span className="w-6 h-6 rounded-full bg-[#F5B301] text-[#16171A] text-xs font-bold flex items-center justify-center">
                    {user.avatar}
                  </span>
                  <div className="text-left leading-tight">
                    <div className="text-xs font-semibold text-white">{user.name}</div>
                    <div className="text-[10px] text-[#F5B301] font-medium">
                      {user.points} POINT
                    </div>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={logout}
                  title="Đăng xuất"
                  className="p-2 text-white/60 hover:text-white cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded bg-[#C82333] hover:bg-[#dc2f40] text-white text-xs font-bold tracking-wider uppercase shadow-md transition-colors cursor-pointer"
              >
                <span className="font-serif font-black text-sm leading-none">G</span>
                <span>ĐĂNG NHẬP GOOGLE</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Off-canvas Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative w-[300px] max-w-[85vw] h-full bg-[#16171A] border-r border-white/10 p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-display font-bold text-lg tracking-[0.2em] text-[#F5B301]">
                  3DSVAULT
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="text-white/70 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSearchSubmit} className="relative mb-5">
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Tìm 800,000+ models..."
                  className="w-full bg-[#262626] border border-white/15 rounded px-3 py-2.5 pr-9 text-sm text-white outline-none focus:border-[#F5B301]"
                />
                <button type="submit" className="absolute right-3 top-3 text-white/60">
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setAISearchOpen(true);
                }}
                className="w-full mb-6 py-2.5 px-3 rounded border border-[#7FD1C2]/60 text-[#7FD1C2] text-xs font-semibold flex items-center justify-center gap-2 hover:bg-[#7FD1C2]/10"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI SEARCH BẰNG HÌNH ẢNH</span>
              </button>

              <div className="flex flex-col space-y-4">
                <Link href="/" onClick={() => setMobileOpen(false)} className={navLinkClass('/')}>
                  Trang chủ
                </Link>
                <Link
                  href="/3dmodels"
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass('/3dmodels')}
                >
                  3D Models (-33%)
                </Link>
                <Link
                  href="/packs"
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass('/packs')}
                >
                  Collection Pack
                </Link>
                <Link
                  href="/scenes"
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass('/scenes')}
                >
                  3D Software / Scenes
                </Link>
                <Link
                  href="/interior"
                  onClick={() => setMobileOpen(false)}
                  className={navLinkClass('/interior')}
                >
                  Interior Design
                </Link>
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-sm text-white/80 hover:text-[#F5B301]"
                >
                  <UserIcon className="w-4 h-4" />
                  <span>Tài khoản & Kho tải</span>
                </Link>
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-sm text-[#F5B301]"
                >
                  <Database className="w-4 h-4" />
                  <span>Admin Quản lý 800K+ Models</span>
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="w-full py-2.5 rounded bg-white/10 text-white text-xs font-semibold uppercase tracking-wider"
                >
                  Đăng xuất ({user.name})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setAuthOpen(true);
                  }}
                  className="w-full py-2.5 rounded bg-[#C82333] text-white text-xs font-bold uppercase tracking-wider"
                >
                  G ĐĂNG NHẬP GOOGLE
                </button>
              )}
              <p className="text-[11px] text-white/40 mt-4 text-center">
                © 2026 3DSVAULT. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
