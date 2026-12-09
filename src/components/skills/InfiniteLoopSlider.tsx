'use client';

import React from 'react';

export interface InfiniteLoopSliderProps {
  children: React.ReactNode;
  duration?: number; // duration in ms
  reverse?: boolean;
  className?: string;
}

/**
 * InfiniteLoopSlider
 *
 * Implements seamless continuous horizontal marquee animation
 * based on the reference:
 * - Duplicate content for continuous loop
 * - CSS translateX(0) to translateX(-50%)
 * - Pauses on hover
 * - Respects prefers-reduced-motion
 */
export function InfiniteLoopSlider({
  children,
  duration = 20000,
  reverse = false,
  className = '',
}: InfiniteLoopSliderProps) {
  return (
    <div
      className={`loop-slider relative w-full overflow-hidden ${className}`}
      style={
        {
          '--duration': `${duration}ms`,
          '--direction': reverse ? 'reverse' : 'normal',
        } as React.CSSProperties
      }
    >
      <div className="inner flex w-max">
        {children}
        {children}
      </div>

      <style jsx>{`
        .loop-slider {
          overflow: hidden;
          width: 100%;
        }

        .loop-slider .inner {
          display: flex;
          width: max-content;
          animation: loop var(--duration, 20s) linear infinite;
          animation-direction: var(--direction, normal);
          will-change: transform;
        }

        .loop-slider:hover .inner {
          animation-play-state: paused;
        }

        @keyframes loop {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .loop-slider .inner {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
}
