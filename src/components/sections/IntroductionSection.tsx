'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';

interface IntroductionSectionProps {
  id?: string;
}

const ROLES = ['Development', 'Innovation & Design', 'AI Automation'] as const;

export function IntroductionSection({
  id = 'introduction-section',
}: IntroductionSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [hasPointer, setHasPointer] = useState<boolean>(false);

  const stageRef = useRef<HTMLElement | null>(null);
  const artRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const hoverTimerRef = useRef<number | null>(null);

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
          el.style.transform = `perspective(900px) rotateY(${currentTilt.current.y.toFixed(
            2
          )}deg) rotateX(${currentTilt.current.x.toFixed(2)}deg)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activateFrame = useCallback((idx: number, isUserAction = true) => {
    if (isUserAction) {
      setHasInteracted(true);
    }
    setActiveIndex(idx);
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
    hoverTimerRef.current = window.setTimeout(() => activateFrame(idx, true), 110);
  };

  const handleCardPointerMove = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    const art = artRefs.current[idx];
    if (art) {
      art.style.transition = 'opacity 1.1s ease';
      activeArtIdxRef.current = idx;
      targetTilt.current.y = nx * 5;
      targetTilt.current.x = -ny * 5;
    }
  };

  const handleCardPointerLeave = (idx: number) => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    const art = artRefs.current[idx];
    if (art) {
      art.style.transition =
        'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 1.1s ease';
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
    >
      {/* Cursor-Reactive Ambient Spotlight */}
      <div id="cursor-spotlight" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Top Editorial Header */}
        <div className="stagger-1 mb-8 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="h-px w-6 bg-slate-600" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-700">
                Portfolio
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0F172A]">
                {ROLES[activeIndex]}
              </span>
            </div>

            <h1 className="font-hero text-4xl font-extrabold tracking-[-0.035em] text-[#0F172A] sm:text-5xl lg:text-[3.85rem] lg:leading-[0.98]">
              Parampreet Singh<span className="text-[#0F172A]">.</span>
            </h1>

            <div className="mt-4 flex items-start gap-3 border-l-2 border-[#0F172A] pl-3.5">
              <p className="max-w-xl text-[15.5px] font-medium leading-relaxed text-slate-700">
                Building digital experiences, solving real problems, and exploring what’s next in technology.
              </p>
            </div>
          </div>

          {/* Right Header: My Digital World */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end">
            <div className="flex items-center gap-2.5">
              <span className="h-5 w-0.5 rounded-full bg-[#0F172A]" />
              <span className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0F172A]">
                My Digital World
              </span>
            </div>
          </div>
        </div>

        {/* 3-Card Bespoke Editorial Interactive Deck */}
        <div
          className={`stagger-2 figma-deck ${hasInteracted ? 'has-interacted' : ''}`}
          data-active={activeIndex}
        >
          {/* Card 01: Development */}
          <div
            className={`figma-card p-5 flex flex-col justify-between ${
              activeIndex === 0 ? 'is-active' : ''
            }`}
            data-index="0"
            onPointerEnter={() => handleCardPointerEnter(0)}
            onClick={() => activateFrame(0, true)}
            onPointerMove={(e) => handleCardPointerMove(0, e)}
            onPointerLeave={() => handleCardPointerLeave(0)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateFrame(0, true);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="Development"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wider text-[#0F172A]">01</span>
              <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-800">
                Full-Stack &amp; Systems
              </span>
            </div>

            <div
              ref={(el) => {
                artRefs.current[0] = el;
              }}
              className="art-layer my-3.5 flex flex-col md:flex-row flex-1 items-stretch gap-3 md:gap-4 overflow-visible md:overflow-hidden"
            >
              {/* Monochrome System Architecture Specimen */}
              <div className="card-visual relative flex flex-col justify-between rounded-xl border border-slate-300/90 bg-[#F8FAFC] p-3.5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-700">
                    SYS // ARCH
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-[#0F172A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0F172A]" />200 OK
                  </span>
                </div>

                <div className="my-auto space-y-2 py-2">
                  <div className="flex items-center justify-between rounded-lg border border-slate-300/80 bg-white px-2.5 py-1.5">
                    <span className="text-[11px] font-semibold text-[#0F172A]">Client UI</span>
                    <span className="text-[10.5px] font-medium text-slate-600">SSR / CSR</span>
                  </div>
                  <div className="mx-auto h-2 w-px bg-slate-400" />
                  <div className="flex items-center justify-between rounded-lg border border-[#0F172A]/30 bg-white px-2.5 py-1.5 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
                    <span className="text-[11px] font-bold text-[#0F172A]">API Layer</span>
                    <span className="text-[10.5px] font-semibold text-slate-700">18ms</span>
                  </div>
                  <div className="mx-auto h-2 w-px bg-slate-400" />
                  <div className="flex items-center justify-between rounded-lg border border-slate-300/80 bg-white px-2.5 py-1.5">
                    <span className="text-[11px] font-semibold text-[#0F172A]">Data Store</span>
                    <span className="text-[10.5px] font-medium text-slate-600">Indexed</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-[10.5px] font-medium text-slate-700">
                  <span>Type-Safe</span>
                  <span>Production</span>
                </div>
              </div>

              <div className="card-specs flex flex-1 flex-col justify-center gap-2.5 min-w-0">
                <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    Frontend &amp; UI
                  </div>
                  <div className="mt-0.5 text-[13px] font-semibold text-[#0F172A] truncate">
                    React, Next.js, TypeScript, Tailwind
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    Backend &amp; APIs
                  </div>
                  <div className="mt-0.5 text-[13px] font-semibold text-[#0F172A] truncate">
                    Node.js, Python, REST, Auth
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    Data &amp; Deployment
                  </div>
                  <div className="mt-0.5 text-[13px] font-semibold text-[#0F172A] truncate">
                    MongoDB, PostgreSQL, Docker
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="font-display text-[19px] font-extrabold uppercase tracking-tight text-[#0F172A]">
                Development
              </div>
              <div className="sub-caption mt-0.5 text-[13px] font-medium text-slate-700">
                Build • Develop • Deploy
              </div>
            </div>
          </div>

          {/* Card 02: Innovation & Design */}
          <div
            className={`figma-card p-5 flex flex-col justify-between ${
              activeIndex === 1 ? 'is-active' : ''
            }`}
            data-index="1"
            onPointerEnter={() => handleCardPointerEnter(1)}
            onClick={() => activateFrame(1, true)}
            onPointerMove={(e) => handleCardPointerMove(1, e)}
            onPointerLeave={() => handleCardPointerLeave(1)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateFrame(1, true);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="Innovation & Design"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wider text-slate-700">02</span>
              <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-800">
                UI/UX &amp; Product
              </span>
            </div>

            <div
              ref={(el) => {
                artRefs.current[1] = el;
              }}
              className="art-layer my-3.5 flex flex-col md:flex-row flex-1 items-stretch gap-3 md:gap-4 overflow-visible md:overflow-hidden"
            >
              {/* Swiss Editorial Typography & Grid Specimen */}
              <div className="card-visual relative flex flex-col justify-between rounded-xl border border-slate-300/90 bg-[#F8FAFC] p-3.5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-700">
                    GRID // 12
                  </span>
                  <span className="text-[10.5px] font-semibold text-slate-700">Scale 1.25</span>
                </div>

                <div className="my-auto py-2">
                  <div className="rounded-lg border border-slate-300/80 bg-white p-3">
                    <div className="flex items-baseline justify-between">
                      <span className="font-hero text-2xl font-extrabold tracking-tight text-[#0F172A] leading-none">
                        Aa
                      </span>
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider text-slate-700">
                        Display
                      </span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-4 gap-1">
                      <span className="h-1.5 rounded-full bg-[#0F172A]" />
                      <span className="h-1.5 rounded-full bg-slate-600" />
                      <span className="h-1.5 rounded-full bg-slate-400" />
                      <span className="h-1.5 rounded-full bg-slate-300" />
                    </div>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    <div className="rounded-md border border-slate-300/80 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0F172A]">
                      Tokens
                    </div>
                    <div className="rounded-md border border-slate-300/80 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-700">
                      Motion
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-[10.5px] font-medium text-slate-700">
                  <span>Editorial</span>
                  <span>Interactive</span>
                </div>
              </div>

              <div className="card-specs flex flex-1 flex-col justify-center gap-2.5 min-w-0">
                <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    Design Systems
                  </div>
                  <div className="mt-0.5 text-[13px] font-semibold text-[#0F172A] truncate">
                    Typography, Color Tokens, Grids
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    User Experience
                  </div>
                  <div className="mt-0.5 text-[13px] font-semibold text-[#0F172A] truncate">
                    Wireframes, Flows, Prototyping
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    Visual Craft
                  </div>
                  <div className="mt-0.5 text-[13px] font-semibold text-[#0F172A] truncate">
                    Responsive Web &amp; Motion UI
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="font-display text-[19px] font-extrabold uppercase tracking-tight text-[#0F172A]">
                Innovation
              </div>
              <div className="sub-caption mt-0.5 text-[13px] font-medium text-slate-700">
                Ideas • Solutions • Impact
              </div>
            </div>
          </div>

          {/* Card 03: AI Automation */}
          <div
            className={`figma-card p-5 flex flex-col justify-between ${
              activeIndex === 2 ? 'is-active' : ''
            }`}
            data-index="2"
            onPointerEnter={() => handleCardPointerEnter(2)}
            onClick={() => activateFrame(2, true)}
            onPointerMove={(e) => handleCardPointerMove(2, e)}
            onPointerLeave={() => handleCardPointerLeave(2)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                activateFrame(2, true);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label="AI Automation"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wider text-slate-700">03</span>
              <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-800">
                Agents &amp; Workflows
              </span>
            </div>

            <div
              ref={(el) => {
                artRefs.current[2] = el;
              }}
              className="art-layer my-3.5 flex flex-col md:flex-row flex-1 items-stretch gap-3 md:gap-4 overflow-visible md:overflow-hidden"
            >
              {/* Monochrome Logic & Workflow Pipeline Specimen */}
              <div className="card-visual relative flex flex-col justify-between rounded-xl border border-slate-300/90 bg-[#F8FAFC] p-3.5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-700">
                    FLOW // AI
                  </span>
                  <span className="text-[10.5px] font-semibold text-[#0F172A]">Active</span>
                </div>

                <div className="my-auto space-y-2 py-2">
                  <div className="flex items-center gap-2 rounded-lg border border-slate-300/80 bg-white px-2.5 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                    <span className="text-[11px] font-semibold text-slate-800">01. Context Input</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-[#0F172A]/30 bg-white px-2.5 py-1.5 shadow-[0_2px_8px_rgba(15,23,42,0.06)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0F172A]" />
                    <span className="text-[11px] font-bold text-[#0F172A]">02. Agent Logic</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-slate-300/80 bg-white px-2.5 py-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                    <span className="text-[11px] font-semibold text-slate-800">03. Verified Action</span>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-2 text-[10.5px] font-medium text-slate-700">
                  <span>RAG + Tools</span>
                  <span>Automated</span>
                </div>
              </div>

              <div className="card-specs flex flex-1 flex-col justify-center gap-2.5 min-w-0">
                <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    LLM Pipelines
                  </div>
                  <div className="mt-0.5 text-[13px] font-semibold text-[#0F172A] truncate">
                    Prompts, RAG, Context Retrieval
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    Workflow Agents
                  </div>
                  <div className="mt-0.5 text-[13px] font-semibold text-[#0F172A] truncate">
                    Tool Use, Triage &amp; Automation
                  </div>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50/90 px-3.5 py-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-700">
                    Applied AI
                  </div>
                  <div className="mt-0.5 text-[13px] font-semibold text-[#0F172A] truncate">
                    Smart APIs &amp; Product Integration
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="font-display text-[19px] font-extrabold uppercase tracking-tight text-[#0F172A]">
                AI Automation
              </div>
              <div className="sub-caption mt-0.5 text-[13px] font-medium text-slate-700">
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
          background-color: #ffffff;
        }

        #cursor-spotlight {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 2;
          opacity: 0;
          transition: opacity 0.35s ease;
          background: radial-gradient(
            420px 420px at var(--mx, 50%) var(--my, 50%),
            rgba(15, 23, 42, 0.035),
            transparent 70%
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
            height: 360px;
            gap: 1.25rem;
            grid-template-columns: 2.35fr 1fr 1fr;
            transition: grid-template-columns 1.45s cubic-bezier(0.22, 1, 0.36, 1);
            will-change: grid-template-columns;
          }
          .figma-deck[data-active='0'] {
            grid-template-columns: 2.35fr 1fr 1fr;
          }
          .figma-deck[data-active='1'] {
            grid-template-columns: 1fr 2.35fr 1fr;
          }
          .figma-deck[data-active='2'] {
            grid-template-columns: 1fr 1fr 2.35fr;
          }
          .figma-card {
            min-width: 0;
            height: 100%;
            contain: layout style;
          }
          .art-layer {
            position: relative;
          }
          .figma-card .card-visual {
            width: 100%;
            flex-shrink: 0;
            will-change: width;
          }
          .figma-card.is-active .card-visual {
            width: 12rem;
          }
          .figma-card .card-specs {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 13rem;
            right: 0;
            overflow: hidden;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1);
          }
          .figma-card.is-active .card-specs {
            opacity: 1;
            pointer-events: auto;
            transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.12s;
          }
        }
        @media (max-width: 767px) {
          .figma-deck {
            display: grid;
            gap: 1rem;
          }
          .figma-card {
            min-height: 170px;
          }
          .figma-card:not(.is-active) .card-specs {
            display: none;
          }
        }

        .figma-card {
          position: relative;
          border-radius: 1.25rem;
          background: #fafafa;
          border: 1px solid #cbd5e1;
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
          cursor: pointer;
          transition:
            border-color 1.1s ease,
            box-shadow 1.35s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 1.1s ease;
        }
        .figma-card:hover {
          background: #ffffff;
          border-color: #94a3b8;
          box-shadow: 0 12px 28px -14px rgba(15, 23, 42, 0.12);
        }
        .figma-card.is-active {
          background: #ffffff;
          border-color: #94a3b8;
          box-shadow:
            0 24px 48px -18px rgba(15, 23, 42, 0.14),
            0 4px 12px -2px rgba(15, 23, 42, 0.06);
        }

        .card-visual {
          transition: width 1.45s cubic-bezier(0.22, 1, 0.36, 1);
        }

        @keyframes specRiseSlow {
          0% {
            opacity: 0;
            transform: translate3d(0, 18px, 0);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        .figma-deck.has-interacted
          .figma-card[data-index='0'].is-active
          .card-specs
          > div {
          animation: specRiseSlow 1.25s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes specWipeSlow {
          0% {
            opacity: 0;
            clip-path: inset(0 100% 0 0);
            transform: translate3d(-14px, 0, 0);
          }
          100% {
            opacity: 1;
            clip-path: inset(0 0% 0 0);
            transform: translate3d(0, 0, 0);
          }
        }
        .figma-deck.has-interacted
          .figma-card[data-index='1'].is-active
          .card-specs
          > div {
          animation: specWipeSlow 1.35s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        @keyframes specFocusSlow {
          0% {
            opacity: 0;
            filter: blur(6px);
            transform: scale(0.97);
          }
          100% {
            opacity: 1;
            filter: blur(0);
            transform: scale(1);
          }
        }
        .figma-deck.has-interacted
          .figma-card[data-index='2'].is-active
          .card-specs
          > div {
          animation: specFocusSlow 1.4s cubic-bezier(0.16, 1, 0.3, 1) backwards;
        }

        .figma-deck.has-interacted
          .figma-card.is-active
          .card-specs
          > div:nth-child(1) {
          animation-delay: 200ms;
        }
        .figma-deck.has-interacted
          .figma-card.is-active
          .card-specs
          > div:nth-child(2) {
          animation-delay: 380ms;
        }
        .figma-deck.has-interacted
          .figma-card.is-active
          .card-specs
          > div:nth-child(3) {
          animation-delay: 560ms;
        }

        .art-layer {
          transition:
            transform 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 1.1s ease;
          transform-style: preserve-3d;
        }
        .figma-card:not(.is-active) .art-layer {
          opacity: 0.96;
        }
        .figma-card.is-active .art-layer {
          opacity: 1;
        }

        .sub-caption {
          transition:
            opacity 0.9s ease,
            transform 1.1s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .figma-card:not(.is-active) .sub-caption {
          opacity: 0.92;
        }
        .figma-card.is-active .sub-caption {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}
