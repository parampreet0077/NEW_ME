'use client';

import React from 'react';
import Link from 'next/link';
import { Playfair_Display, Spline_Sans_Mono } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const splineMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

export interface MasterSubpageHeroProps {
  prefix?: string;
  title: string;
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
  showScrollCue?: boolean;
}

export function MasterSubpageHero({
  prefix = 'MY',
  title,
  subtitle,
  backHref = '/',
  backLabel = 'HOME',
  showScrollCue = true,
}: MasterSubpageHeroProps) {
  const handleScrollExplore = () => {
    window.scrollBy({ top: window.innerHeight * 0.72, behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-[100svh] sm:h-screen min-h-[520px] max-h-[1000px] editorial-canvas flex flex-col justify-between px-5 sm:px-8 md:px-14 py-6 sm:py-10 overflow-hidden select-none">
      {/* Classic Architectural Hero Background (Warm Travertine Curve) */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="hero-bg-enter pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-55 scale-[1.01]"
      >
        <defs>
          <linearGradient id="masterTravertineBase" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5EFE6" />
            <stop offset="50%" stopColor="#EDE4D5" />
            <stop offset="100%" stopColor="#E4D8C5" />
          </linearGradient>
          <linearGradient id="masterTravertineArc1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E6D9C6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#D6C4AB" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="masterTravertineArc2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DFCFB8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#F4EDE2" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <rect width="1440" height="420" fill="url(#masterTravertineBase)" />
        <path
          d="M-120 420 C 180 120, 620 40, 1080 140 C 1260 180, 1380 120, 1560 40 L 1560 420 Z"
          fill="url(#masterTravertineArc1)"
        />
        <path
          d="M220 420 C 480 210, 880 160, 1440 280 L 1440 420 Z"
          fill="url(#masterTravertineArc2)"
        />
        <path
          d="M-60 90 C 320 220, 740 120, 1180 20 C 1300 -10, 1400 10, 1500 50"
          fill="none"
          stroke="rgba(180, 158, 128, 0.28)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Soft Ivory Readability Veil & Center Luminance */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(560px 260px at 50% 48%, rgba(255, 255, 255, 0.70), rgba(250, 248, 244, 0.40) 72%, rgba(244, 246, 250, 0.48) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Top Bar: ← BACK */}
      <header className="enter-header relative z-20 w-full max-w-6xl mx-auto flex items-center justify-between">
        <Link
          href={backHref}
          className={`${splineMono.className} home-link relative group inline-flex items-center gap-2.5 min-h-[44px] py-2 text-[13.5px] sm:text-[15.4px] font-medium tracking-[0.22em] uppercase text-slate-800 hover:text-slate-950 transition-colors`}
        >
          <span className="inline-block transition-transform duration-200 group-hover:-translate-x-1">
            ←
          </span>
          <span>{backLabel}</span>
        </Link>
        <div aria-hidden="true" />
      </header>

      {/* Centerpiece: Asymmetrical Two-Tier Swiss Editorial Lockup */}
      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center my-auto py-4">
        <div className="inline-flex flex-col items-start max-w-full">
          {/* Upper Tier: Italicized Prefix + Editorial Hairline */}
          <div className="flex items-center gap-3 sm:gap-4 mb-1.5 pl-1">
            <span
              className={`${playfair.className} italic font-medium text-slate-700 tracking-[0.18em] sm:tracking-[0.26em] text-[clamp(18px,5.5vw,28px)] sm:text-[33.6px] md:text-[42px] leading-none uppercase`}
              aria-label={prefix}
            >
              {prefix.split('').map((ch, idx) =>
                ch === ' ' ? (
                  <span key={idx} className="inline-block w-2 sm:w-3">&nbsp;</span>
                ) : (
                  <span key={idx} className="hero-letter-mask">
                    <span
                      className="hero-letter-in"
                      style={{ '--delay': `${140 + idx * 45}ms` } as React.CSSProperties}
                    >
                      <span className="hero-letter hero-letter-prefix">{ch}</span>
                    </span>
                  </span>
                )
              )}
            </span>
            <span className="enter-hairline w-10 sm:w-14 h-[1.5px] bg-gradient-to-r from-[#1D4ED8]/75 to-transparent shrink-0" />
          </div>

          {/* Lower Tier: Monumental Playfair Display */}
          <h1
            className={`${playfair.className} font-bold tracking-[0.02em] sm:tracking-[0.06em] leading-[1.04] sm:leading-[1.02] text-[clamp(28px,9vw,50.4px)] sm:text-[84px] md:text-[100.8px] lg:text-[134.4px] uppercase mb-4 sm:mb-5 text-left break-words max-w-full`}
            aria-label={title}
          >
            {title.split('').map((ch, idx) =>
              ch === ' ' ? (
                <span key={idx} className="inline-block w-3 sm:w-5">&nbsp;</span>
              ) : (
                <span key={idx} className="hero-letter-mask">
                  <span
                    className="hero-letter-in"
                    style={{ '--delay': `${280 + idx * 32}ms` } as React.CSSProperties}
                  >
                    <span className="hero-letter hero-letter-main">{ch}</span>
                  </span>
                </span>
              )
            )}
          </h1>
        </div>

        {/* Subtitle */}
        {subtitle && (
          <p
            className={`${splineMono.className} enter-subtitle text-[clamp(11.5px,3.5vw,16.8px)] sm:text-[19.6px] md:text-[22.4px] font-medium tracking-[0.16em] sm:tracking-[0.32em] uppercase text-slate-700 max-w-3xl px-2`}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Bottom Cue: Hairline + SCROLL TO EXPLORE */}
      <footer className="enter-cue relative z-10 w-full flex flex-col items-center min-h-[28px]">
        {showScrollCue && (
          <button
            type="button"
            onClick={handleScrollExplore}
            className="scroll-cue group inline-flex flex-col items-center gap-3 min-h-[44px] justify-center cursor-pointer focus:outline-none"
          >
            <span className="scroll-hairline block" />
            <span
              className={`${splineMono.className} text-[14px] font-medium tracking-[0.3em] uppercase text-slate-600 group-hover:text-slate-950 transition-colors`}
            >
              SCROLL TO EXPLORE
            </span>
          </button>
        )}
      </footer>

      <style jsx>{`
        .editorial-canvas {
          background:
            radial-gradient(620px 300px at 84% 14%, rgba(232, 213, 183, 0.45), transparent 72%),
            radial-gradient(580px 280px at 16% 86%, rgba(186, 214, 255, 0.4), transparent 72%),
            radial-gradient(520px 260px at 50% 48%, rgba(255, 255, 255, 0.96), transparent 76%),
            linear-gradient(180deg, #f9f7f2 0%, #ffffff 50%, #f2f5fa 100%);
          box-shadow: inset 0 0 90px rgba(15, 23, 42, 0.035);
        }

        @keyframes bgSettle {
          from {
            opacity: 0.4;
            transform: scale(1.055);
          }
          to {
            opacity: 0.55;
            transform: scale(1.01);
          }
        }
        .hero-bg-enter {
          animation: bgSettle 2.4s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform, opacity;
        }

        @keyframes headerSettle {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .enter-header {
          animation: headerSettle 1.2s cubic-bezier(0.22, 1, 0.36, 1) 0.15s backwards;
        }

        @keyframes subtitleSettle {
          from {
            opacity: 0;
            transform: translateY(7px);
            letter-spacing: 0.38em;
          }
          to {
            opacity: 1;
            transform: translateY(0);
            letter-spacing: 0.32em;
          }
        }
        .enter-subtitle {
          animation: subtitleSettle 1.3s cubic-bezier(0.22, 1, 0.36, 1) 0.85s backwards;
        }

        @keyframes hairlineDraw {
          from {
            opacity: 0;
            transform: scaleX(0);
          }
          to {
            opacity: 1;
            transform: scaleX(1);
          }
        }
        .enter-hairline {
          transform-origin: left center;
          animation: hairlineDraw 1.3s cubic-bezier(0.22, 1, 0.36, 1) 0.38s backwards;
        }

        @keyframes cueReveal {
          from {
            opacity: 0;
            transform: translateY(7px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .enter-cue {
          animation: cueReveal 1.2s cubic-bezier(0.22, 1, 0.36, 1) 1.1s backwards;
        }

        .hero-letter-mask {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
          padding-top: 8px;
          margin-top: -8px;
          padding-bottom: 4px;
          margin-bottom: -4px;
        }

        @keyframes letterMaskRise {
          0% {
            opacity: 0;
            transform: translateY(75%);
          }
          40% {
            opacity: 1;
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .hero-letter-in {
          display: inline-block;
          animation: letterMaskRise 1.35s cubic-bezier(0.16, 1, 0.3, 1) backwards;
          animation-delay: var(--delay, 0ms);
          will-change: transform, opacity;
        }

        .hero-letter {
          display: inline-block;
          transition:
            transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
            color 0.28s ease;
          will-change: transform;
        }

        .hero-letter-prefix {
          color: #334155;
        }
        .hero-letter-prefix:hover {
          transform: translateY(-4px);
          color: #1d4ed8;
        }

        .hero-letter-main {
          color: #0b1120;
        }
        .hero-letter-main:hover {
          transform: translateY(-5px);
          color: #1d4ed8;
        }

        .home-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 0;
          height: 1px;
          background-color: #0b1120;
          transition: width 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .home-link:hover::after {
          width: 100%;
        }

        .scroll-hairline {
          width: 24px;
          height: 1px;
          background-color: #64748b;
          transition:
            width 0.3s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.28s ease;
        }
        .scroll-cue:hover .scroll-hairline {
          width: 48px;
          background-color: #1d4ed8;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-bg-enter,
          .enter-header,
          .enter-subtitle,
          .enter-hairline,
          .enter-cue,
          .hero-letter-in {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
