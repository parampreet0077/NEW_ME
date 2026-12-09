'use client';

import React, { useState } from 'react';

const TITLE_WORDS = ['MY', 'EXPERTISE.'];

export default function MyExpertiseHeader() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  let charCounter = 0;

  const getCharTransform = (idx: number) => {
    if (hoveredIdx === null) return 'translateY(0) scale(1)';
    const dist = Math.abs(idx - hoveredIdx);
    if (dist === 0) return 'translateY(-6px) scale(1.1)';
    if (dist === 1) return 'translateY(-3px) scale(1.04)';
    return 'translateY(0) scale(1)';
  };

  return (
    <div className="classic-stage w-full px-6 py-12 text-center sm:px-12 sm:py-14 select-none border-b border-slate-200/70">
      <div className="classic-dots" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        {/* Classic Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-white px-3.5 py-1 shadow-sm">
          <span className="eyebrow-dot h-2 w-2 rounded-full bg-[#0D99FF]" />
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-slate-600">
            Expertise &amp; Architecture
          </span>
        </div>

        {/* Borderless Classic Serif Heading */}
        <h1
          id="exp-heading"
          className="mt-6 font-serifDisplay text-[8vw] min-[420px]:text-4xl sm:text-7xl lg:text-[78px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#1C1917] leading-none whitespace-nowrap"
          aria-label="My Expertise."
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {TITLE_WORDS.map((word, wordIdx) => (
            <React.Fragment key={word}>
              {wordIdx > 0 && <span className="inline-block w-3 sm:w-6">&nbsp;</span>}
              {word.split('').map((ch) => {
                const currentIdx = charCounter++;
                const isDot = ch === '.';
                return (
                  <span
                    key={`${currentIdx}-${ch}`}
                    className={`exp-char ${isDot ? 'is-dot' : ''}`}
                    onMouseEnter={() => setHoveredIdx(currentIdx)}
                    style={{
                      animationDelay: `${currentIdx * 26}ms, ${currentIdx * 110}ms`,
                      transform: getCharTransform(currentIdx),
                    }}
                  >
                    {ch}
                  </span>
                );
              })}
            </React.Fragment>
          ))}
        </h1>

        {/* Crisp Subheading with Balanced Spacing */}
        <p className="mt-5 font-display text-xs font-semibold uppercase tracking-[0.28em] text-slate-700 sm:text-sm">
          Software Development &amp; Beyond.
        </p>
      </div>

      <style jsx>{`
        .classic-stage {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(55% 75% at 50% 45%, rgba(255, 255, 255, 0.96) 0%, transparent 72%),
            #fafafc;
        }

        .classic-dots {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
          background-size: 24px 24px;
          opacity: 0.45;
          -webkit-mask-image: radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%);
          mask-image: radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 100%);
          pointer-events: none;
        }

        .font-serifDisplay {
          font-family: var(--font-serif-cormorant), 'Cormorant Garamond', Georgia, serif;
        }

        .font-display {
          font-family: var(--font-display-space), 'Space Grotesk', sans-serif;
        }

        @keyframes riseIn {
          0% {
            transform: translateY(8px) scale(0.97);
          }
          100% {
            transform: translateY(0) scale(1);
          }
        }

        @keyframes inkSheen {
          0%,
          100% {
            background-position: 200% center;
          }
          50% {
            background-position: -50% center;
          }
        }

        .exp-char {
          display: inline-block;
          background: linear-gradient(110deg, #1c1917 35%, #6b7280 50%, #1c1917 65%);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation:
            riseIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both,
            inkSheen 6.5s ease-in-out infinite;
          transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .exp-char.is-dot {
          background: none;
          -webkit-background-clip: initial;
          background-clip: initial;
          color: #0d99ff;
          animation: riseIn 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes dotPulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.35);
            opacity: 0.6;
          }
        }

        .eyebrow-dot {
          animation: dotPulse 2.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
