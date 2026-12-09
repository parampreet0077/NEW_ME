'use client';

import React, { useState, useRef, MouseEvent } from 'react';

interface CertificatesIntroProps {
  onScrollClick?: () => void;
}

const TITLE_TEXT = 'CERTIFICATES.';

export function CertificatesIntro({ onScrollClick }: CertificatesIntroProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [magneticOffset, setMagneticOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const magneticZoneRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = () => {
    if (onScrollClick) {
      onScrollClick();
    } else {
      const showcase = document.getElementById('certificates-showcase');
      if (showcase) {
        showcase.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!magneticZoneRef.current) return;
    const rect = magneticZoneRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    setMagneticOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setMagneticOffset({ x: 0, y: 0 });
  };

  const getCharTransform = (idx: number) => {
    if (hoveredIdx === null) return 'translateY(0) scale(1)';
    const dist = Math.abs(idx - hoveredIdx);
    if (dist === 0) return 'translateY(-6px) scale(1.1)';
    if (dist === 1) return 'translateY(-3px) scale(1.04)';
    return 'translateY(0) scale(1)';
  };

  return (
    <section className="figma-canvas-bg w-full border-y border-slate-200/70 px-6 py-11 text-center sm:px-12 sm:py-12 select-none">
      <div className="figma-dots" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Monumental Serif Heading with Editorial Sheen & Interactive Tilt */}
        <h1
          id="cert-heading"
          className="cert-title-wrap font-serifDisplay text-[8.2vw] min-[420px]:text-4xl sm:text-7xl lg:text-[78px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#1E1E1E] leading-none whitespace-nowrap"
          aria-label="Certificates."
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {TITLE_TEXT.split('').map((ch, idx) => {
            const isDot = ch === '.';
            return (
              <span
                key={idx}
                className={`cert-char ${isDot ? 'is-dot' : ''}`}
                data-idx={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                style={{
                  animationDelay: `${idx * 28}ms, ${idx * 120}ms`,
                  transform: getCharTransform(idx),
                }}
              >
                {ch}
              </span>
            );
          })}
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-4 max-w-lg text-pretty text-[15px] leading-relaxed text-[#5A5F69] sm:text-base">
          Explore my certifications and discover the learning behind my work.
        </p>

        {/* Flanking Hairlines + Animated Orbital Scroll Arrow Button */}
        <div className="scroll-wrap mx-auto mt-6 flex max-w-md items-center justify-center gap-5">
          <span className="flank-line h-px flex-1 bg-slate-200" />

          <div
            ref={magneticZoneRef}
            id="magnetic-zone"
            className="scroll-btn-shell"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <span className="pulse-ring" aria-hidden="true" />
            <svg className="orbit-svg" viewBox="0 0 68 68" fill="none" aria-hidden="true">
              <circle cx="34" cy="34" r="32" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 5" />
              <circle cx="34" cy="2" r="2.2" fill="#0D99FF" />
            </svg>
            <button
              id="scroll-cta"
              type="button"
              onClick={handleScroll}
              className="scroll-btn"
              style={{
                transform: `translate(${magneticOffset.x}px, ${magneticOffset.y}px)`,
              }}
              aria-label="Scroll to explore certifications"
            >
              <svg className="arrow-animated" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5V15.5M10 15.5L5 10.5M10 15.5L15 10.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <span className="flank-line h-px flex-1 bg-slate-200" />
        </div>

        <span className="mt-2.5 block font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-slate-500">
          Scroll to Explore
        </span>
      </div>

      <style jsx>{`
        .figma-canvas-bg {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(42% 65% at 15% 20%, rgba(13, 153, 255, 0.065) 0%, transparent 70%),
            radial-gradient(40% 65% at 85% 25%, rgba(151, 71, 255, 0.055) 0%, transparent 70%),
            radial-gradient(45% 60% at 50% 95%, rgba(20, 174, 92, 0.045) 0%, transparent 70%),
            #fcfcfd;
        }

        .figma-dots {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
          background-size: 22px 22px;
          opacity: 0.55;
          -webkit-mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, #000 40%, transparent 100%);
          mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, #000 40%, transparent 100%);
          pointer-events: none;
        }

        .font-serifDisplay {
          font-family: var(--font-serif-cormorant), 'Cormorant Garamond', Georgia, serif;
        }

        @keyframes letterRise {
          0% {
            transform: translateY(10px) scale(0.97);
          }
          100% {
            transform: translateY(0) scale(1);
          }
        }

        @keyframes titleSheen {
          0%,
          100% {
            background-position: 200% center;
          }
          50% {
            background-position: -50% center;
          }
        }

        .cert-title-wrap {
          position: relative;
          display: inline-block;
          cursor: default;
          user-select: none;
        }

        .cert-title-wrap::after {
          content: '';
          position: absolute;
          left: 8%;
          right: 8%;
          bottom: -8px;
          height: 1.5px;
          background: linear-gradient(90deg, transparent, #0d99ff 30%, #9747ff 50%, #0d99ff 70%, transparent);
          transform: scaleX(0);
          transform-origin: center;
          transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .cert-title-wrap:hover::after {
          transform: scaleX(1);
        }

        .cert-char {
          display: inline-block;
          background: linear-gradient(110deg, #1e1e1e 35%, #64748b 50%, #1e1e1e 65%);
          background-size: 250% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation:
            letterRise 0.42s cubic-bezier(0.22, 1, 0.36, 1) both,
            titleSheen 6s ease-in-out infinite;
          transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }

        .cert-char.is-dot {
          background: none;
          -webkit-background-clip: initial;
          background-clip: initial;
          color: #0d99ff;
          animation: letterRise 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes spinOrbit {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes arrowGlide {
          0% {
            transform: translateY(-4px);
            opacity: 0;
          }
          30% {
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: translateY(5px);
            opacity: 0;
          }
        }

        @keyframes pulseRing {
          0% {
            transform: scale(0.95);
            opacity: 0.45;
          }
          70% {
            transform: scale(1.3);
            opacity: 0;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }

        .scroll-btn-shell {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 68px;
          height: 68px;
        }

        .orbit-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          animation: spinOrbit 14s linear infinite;
          pointer-events: none;
        }

        .scroll-btn-shell:hover .orbit-svg {
          animation-duration: 5s;
        }

        .pulse-ring {
          position: absolute;
          inset: 8px;
          border-radius: 9999px;
          border: 1px solid rgba(13, 153, 255, 0.45);
          animation: pulseRing 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
          pointer-events: none;
        }

        .scroll-btn {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border-radius: 9999px;
          border: 1px solid rgba(13, 153, 255, 0.35);
          background: #ffffff;
          color: #0d99ff;
          cursor: pointer;
          overflow: hidden;
          box-shadow: 0 6px 18px -6px rgba(13, 153, 255, 0.25);
          transition:
            background-color 0.28s ease,
            border-color 0.28s ease,
            color 0.28s ease,
            transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.28s ease;
        }

        .scroll-btn:hover {
          background: #0d99ff;
          border-color: #0d99ff;
          color: #ffffff;
          box-shadow: 0 10px 24px -6px rgba(13, 153, 255, 0.45);
        }

        .arrow-animated {
          animation: arrowGlide 1.8s cubic-bezier(0.45, 0, 0.55, 1) infinite;
        }
        .scroll-btn:hover .arrow-animated {
          animation-duration: 1.1s;
        }

        .flank-line {
          transform-origin: center;
          transition:
            transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.35s ease;
        }
        .scroll-wrap:hover .flank-line {
          transform: scaleX(1.1);
          background-color: rgba(13, 153, 255, 0.3);
        }
      `}</style>
    </section>
  );
}
