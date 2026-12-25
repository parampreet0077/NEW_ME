'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  display: 'swap',
});

interface WelcomeScreenProps {
  targetSectionId?: string;
  durationMs?: number;
}

export function WelcomeScreen({
  targetSectionId = 'introduction-section',
  durationMs = 3000,
}: WelcomeScreenProps) {
  const hasTransitionedRef = useRef(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const performScroll = useCallback(
    (instant: boolean = false) => {
      // Prevent duplicate transitions or animation conflicts
      if (hasTransitionedRef.current) return;
      hasTransitionedRef.current = true;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      const targetEl = document.getElementById(targetSectionId);
      if (!targetEl) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced || instant) {
        targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [targetSectionId]
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Automatic transition timer (approx 3 seconds)
    timerRef.current = setTimeout(() => {
      performScroll(prefersReduced);
    }, durationMs);

    // 2. If visitor manually scrolls before the timer finishes, cancel the pending automatic transition
    const handleScroll = () => {
      if (window.scrollY > 60 && !hasTransitionedRef.current) {
        hasTransitionedRef.current = true;
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, [performScroll, durationMs]);

  const handleClick = () => {
    performScroll(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      performScroll(false);
    }
  };

  return (
    <section
      aria-label="Welcome screen"
      className="welcome-section relative w-full h-[100svh] sm:h-screen min-h-[520px] flex items-center justify-center bg-[#aaa] px-6 select-none overflow-hidden"
    >
      <button
        type="button"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-label="Welcome — Click or press Enter to scroll to personal introduction"
        className="welcome-button relative cursor-pointer border-none bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-neutral-300 focus-visible:ring-offset-8"
      >
        <h1
          data-text="WELCOME"
          className={`${montserrat.className} welcome-heading`}
        >
          WELCOME
        </h1>
      </button>

      <style jsx>{`
        .welcome-section {
          background: #aaa;
        }

        .welcome-button {
          isolation: isolate;
        }

        .welcome-heading {
          font-family: var(--font-montserrat-var), 'Montserrat', sans-serif;
          text-transform: uppercase;
          color: white;
          font-size: 15vw;
          background: linear-gradient(-90deg, rgb(223 223 223) 0%, rgba(190, 190, 190, 1) 100%);
          line-height: 1;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          position: relative;
          user-select: none;
          text-align: center;
          margin: 0;
        }

        /* 3D floor shadow precisely using user-provided parameters */
        .welcome-heading:before {
          content: attr(data-text);
          -webkit-background-clip: none;
          -webkit-text-fill-color: black;
          position: absolute;
          z-index: -1;
          filter: blur(14px);
          transform: skew(67deg, 0) translate(-20%, 15%) scaleY(0.5);
          -webkit-mask-image: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(0, 0, 0, 1) 100%);
          mask-image: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, rgba(0, 0, 0, 1) 100%);
          padding: 0 22px;
          white-space: nowrap;
          pointer-events: none;
        }

        @media (max-width: 640px) {
          .welcome-heading:before {
            filter: blur(8px);
            padding: 0 12px;
          }
        }
      `}</style>
    </section>
  );
}
