'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';

interface IntroductionSectionProps {
  id?: string;
}

const SWATCHES = [
  { label: 'Blue accent', accent: '#0D99FF', soft: 'rgba(13, 153, 255, 0.16)' },
  { label: 'Purple accent', accent: '#9747FF', soft: 'rgba(151, 71, 255, 0.16)' },
  { label: 'Green accent', accent: '#14AE5C', soft: 'rgba(20, 174, 92, 0.16)' },
  { label: 'Ink accent', accent: '#0F172A', soft: 'rgba(15, 23, 42, 0.14)' },
] as const;

const ROLES = ['Development', 'Innovation & Design', 'AI Automation'] as const;

export function IntroductionSection({
  id = 'introduction-section',
}: IntroductionSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [accent, setAccent] = useState<string>('#0F172A');
  const [softAccent, setSoftAccent] = useState<string>('rgba(15, 23, 42, 0.12)');
  const [hasPointer, setHasPointer] = useState<boolean>(false);

  const stageRef = useRef<HTMLElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const artRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const hoverTimerRef = useRef<number | null>(null);

  // Smooth cursor spotlight + 3D tilt refs
  const targetSpot = useRef({ x: 50, y: 50 });
  const currentSpot = useRef({ x: 50, y: 50 });
  const activeArtIdxRef = useRef<number | null>(null);
  const targetTilt = useRef({ x: 0, y: 0 });
  const currentTilt = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let rafId: number;
    const tick = () => {
      currentSpot.current.x += (targetSpot.current.x - currentSpot.current.x) * 0.14;
      currentSpot.current.y += (targetSpot.current.y - currentSpot.current.y) * 0.14;

      if (stageRef.current) {
        stageRef.current.style.setProperty('--mx', `${currentSpot.current.x.toFixed(2)}%`);
        stageRef.current.style.setProperty('--my', `${currentSpot.current.y.toFixed(2)}%`);
      }

      currentTilt.current.x += (targetTilt.current.x - currentTilt.current.x) * 0.14;
      currentTilt.current.y += (targetTilt.current.y - currentTilt.current.y) * 0.14;

      if (activeArtIdxRef.current !== null) {
        const el = artRefs.current[activeArtIdxRef.current];
        if (el) {
          el.style.transform = `perspective(800px) rotateY(${currentTilt.current.y.toFixed(
            2
          )}deg) rotateX(${currentTilt.current.x.toFixed(2)}deg) scale(1.015)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activateFrame = useCallback((idx: number) => {
    setActiveIndex(idx);
    setAccent('#0F172A');
    setSoftAccent('rgba(15, 23, 42, 0.12)');
  }, []);

  const handleStagePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    setHasPointer(true);
    targetSpot.current.x = (cx / rect.width) * 100;
    targetSpot.current.y = (cy / rect.height) * 100;
  };

  const handleCardPointerEnter = (idx: number) => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => activateFrame(idx), 75);
  };

  const handleCardPointerMove = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    const art = artRefs.current[idx];
    if (art) {
      art.style.transition = 'opacity 0.35s ease';
      activeArtIdxRef.current = idx;
      targetTilt.current.y = nx * 8;
      targetTilt.current.x = -ny * 8;
    }
  };

  const handleCardPointerLeave = (idx: number) => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    const art = artRefs.current[idx];
    if (art) {
      art.style.transition =
        'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease';
      art.style.transform = '';
    }
    if (activeArtIdxRef.current === idx) {
      activeArtIdxRef.current = null;
      targetTilt.current.x = 0;
      targetTilt.current.y = 0;
    }
  };

  return (
    <section
      ref={stageRef}
      id={id}
      onPointerMove={handleStagePointerMove}
      onPointerLeave={() => setHasPointer(false)}
      className={`figma-canvas w-full px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 ${
        hasPointer ? 'has-pointer' : ''
      }`}
      style={
        {
          '--active-accent': accent,
          '--active-soft': softAccent,
        } as React.CSSProperties
      }
    >
      {/* Subtle Architectural Warm Ivory Curve */}
      <svg
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-50 scale-[1.01]"
      >
        <defs>
          <linearGradient id="introIvoryBase" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF8F4" />
            <stop offset="50%" stopColor="#F4EFE6" />
            <stop offset="100%" stopColor="#ECE6DA" />
          </linearGradient>
          <linearGradient id="introIvoryArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E9DFCF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#F5F0E7" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <rect width="1440" height="720" fill="url(#introIvoryBase)" />
        <path
          d="M-120 720 C 240 320, 720 180, 1560 360 L 1560 720 Z"
          fill="url(#introIvoryArc)"
        />
      </svg>

      {/* Soft Ivory Readability Veil */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(900px 520px at 36% 24%, rgba(255, 255, 255, 0.78), rgba(250, 248, 244, 0.46) 68%, rgba(244, 246, 250, 0.56) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Cursor-Reactive Ambient Spotlight */}
      <div ref={spotlightRef} id="cursor-spotlight" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Top Editorial Header */}
        <div className="stagger-1 mb-8 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="h-px w-6 bg-slate-400" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                Portfolio
              </span>
              <span className="text-slate-300">•</span>
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors"
                style={{ color: accent }}
              >
                {ROLES[activeIndex]}
              </span>
            </div>

            <h1 className="font-hero text-4xl font-extrabold tracking-[-0.035em] text-[#0F172A] sm:text-5xl lg:text-[3.85rem] lg:leading-[0.98]">
              Parampreet Singh<span style={{ color: accent }}>.</span>
            </h1>

            <div
              className="mt-4 flex items-start gap-3 border-l-2 pl-3.5 transition-colors"
              style={{ borderColor: accent }}
            >
              <p className="max-w-lg text-[15px] leading-relaxed text-slate-600">
                Building digital experiences, solving real problems, and exploring what’s next in technology.
              </p>
            </div>
          </div>

          {/* Right Header: My Digital World + Live Canvas Theme Swatches */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="h-5 w-0.5 rounded-full transition-colors"
                style={{ backgroundColor: accent }}
              />
              <span className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0F172A]">
                My Digital <span style={{ color: accent }}>World</span>
              </span>
            </div>

            {/* Interactive Accent Theme Picker */}
            <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3 py-1.5 shadow-sm backdrop-blur-sm">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Theme
              </span>
              {SWATCHES.map((s) => {
                const isSelected = accent.toLowerCase() === s.accent.toLowerCase();
                return (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => {
                      setAccent(s.accent);
                      setSoftAccent(s.soft);
                    }}
                    className={`h-4 w-4 rounded-full transition hover:scale-110 cursor-pointer ${
                      isSelected ? 'ring-2 ring-offset-1' : ''
                    }`}
                    style={{
                      backgroundColor: s.accent,
                      ...(isSelected ? ({ '--tw-ring-color': s.accent } as React.CSSProperties) : {}),
                    }}
                    aria-label={s.label}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-Frame Cursor-Interactive Figma Deck */}
        <div className="stagger-2 figma-deck" data-active={activeIndex}>
          {/* Frame 01: Development */}
          <div
            className={`figma-card p-5 flex flex-col justify-between ${
              activeIndex === 0 ? 'is-active' : ''
            }`}
            onPointerEnter={() => handleCardPointerEnter(0)}
            onClick={() => activateFrame(0)}
            onPointerMove={(e) => handleCardPointerMove(0, e)}
            onPointerLeave={() => handleCardPointerLeave(0)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateFrame(0);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="Development"
          >
            <span className="handle handle-tl" />
            <span className="handle handle-tr" />
            <span className="handle handle-bl" />
            <span className="handle handle-br" />

            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#0D99FF]">Frame 01</span>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-medium text-slate-500">
                Build · Develop · Deploy
              </span>
            </div>

            <div
              ref={(el) => {
                artRefs.current[0] = el;
              }}
              className="art-layer relative my-3 flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/40 p-4 shadow-inner"
            >
              <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 360 180" fill="none">
                <path d="M88 90 C 132 90, 132 48, 176 48" stroke="#0D99FF" strokeWidth="1.8" className="flow-line" />
                <path d="M88 90 C 132 90, 132 132, 176 132" stroke="#9747FF" strokeWidth="1.8" className="flow-line" />
                <path d="M252 48 C 282 48, 282 90, 306 90" stroke="#14AE5C" strokeWidth="1.8" className="flow-line" />
                <path d="M252 132 C 282 132, 282 90, 306 90" stroke="#14AE5C" strokeWidth="1.8" className="flow-line" />
                <circle r="3.5" fill="#0D99FF">
                  <animateMotion dur="2.2s" repeatCount="indefinite" path="M88 90 C 132 90, 132 48, 176 48" />
                </circle>
                <circle r="3.5" fill="#9747FF">
                  <animateMotion dur="2.6s" repeatCount="indefinite" path="M88 90 C 132 90, 132 132, 176 132" />
                </circle>
              </svg>

              <div className="relative z-10 flex w-full max-w-[310px] items-center justify-between gap-2">
                <div className="float-node rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#0D99FF]" />
                    <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500">Client</span>
                  </div>
                  <div className="mt-2 space-y-1">
                    <div className="h-1.5 w-11 rounded-full bg-slate-200" />
                    <div className="h-1.5 w-8 rounded-full bg-slate-100" />
                  </div>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="rounded-xl border border-[#0D99FF]/40 bg-white px-3.5 py-2 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#0D99FF]" />
                        <span className="text-[10px] font-semibold text-[#0F172A]">Engine</span>
                      </div>
                      <div className="flex h-3 items-end gap-0.5">
                        <span className="eq-bar w-1 h-2 rounded-full bg-[#0D99FF]" />
                        <span className="eq-bar w-1 h-3 rounded-full bg-[#0D99FF]" style={{ animationDelay: '0.2s' }} />
                        <span className="eq-bar w-1 h-1.5 rounded-full bg-[#0D99FF]" style={{ animationDelay: '0.4s' }} />
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl border border-purple-300/60 bg-white px-3.5 py-2 shadow-sm">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#9747FF]" />
                        <span className="text-[10px] font-semibold text-[#0F172A]">Data</span>
                      </div>
                      <div className="flex h-3 items-end gap-0.5">
                        <span className="eq-bar w-1 h-1.5 rounded-full bg-[#9747FF]" style={{ animationDelay: '0.1s' }} />
                        <span className="eq-bar w-1 h-3 rounded-full bg-[#9747FF]" style={{ animationDelay: '0.35s' }} />
                        <span className="eq-bar w-1 h-2 rounded-full bg-[#9747FF]" style={{ animationDelay: '0.55s' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="float-node rounded-xl border border-emerald-300/80 bg-emerald-50/90 px-3 py-2.5 shadow-sm" style={{ animationDelay: '0.5s' }}>
                  <div className="flex flex-col items-center gap-1">
                    <span className="block h-3 w-3 rounded-full bg-[#14AE5C] ring-4 ring-emerald-200/70" />
                    <span className="text-[9px] font-semibold text-emerald-700">Live</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="font-display text-xl font-bold uppercase tracking-tight text-[#0F172A]">
                Development
              </div>
              <div className="sub-caption mt-0.5 text-xs text-[#64748B]">
                Build • Develop • Deploy
              </div>
            </div>
          </div>

          {/* Frame 02: Innovation */}
          <div
            className={`figma-card p-5 flex flex-col justify-between ${
              activeIndex === 1 ? 'is-active' : ''
            }`}
            onPointerEnter={() => handleCardPointerEnter(1)}
            onClick={() => activateFrame(1)}
            onPointerMove={(e) => handleCardPointerMove(1, e)}
            onPointerLeave={() => handleCardPointerLeave(1)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateFrame(1);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="Innovation"
          >
            <span className="handle handle-tl" />
            <span className="handle handle-tr" />
            <span className="handle handle-bl" />
            <span className="handle handle-br" />

            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#9747FF]">Frame 02</span>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-medium text-slate-500">
                Ideas · Impact
              </span>
            </div>

            <div
              ref={(el) => {
                artRefs.current[1] = el;
              }}
              className="art-layer relative my-3 flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/40 p-4 shadow-inner"
            >
              <div className="smart-guide pointer-events-none absolute inset-y-3 left-1/2 w-px border-l border-dashed border-rose-400/65" />
              <div className="smart-guide pointer-events-none absolute inset-x-4 top-1/2 h-px border-t border-dashed border-rose-400/45" />
              <span className="smart-guide pointer-events-none absolute top-3 left-1/2 -translate-x-1/2 rounded bg-rose-500 px-1.5 py-0.5 text-[9px] font-semibold text-white">
                16
              </span>

              <div className="float-node relative z-10 w-full max-w-[250px] space-y-2.5">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 shadow-sm">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[9px] font-semibold text-slate-400">Auto Layout</span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 rounded-lg border border-[#9747FF]/40 bg-white p-2.5 shadow-sm">
                    <div className="flex items-baseline justify-between">
                      <span className="font-display text-base font-bold text-[#0F172A]">Aa</span>
                      <span className="text-[9px] font-medium text-[#9747FF]">Display</span>
                    </div>
                    <div className="mt-2 h-1.5 w-14 rounded-full bg-purple-200" />
                    <div className="mt-1 h-1.5 w-10 rounded-full bg-slate-100" />
                  </div>
                  <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-2 shadow-sm">
                    <span className="h-2.5 w-full rounded bg-[#0D99FF]" />
                    <span className="h-2.5 w-full rounded bg-[#9747FF]" />
                    <span className="h-2.5 w-full rounded bg-[#14AE5C]" />
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-1.5 shadow-sm">
                  <span className="text-[9px] font-medium text-slate-500">Prototype</span>
                  <span className="flex h-4 w-7 items-center rounded-full bg-[#9747FF] p-0.5">
                    <span className="ml-auto h-3 w-3 rounded-full bg-white shadow" />
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className="font-display text-xl font-bold uppercase tracking-tight text-[#0F172A]">
                Innovation
              </div>
              <div className="sub-caption mt-0.5 text-xs text-[#64748B]">
                Ideas • Solutions • Impact
              </div>
            </div>
          </div>

          {/* Frame 03: AI Automation */}
          <div
            className={`figma-card p-5 flex flex-col justify-between ${
              activeIndex === 2 ? 'is-active' : ''
            }`}
            onPointerEnter={() => handleCardPointerEnter(2)}
            onClick={() => activateFrame(2)}
            onPointerMove={(e) => handleCardPointerMove(2, e)}
            onPointerLeave={() => handleCardPointerLeave(2)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateFrame(2);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="AI Automation"
          >
            <span className="handle handle-tl" />
            <span className="handle handle-tr" />
            <span className="handle handle-bl" />
            <span className="handle handle-br" />

            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[#14AE5C]">Frame 03</span>
              <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-medium text-slate-500">
                AI · Create
              </span>
            </div>

            <div
              ref={(el) => {
                artRefs.current[2] = el;
              }}
              className="art-layer relative my-3 flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/40 p-4 shadow-inner"
            >
              <svg className="absolute inset-0 h-full w-full pointer-events-none" viewBox="0 0 320 170" fill="none">
                <path d="M58 85 L 132 85" stroke="#14AE5C" strokeWidth="1.8" className="flow-line" />
                <path d="M188 85 C 222 85, 222 50, 260 50" stroke="#0D99FF" strokeWidth="1.8" className="flow-line" />
                <path d="M188 85 C 222 85, 222 120, 260 120" stroke="#14AE5C" strokeWidth="1.8" className="flow-line" />
                <circle r="3" fill="#14AE5C">
                  <animateMotion dur="1.8s" repeatCount="indefinite" path="M58 85 L 132 85" />
                </circle>
                <circle r="3" fill="#0D99FF">
                  <animateMotion dur="2.1s" repeatCount="indefinite" path="M188 85 C 222 85, 222 50, 260 50" />
                </circle>
              </svg>

              <div className="relative z-10 flex w-full max-w-[270px] items-center justify-between">
                <div className="float-node flex flex-col items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-2 shadow-sm">
                  <span className="h-3 w-3 rounded-full bg-amber-400 ring-4 ring-amber-100" />
                  <span className="text-[9px] font-semibold text-slate-500">Trigger</span>
                </div>

                <div className="relative flex h-16 w-16 items-center justify-center">
                  <div className="ai-orbit absolute inset-0 rounded-2xl border border-dashed border-[#14AE5C]/60" />
                  <div className="relative flex h-13 w-13 items-center justify-center rounded-2xl border-2 border-[#14AE5C]/70 bg-emerald-50 p-3 shadow-md">
                    <svg className="h-6 w-6 text-[#14AE5C]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>

                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-2.5 py-1.5 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-[#0D99FF]" />
                    <span className="text-[9px] font-semibold text-[#0F172A]">Action</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white px-2.5 py-1.5 shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-[#14AE5C]" />
                    <span className="text-[9px] font-semibold text-[#0F172A]">Sync</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="font-display text-xl font-bold uppercase tracking-tight text-[#0F172A]">
                AI Automation
              </div>
              <div className="sub-caption mt-0.5 text-xs text-[#64748B]">
                Explore • Integrate • Create
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .figma-canvas {
          position: relative;
          overflow: hidden;
          background-color: #faf8f4;
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.9),
            inset 0 0 110px rgba(15, 23, 42, 0.035);
        }

        #cursor-spotlight {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 2;
          opacity: 0;
          transition: opacity 0.35s ease;
          background: radial-gradient(
            460px 460px at var(--mx, 50%) var(--my, 50%),
            var(--active-soft, rgba(13, 153, 255, 0.14)),
            rgba(255, 255, 255, 0.22) 38%,
            transparent 72%
          );
        }
        .figma-canvas.has-pointer #cursor-spotlight {
          opacity: 1;
        }

        @keyframes fadeUpIn {
          from {
            transform: translateY(8px);
          }
          to {
            transform: translateY(0);
          }
        }
        .stagger-1 {
          animation: fadeUpIn 0.3s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .stagger-2 {
          animation: fadeUpIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @media (min-width: 768px) {
          .figma-deck {
            display: grid;
            width: 100%;
            height: 370px;
            gap: 1.25rem;
            grid-template-columns: 2.45fr 1fr 1fr;
            transition: grid-template-columns 0.55s cubic-bezier(0.22, 1, 0.36, 1);
          }
          .figma-deck[data-active='0'] {
            grid-template-columns: 2.45fr 1fr 1fr;
          }
          .figma-deck[data-active='1'] {
            grid-template-columns: 1fr 2.45fr 1fr;
          }
          .figma-deck[data-active='2'] {
            grid-template-columns: 1fr 1fr 2.45fr;
          }
          .figma-card {
            min-width: 0;
            height: 100%;
          }
        }
        @media (max-width: 767px) {
          .figma-deck {
            display: grid;
            gap: 1rem;
          }
          .figma-card {
            height: 165px;
            transition: height 0.5s cubic-bezier(0.22, 1, 0.36, 1);
          }
          .figma-card.is-active {
            height: 260px;
          }
        }

        .figma-card {
          position: relative;
          border-radius: 1.25rem;
          background: #ffffff;
          border: 1.5px solid #e5e5e5;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
          cursor: pointer;
          transition:
            border-color 0.25s ease,
            box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.25s ease;
        }
        .figma-card:hover {
          background: #ffffff;
          border-color: #b3b3b3;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        }
        .figma-card.is-active {
          background: #ffffff;
          border-color: var(--active-accent);
          box-shadow:
            0 22px 48px -16px var(--active-soft),
            0 4px 12px -2px rgba(15, 23, 42, 0.06);
        }

        .handle {
          position: absolute;
          width: 9px;
          height: 9px;
          background: #ffffff;
          border: 1.5px solid var(--active-accent);
          border-radius: 2px;
          opacity: 0;
          transform: scale(0.5);
          transition:
            opacity 0.22s ease,
            transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.25s ease;
          z-index: 20;
          pointer-events: none;
        }
        .figma-card.is-active .handle {
          opacity: 1;
          transform: scale(1);
        }
        .handle-tl {
          top: -4.5px;
          left: -4.5px;
        }
        .handle-tr {
          top: -4.5px;
          right: -4.5px;
        }
        .handle-bl {
          bottom: -4.5px;
          left: -4.5px;
        }
        .handle-br {
          bottom: -4.5px;
          right: -4.5px;
        }

        .art-layer {
          transition:
            transform 0.22s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.35s ease;
          transform-style: preserve-3d;
        }
        .figma-card:not(.is-active) .art-layer {
          opacity: 0.72;
          transform: scale(0.94);
        }
        .figma-card.is-active .art-layer {
          opacity: 1;
        }

        .sub-caption {
          transition:
            opacity 0.3s ease,
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .figma-card:not(.is-active) .sub-caption {
          opacity: 0;
          transform: translateY(6px);
        }
        .figma-card.is-active .sub-caption {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes dashFlow {
          to {
            stroke-dashoffset: -28;
          }
        }
        .flow-line {
          stroke-dasharray: 6 8;
          animation: dashFlow 1.5s linear infinite;
        }

        @keyframes guideFade {
          0%,
          100% {
            opacity: 0.35;
          }
          50% {
            opacity: 0.9;
          }
        }
        .figma-card.is-active .smart-guide {
          animation: guideFade 2.4s ease-in-out infinite;
        }

        @keyframes eqBar {
          0%,
          100% {
            transform: scaleY(0.45);
          }
          50% {
            transform: scaleY(1);
          }
        }
        .figma-card.is-active .eq-bar {
          transform-origin: bottom;
          animation: eqBar 1.3s ease-in-out infinite;
        }

        @keyframes orbitSpin {
          to {
            transform: rotate(360deg);
          }
        }
        .figma-card.is-active .ai-orbit {
          animation: orbitSpin 8s linear infinite;
        }

        @keyframes nodeFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        .figma-card.is-active .float-node {
          animation: nodeFloat 3.2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
