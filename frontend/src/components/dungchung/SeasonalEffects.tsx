'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useAppStore } from '@/controllers/AppStoreContext';

const SNOW_CHARS = ['❄', '❅', '❆', '•'];

const FESTIVE_SLOGANS = [
  'Quà Noel: 3D Model xịn',
  'V-Ray ngon, Noel vui',
  'Nội thất đẹp đón Noel',
  'Model mới về đón Noel',
  '3DSVAULT chúc mừng Giáng sinh',
  'Chốt đơn đón Giáng sinh',
  'Merry Christmas 🎄',
  'Giáng sinh vui vẻ 🎅',
];

interface SleighFlight {
  id: number;
  direction: 'ltr' | 'rtl';
  topVh: number;
  durationSec: number;
  scale: number;
  slogan: string | null;
}

export function SeasonalEffects() {
  const { festiveMode } = useAppStore();
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [flight, setFlight] = useState<SleighFlight | null>(null);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth <= 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Deterministic-feeling snowflake configuration generated once on client
  const snowflakes = useMemo(() => {
    const count = isMobile ? 6 : 16;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      char: SNOW_CHARS[i % SNOW_CHARS.length],
      leftVw: ((i * 6.3 + 3) % 96) + 2,
      fontSizePx: 9 + (i % 4) * 2,
      opacity: 0.45 + (i % 4) * 0.1,
      fallDurationSec: 10 + (i % 5) * 2.1,
      fallDelaySec: -(i * 1.4),
      swayDurationSec: 2.2 + (i % 4) * 0.65,
    }));
  }, [isMobile]);

  // Schedule Santa + Reindeer flights periodically on Desktop (matching 3dsblack.com)
  useEffect(() => {
    if (!mounted || !festiveMode || isMobile) {
      setFlight(null);
      return;
    }

    let spawnTimer: ReturnType<typeof setTimeout>;
    let clearTimer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const triggerFlight = (isFirst: boolean) => {
      if (cancelled) return;
      const durationSec = 18 + Math.floor(Math.random() * 8); // 18-25s
      const direction: 'ltr' | 'rtl' = Math.random() < 0.5 ? 'ltr' : 'rtl';
      const topVh = 10 + Math.floor(Math.random() * 32); // 10vh - 42vh
      const scale = 0.78 + Math.random() * 0.25;
      const showBanner = isFirst || Math.random() < 0.65;
      const slogan = showBanner
        ? FESTIVE_SLOGANS[Math.floor(Math.random() * FESTIVE_SLOGANS.length)]
        : null;

      setFlight({
        id: Date.now(),
        direction,
        topVh,
        durationSec,
        scale,
        slogan,
      });

      clearTimer = setTimeout(() => {
        if (cancelled) return;
        setFlight(null);
        const nextIntervalMs = 12000 + Math.floor(Math.random() * 14000); // 12-26s
        spawnTimer = setTimeout(() => triggerFlight(false), nextIntervalMs);
      }, durationSec * 1000 + 400);
    };

    // First flight appears 3.5s after page load
    spawnTimer = setTimeout(() => triggerFlight(true), 3500);

    return () => {
      cancelled = true;
      clearTimeout(spawnTimer);
      clearTimeout(clearTimer);
    };
  }, [mounted, festiveMode, isMobile]);

  if (!mounted || !festiveMode) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-45 overflow-hidden select-none"
    >
      {/* 1. Lightweight Falling Snowflakes */}
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake-outer"
          style={{
            left: `${flake.leftVw}vw`,
            opacity: flake.opacity,
            animationDuration: `${flake.fallDurationSec}s`,
            animationDelay: `${flake.fallDelaySec}s`,
          }}
        >
          <span
            className="snowflake-inner"
            style={{
              fontSize: `${flake.fontSizePx}px`,
              animationDuration: `${flake.swayDurationSec}s`,
            }}
          >
            {flake.char}
          </span>
        </div>
      ))}

      {/* 2. Flying Santa + Reindeer Sleigh + Festive Slogan Banner */}
      {flight && (
        <div
          key={flight.id}
          className={flight.direction === 'ltr' ? 'sleigh-flight-ltr' : 'sleigh-flight-rtl'}
          style={{
            position: 'fixed',
            top: `${flight.topVh}vh`,
            left: 0,
            animationDuration: `${flight.durationSec}s`,
          }}
        >
          <div
            className="sleigh-bob flex items-center gap-2"
            style={{
              transform: `scale(${flight.scale})`,
              flexDirection: flight.direction === 'ltr' ? 'row-reverse' : 'row',
              filter: 'drop-shadow(0 0 10px rgba(245, 179, 1, 0.45))',
            }}
          >
            {/* Santa & 2 Reindeer SVG (220x74) */}
            <svg
              width="210"
              height="70"
              viewBox="0 0 220 80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                transform: flight.direction === 'rtl' ? 'scaleX(-1)' : undefined,
              }}
            >
              {/* Reins */}
              <path
                d="M78 46 Q112 36 142 42 M82 48 Q135 44 185 40"
                stroke="#F7D774"
                strokeWidth="1.2"
                strokeDasharray="3 2"
                opacity="0.85"
              />

              {/* Sleigh Runner (Gold) */}
              <path
                d="M14 62 Q48 64 78 60 Q88 58 90 50"
                stroke="#F5B301"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path d="M28 54 L28 62 M64 54 L64 60" stroke="#F5B301" strokeWidth="2.5" />

              {/* Sleigh Body (Crimson Red) */}
              <path
                d="M16 42 Q22 56 42 56 L72 56 Q82 56 84 44 L76 44 Q72 48 56 48 L30 48 Q22 48 16 42 Z"
                fill="#C8102E"
                stroke="#F7D774"
                strokeWidth="1.5"
              />

              {/* Gift Sack */}
              <ellipse cx="32" cy="40" rx="11" ry="9" fill="#8B5A2B" />
              <rect x="27" y="29" width="7" height="7" rx="1" fill="#F5B301" />
              <rect x="35" y="31" width="6" height="6" rx="1" fill="#22C55E" />

              {/* Santa */}
              <circle cx="58" cy="39" r="9" fill="#C8102E" />
              <circle cx="58" cy="28" r="6" fill="#FDE2C8" />
              {/* Santa Beard */}
              <path d="M53 29 Q58 37 63 29 Z" fill="#FFFFFF" />
              {/* Santa Hat */}
              <path d="M51 25 Q58 14 66 24 Z" fill="#C8102E" />
              <rect x="51" y="23" width="14" height="3" rx="1.5" fill="#FFFFFF" />
              <circle cx="66" cy="23" r="2.2" fill="#FFFFFF" />

              {/* Reindeer 1 (Back) */}
              <g transform="translate(122, 26)">
                <ellipse cx="18" cy="20" rx="13" ry="6.5" fill="#9A5B2C" />
                <circle cx="30" cy="12" r="5" fill="#9A5B2C" />
                <path d="M28 8 L26 2 M28 5 L24 4 M31 8 L33 2" stroke="#E5C07B" strokeWidth="1.3" />
                <path d="M10 25 L6 35 M15 26 L13 36 M24 25 L29 35 M27 24 L34 32" stroke="#7A451E" strokeWidth="2.2" strokeLinecap="round" />
              </g>

              {/* Reindeer 2 (Leader - Rudolph with Glowing Red Nose) */}
              <g transform="translate(168, 20)">
                <ellipse cx="18" cy="20" rx="13.5" ry="6.5" fill="#B06C38" />
                <circle cx="31" cy="12" r="5.2" fill="#B06C38" />
                <path d="M29 7 L27 1 M29 4 L25 3 M32 7 L35 1" stroke="#F7D774" strokeWidth="1.4" />
                <path d="M10 25 L5 35 M15 26 L12 36 M24 25 L30 35 M28 24 L35 31" stroke="#8B5126" strokeWidth="2.2" strokeLinecap="round" />
                {/* Glowing Red Nose */}
                <circle cx="36.5" cy="12.5" r="2.6" fill="#FF2E43" />
                <circle cx="36.5" cy="12.5" r="5" fill="#FF2E43" opacity="0.35" />
              </g>
            </svg>

            {/* Trailing Festive Red-Gold Banner */}
            {flight.slogan && (
              <div className="flex items-center">
                <div className="w-5 h-[1.5px] bg-[#F7D774]/80" />
                <div className="px-3 py-1 rounded-full bg-gradient-to-r from-[#c8102e] to-[#e23b4e] border border-[#f7d774] text-white text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-lg">
                  {flight.slogan}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Subtle Decorative Pine Trees on Wide Viewport Edges (2xl only, non-intrusive) */}
      <div className="hidden 2xl:block fixed bottom-0 left-0 opacity-30">
        <PineSilhouette width={120} height={180} />
      </div>
      <div className="hidden 2xl:block fixed bottom-0 right-0 opacity-30">
        <PineSilhouette width={120} height={180} flip />
      </div>
    </div>
  );
}

function PineSilhouette({
  width,
  height,
  flip = false,
}: {
  width: number;
  height: number;
  flip?: boolean;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 180"
      fill="none"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    >
      <polygon points="60,8 26,64 94,64" fill="#1F3A2E" />
      <polygon points="60,42 18,112 102,112" fill="#183026" />
      <polygon points="60,84 8,166 112,166" fill="#12261E" />
      <rect x="52" y="166" width="16" height="14" fill="#3B2618" />
      {/* Warm Gold Ornaments */}
      <circle cx="52" cy="48" r="2.5" fill="#F5B301" />
      <circle cx="70" cy="76" r="2.5" fill="#C82333" />
      <circle cx="44" cy="98" r="2.5" fill="#F5B301" />
      <circle cx="76" cy="130" r="3" fill="#F5B301" />
      <circle cx="38" cy="144" r="2.5" fill="#C82333" />
      <circle cx="62" cy="150" r="2.5" fill="#7FD1C2" />
    </svg>
  );
}
