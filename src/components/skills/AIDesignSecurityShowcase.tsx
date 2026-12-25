'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';

type DisciplineKey = 'ai' | 'design' | 'security';

interface ToolItem {
  code: string;
  name: string;
  role: string;
}

interface ToolGroup {
  label: string;
  items: ToolItem[];
}

interface DisciplineData {
  key: DisciplineKey;
  number: string;
  title: string;
  tabCount: string;
  tabDesc: string;
  kicker: string;
  stageTitle: string;
  pill: string;
  dotColor: string;
  groups: ToolGroup[];
}

const DISCIPLINES: DisciplineData[] = [
  {
    key: 'ai',
    number: '02',
    title: 'AI & Automation',
    tabCount: '7 Tools',
    tabDesc: 'Autonomous workflows, model APIs, and zero-touch data pipelines.',
    kicker: '02 // AI & Automation',
    stageTitle: 'Autonomous Pipeline Graph',
    pill: '7 Core Capabilities',
    dotColor: '#00D084',
    groups: [
      {
        label: '01 AI Integration',
        items: [
          { code: 'PY', name: 'Python', role: 'Core Runtime' },
          { code: 'OA', name: 'OpenAI', role: 'Model API' },
          { code: 'LM', name: 'LLM Integration', role: 'Agent Logic' },
          { code: 'AP', name: 'API Integration', role: 'REST / JSON' },
        ],
      },
      {
        label: '02 Workflow Automation',
        items: [
          { code: 'WH', name: 'Webhook Routing', role: 'Event Triggers' },
          { code: 'N8', name: 'n8n', role: 'Orchestration' },
          { code: 'PL', name: 'Automated Pipelines', role: 'Zero-Touch Ops' },
        ],
      },
    ],
  },
  {
    key: 'design',
    number: '03',
    title: 'Design & Creative',
    tabCount: '4 Tools',
    tabDesc: 'Intuitive interfaces, Figma systems, and precision vector craft.',
    kicker: '03 // Design & Creative Tools',
    stageTitle: 'Interactive Vector Studio',
    pill: '4 Design Tools',
    dotColor: '#38BDF8',
    groups: [
      {
        label: '01 Frontend UI',
        items: [
          { code: 'WF', name: 'Wireframing', role: 'Information Flow' },
          { code: 'FG', name: 'Figma', role: 'Design Systems' },
        ],
      },
      {
        label: '02 Graphic Design',
        items: [
          { code: 'UI', name: 'Figma', role: 'Prototyping' },
          { code: 'PS', name: 'Adobe Photoshop', role: 'Raster & Retouch' },
          { code: 'AI', name: 'Adobe Illustrator', role: 'Vector Craft' },
        ],
      },
    ],
  },
  {
    key: 'security',
    number: '04',
    title: 'Cybersecurity',
    tabCount: '8 Tools',
    tabDesc: 'Application security, vulnerability discovery, and network auditing.',
    kicker: '04 // Cybersecurity',
    stageTitle: 'Network & App Security Radar',
    pill: '8 Security Tools',
    dotColor: '#F59E0B',
    groups: [
      {
        label: '01 Security Tools',
        items: [
          { code: 'BP', name: 'Burp Suite', role: 'Web Proxy' },
          { code: 'LX', name: 'Linux', role: 'System CLI' },
          { code: 'KL', name: 'Kali Linux', role: 'Audit Suite' },
          { code: 'NM', name: 'Nmap', role: 'Port Recon' },
          { code: 'WS', name: 'Wireshark', role: 'Packet Trace' },
        ],
      },
      {
        label: '02 Core Disciplines',
        items: [
          { code: 'WB', name: 'Web Security', role: 'OWASP Audits' },
          { code: 'NW', name: 'Network Security', role: 'Traffic Defense' },
          { code: 'SA', name: 'Security Analysis', role: 'Threat Triage' },
        ],
      },
    ],
  },
];

const ORDER: Record<DisciplineKey, number> = {
  ai: 0,
  design: 1,
  security: 2,
};

export default function AIDesignSecurityShowcase() {
  const [activeKey, setActiveKey] = useState<DisciplineKey>('ai');
  const [prevKey, setPrevKey] = useState<DisciplineKey | null>(null);
  const [hoveredTool, setHoveredTool] = useState<{ name: string; role: string } | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ height: number; transform: string; opacity: number }>({
    height: 0,
    transform: 'translate3d(6px, 0px, 0)',
    opacity: 0,
  });
  const [titleKey, setTitleKey] = useState<number>(0);

  const railRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<DisciplineKey, HTMLButtonElement | null>>({
    ai: null,
    design: null,
    security: null,
  });

  const activeData = DISCIPLINES.find((d) => d.key === activeKey) || DISCIPLINES[0];

  const updateIndicator = useCallback((key: DisciplineKey) => {
    const el = tabRefs.current[key];
    if (!el) return;
    const xOffset = typeof window !== 'undefined' && window.innerWidth < 640 ? 0 : 6;
    setIndicatorStyle({
      height: el.offsetHeight,
      transform: `translate3d(${xOffset}px, ${el.offsetTop}px, 0)`,
      opacity: 1,
    });
  }, []);

  const handleSelect = (key: DisciplineKey) => {
    if (key === activeKey) return;
    setPrevKey(activeKey);
    setActiveKey(key);
    setTitleKey((prev) => prev + 1);
    setHoveredTool(null);
  };

  useEffect(() => {
    updateIndicator(activeKey);
  }, [activeKey, updateIndicator]);

  useEffect(() => {
    const handleResize = () => updateIndicator(activeKey);
    window.addEventListener('resize', handleResize);

    if (typeof ResizeObserver !== 'undefined' && railRef.current) {
      const ro = new ResizeObserver(() => updateIndicator(activeKey));
      ro.observe(railRef.current);
      return () => {
        window.removeEventListener('resize', handleResize);
        ro.disconnect();
      };
    }

    return () => window.removeEventListener('resize', handleResize);
  }, [activeKey, updateIndicator]);

  const getPanelClass = (key: DisciplineKey) => {
    if (key === activeKey) return 'is-enter';
    if (!prevKey) return '';
    const goingDown = ORDER[activeKey] > ORDER[prevKey];
    if (key === prevKey) {
      return goingDown ? 'is-exit-up' : 'is-exit-down';
    }
    return '';
  };

  return (
    <div className="showcase-shell w-full">
      {/* Top Header */}
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-700">
            02 — 04 · Capabilities
          </span>
          <h2 className="mt-1 font-hero text-2xl font-extrabold tracking-[-0.03em] text-[#0E1318] sm:text-[32px]">
            AI, Design &amp; Security<span className="text-emerald-500">.</span>
          </h2>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-mono text-[11px] text-slate-600 shadow-sm">
          <span
            className="h-2 w-2 rounded-full transition-colors duration-300"
            style={{ backgroundColor: activeData.dotColor }}
          />
          <span className="transition-all duration-200">
            {hoveredTool
              ? `❖ ${hoveredTool.name} · ${hoveredTool.role}`
              : `${activeData.kicker.split('// ')[1]} active`}
          </span>
        </div>
      </div>

      {/* 12-Col Split: Left 3 Vertical Sections | Right Live Graphical Stage */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left (5 cols): Vertical Discipline Tabs */}
        <div ref={railRef} className="relative lg:col-span-5 flex flex-col justify-between gap-3.5">
          <div
            className="tab-indicator"
            style={{
              height: `${indicatorStyle.height}px`,
              transform: indicatorStyle.transform,
              opacity: indicatorStyle.opacity,
            }}
            aria-hidden="true"
          />

          {DISCIPLINES.map((d) => {
            const isActive = activeKey === d.key;
            return (
              <button
                key={d.key}
                ref={(el) => {
                  tabRefs.current[d.key] = el;
                }}
                type="button"
                onClick={() => handleSelect(d.key)}
                onMouseEnter={() => handleSelect(d.key)}
                className={`pillar-tab flex-1 flex flex-col justify-center gap-2 ${
                  isActive ? 'is-active' : ''
                }`}
                data-key={d.key}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="font-mono text-xs font-semibold"
                      style={{ color: d.dotColor }}
                    >
                      {d.number}
                    </span>
                    <span className="font-display text-lg font-bold tracking-[-0.02em]">
                      {d.title}
                    </span>
                  </div>
                  <span className="tab-badge rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-500">
                    {d.tabCount}
                  </span>
                </div>
                <p className="tab-desc text-[13px] leading-relaxed text-slate-500">
                  {d.tabDesc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right (7 cols): Dark Obsidian Graphical Visual + Interactive Tool Grid */}
        <div
          className="lg:col-span-7 flex flex-col justify-between rounded-2xl bg-[#0E1318] p-5 text-white shadow-xl"
          style={{ '--stage-accent': activeData.dotColor } as React.CSSProperties}
        >
          {/* Stage Top Bar */}
          <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <span
                className="font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300"
                style={{ color: activeData.dotColor }}
              >
                {activeData.kicker}
              </span>
              <h3
                key={titleKey}
                className="font-display text-xl font-bold text-white title-reveal"
              >
                {activeData.stageTitle}
              </h3>
            </div>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] text-slate-300">
              Interactive Visual
            </span>
          </div>

          {/* Dynamic Graphical Visual Container */}
          <div className="relative flex min-h-[224px] sm:h-56 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#090D11]">
            <div
              className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full opacity-25 blur-3xl transition-colors duration-700"
              style={{ background: activeData.dotColor }}
            />

            {/* Visual 1: AI & Automation Node Graph */}
            <div className={`gfx-panel h-full w-full items-center justify-center p-4 ${getPanelClass('ai')}`}>
              <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 600 220" fill="none">
                <path d="M120 110 C 195 110, 195 60, 270 60" stroke="#00D084" strokeWidth="2" className="svg-flow" />
                <path d="M120 110 C 195 110, 195 160, 270 160" stroke="#38BDF8" strokeWidth="2" className="svg-flow" />
                <path d="M350 60 C 415 60, 415 110, 480 110" stroke="#00D084" strokeWidth="2" className="svg-flow" />
                <path d="M350 160 C 415 160, 415 110, 480 110" stroke="#38BDF8" strokeWidth="2" className="svg-flow" />
                <circle r="4" fill="#00D084">
                  <animateMotion dur="2s" repeatCount="indefinite" path="M120 110 C 195 110, 195 60, 270 60" />
                </circle>
                <circle r="4" fill="#38BDF8">
                  <animateMotion dur="2.3s" repeatCount="indefinite" path="M350 160 C 415 160, 415 110, 480 110" />
                </circle>
              </svg>

              <div className="relative z-10 flex w-full max-w-lg items-center justify-between gap-1.5 sm:gap-3">
                <div className="float-gfx rounded-xl border border-emerald-400/40 bg-[#151C24] px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-lg">
                  <div className="font-mono text-[9px] sm:text-[10px] text-[#00D084]">WEBHOOK</div>
                  <div className="text-[11px] sm:text-xs font-semibold text-white">Event Trigger</div>
                </div>

                <div className="flex flex-col gap-5 sm:gap-8">
                  <div className="rounded-xl border border-emerald-400/40 bg-[#151C24] px-2.5 py-1.5 sm:px-4 sm:py-2 shadow-lg">
                    <div className="font-mono text-[9px] sm:text-[10px] text-[#00D084]">OPENAI / LLM</div>
                    <div className="text-[11px] sm:text-xs font-semibold text-white">Reasoning Core</div>
                  </div>
                  <div className="rounded-xl border border-sky-400/40 bg-[#151C24] px-2.5 py-1.5 sm:px-4 sm:py-2 shadow-lg">
                    <div className="font-mono text-[9px] sm:text-[10px] text-[#38BDF8]">n8n / PYTHON</div>
                    <div className="text-[11px] sm:text-xs font-semibold text-white">Workflow Router</div>
                  </div>
                </div>

                <div className="float-gfx rounded-xl border border-white/20 bg-[#151C24] px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-lg" style={{ animationDelay: '0.4s' }}>
                  <div className="font-mono text-[9px] sm:text-[10px] text-slate-400">OUTPUT</div>
                  <div className="text-[11px] sm:text-xs font-semibold text-[#00D084]">Automated API</div>
                </div>
              </div>
            </div>

            {/* Visual 2: Design & Creative Vector Studio */}
            <div className={`gfx-panel h-full w-full items-center justify-center p-4 ${getPanelClass('design')}`}>
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              />

              <div className="relative z-10 flex flex-col sm:flex-row w-full max-w-lg items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                {/* Vector Bezier Card */}
                <div className="float-gfx flex-1 rounded-xl border border-sky-400/40 bg-[#151C24] p-3.5 shadow-lg">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[#38BDF8]">
                    <span>VECTOR PATH</span>
                    <span>120 × 80</span>
                  </div>
                  <svg className="h-20 w-full" viewBox="0 0 180 80" fill="none">
                    <path d="M15 65 C 55 10, 125 70, 165 15" stroke="#38BDF8" strokeWidth="2.5" />
                    <line x1="15" y1="65" x2="55" y2="10" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="165" y1="15" x2="125" y2="70" stroke="#94A3B8" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="15" cy="65" r="4" fill="#0E1318" stroke="#38BDF8" strokeWidth="2" />
                    <circle cx="165" cy="15" r="4" fill="#0E1318" stroke="#38BDF8" strokeWidth="2" />
                    <circle cx="55" cy="10" r="3" fill="#00D084" />
                    <circle cx="125" cy="70" r="3" fill="#00D084" />
                  </svg>
                </div>

                {/* UI Component & Color Tokens */}
                <div className="flex-1 space-y-2.5 rounded-xl border border-white/15 bg-[#151C24] p-3.5 shadow-lg">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-white">Aa</span>
                    <span className="rounded bg-sky-400/15 px-2 py-0.5 font-mono text-[10px] text-[#38BDF8]">Figma System</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    <span className="h-5 rounded bg-[#00D084]" />
                    <span className="h-5 rounded bg-[#38BDF8]" />
                    <span className="h-5 rounded bg-indigo-500" />
                    <span className="h-5 rounded bg-white" />
                  </div>
                  <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                    <span>Photoshop</span>
                    <span>Illustrator</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual 3: Cybersecurity Network Radar */}
            <div className={`gfx-panel h-full w-full items-center justify-center p-4 ${getPanelClass('security')}`}>
              <div className="relative z-10 flex flex-col sm:flex-row w-full max-w-lg items-center justify-between gap-3 sm:gap-5">
                {/* Animated Radar */}
                <div className="relative flex h-28 w-28 sm:h-40 sm:w-40 shrink-0 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/[0.03]">
                  <div className="absolute h-28 w-28 rounded-full border border-amber-400/20" />
                  <div className="absolute h-14 w-14 rounded-full border border-amber-400/25" />
                  <div
                    className="radar-beam absolute inset-0 rounded-full"
                    style={{
                      background: 'conic-gradient(from 0deg, rgba(245, 158, 11, 0.35) 0deg, transparent 70deg)',
                    }}
                  />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B] shadow-[0_0_12px_#F59E0B]" />
                  <span className="absolute left-8 top-9 h-2 w-2 rounded-full bg-[#00D084]" />
                  <span className="absolute bottom-8 right-9 h-2 w-2 rounded-full bg-[#38BDF8]" />
                </div>

                {/* Security Telemetry Readout */}
                <div className="flex-1 space-y-2 rounded-xl border border-amber-400/30 bg-[#151C24] p-3.5 font-mono text-[11px]">
                  <div className="flex items-center justify-between border-b border-white/10 pb-1.5 text-[#F59E0B]">
                    <span>AUDIT // ACTIVE</span>
                    <span>LIVE</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Nmap / Wireshark</span>
                    <span className="text-[#00D084]">Scanning</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Burp Suite</span>
                    <span className="text-[#38BDF8]">Proxy Ready</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Kali / Linux</span>
                    <span className="text-[#F59E0B]">Hardened</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Figma Frames Below Graphic */}
          <div
            className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2"
            onMouseLeave={() => setHoveredTool(null)}
          >
            {activeData.groups.map((group, gIdx) => {
              return (
                <div
                  key={`${activeKey}-${group.label}`}
                  className="figma-frame flex flex-col justify-between min-h-[108px]"
                >
                  <div className="mb-2 flex items-center justify-between gap-2 whitespace-nowrap font-mono text-[10px] tracking-wider text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <span style={{ color: activeData.dotColor }}>#</span>
                      <span className="uppercase">{group.label}</span>
                    </span>
                    <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[9px] text-slate-400">
                      {group.items.length} components
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item, itemIdx) => {
                      const delay = (gIdx * 4 + itemIdx) * 25;
                      return (
                        <button
                          key={`${item.name}-${item.role}`}
                          type="button"
                          onClick={() => setHoveredTool({ name: item.name, role: item.role })}
                          onMouseEnter={() => setHoveredTool({ name: item.name, role: item.role })}
                          className="figma-comp tool-tile-enter"
                          style={{ animationDelay: `${delay}ms` }}
                        >
                          <span className="figma-handle tl" />
                          <span className="figma-handle tr" />
                          <span className="figma-handle bl" />
                          <span className="figma-handle br" />
                          <svg
                            className="h-3 w-3 shrink-0"
                            viewBox="0 0 12 12"
                            fill="none"
                            style={{ color: activeData.dotColor }}
                          >
                            <path d="M6 1L7.8 2.8L6 4.6L4.2 2.8L6 1Z" fill="currentColor" />
                            <path d="M6 7.4L7.8 9.2L6 11L4.2 9.2L6 7.4Z" fill="currentColor" />
                            <path d="M1 6L2.8 4.2L4.6 6L2.8 7.8L1 6Z" fill="currentColor" />
                            <path d="M7.4 6L9.2 4.2L11 6L9.2 7.8L7.4 6Z" fill="currentColor" />
                          </svg>
                          <span>{item.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Figma Selection Inspector Bar */}
          <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/10 bg-[#0B1016] px-3 py-1.5 font-mono text-[10px] text-slate-400">
            <span className="flex items-center gap-2">
              <span style={{ color: activeData.dotColor }}>❖</span>
              {hoveredTool ? (
                <span className="text-white font-semibold">{hoveredTool.name}</span>
              ) : (
                <span>Hover any component to inspect its role</span>
              )}
            </span>
            <span>
              {hoveredTool ? (
                <span style={{ color: activeData.dotColor }}>{hoveredTool.role}</span>
              ) : (
                <span className="text-slate-500">{activeData.pill}</span>
              )}
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .showcase-shell {
          background: transparent;
        }

        .tab-indicator {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          z-index: 0;
          border-radius: 1.15rem;
          background: #0e1318;
          box-shadow: 0 20px 40px -15px rgba(14, 19, 24, 0.28);
          transition:
            transform 0.42s cubic-bezier(0.22, 1, 0.36, 1),
            height 0.42s cubic-bezier(0.22, 1, 0.36, 1),
            opacity 0.25s ease;
          pointer-events: none;
        }

        .pillar-tab {
          position: relative;
          z-index: 1;
          border-radius: 1.15rem;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          padding: 1.15rem 1.25rem;
          text-align: left;
          cursor: pointer;
          color: #0e1318;
          box-shadow: 0 1px 2px rgba(15, 23, 42, 0.03);
          transition:
            transform 0.38s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            color 0.32s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.32s ease;
        }

        .pillar-tab:hover:not(.is-active) {
          transform: translateX(4px);
          border-color: #cbd5e1;
          box-shadow: 0 8px 20px -12px rgba(15, 23, 42, 0.12);
        }

        .pillar-tab.is-active {
          background: transparent;
          border-color: transparent;
          box-shadow: none;
          color: #ffffff;
          transform: translateX(6px);
        }

        @media (max-width: 639px) {
          .pillar-tab.is-active {
            transform: translateX(0);
          }
        }

        .pillar-tab .tab-desc {
          transition: color 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .pillar-tab.is-active .tab-desc {
          color: #94a3b8;
        }

        .pillar-tab .tab-badge {
          transition:
            background-color 0.32s cubic-bezier(0.22, 1, 0.36, 1),
            color 0.32s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.32s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .pillar-tab.is-active .tab-badge {
          background: rgba(255, 255, 255, 0.08);
          color: #e2e8f0;
          border-color: rgba(255, 255, 255, 0.18);
        }

        .pillar-tab[data-key='ai'].is-active .tab-badge {
          background: rgba(0, 208, 132, 0.16);
          color: #00d084;
          border-color: rgba(0, 208, 132, 0.35);
        }

        .pillar-tab[data-key='design'].is-active .tab-badge {
          background: rgba(56, 189, 248, 0.16);
          color: #38bdf8;
          border-color: rgba(56, 189, 248, 0.35);
        }

        .pillar-tab[data-key='security'].is-active .tab-badge {
          background: rgba(245, 158, 11, 0.16);
          color: #f59e0b;
          border-color: rgba(245, 158, 11, 0.35);
        }

        @keyframes flowDash {
          to {
            stroke-dashoffset: -28;
          }
        }

        .svg-flow {
          stroke-dasharray: 6 8;
          animation: flowDash 1.4s linear infinite;
        }

        @keyframes radarSweep {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .radar-beam {
          transform-origin: center;
          animation: radarSweep 4.5s linear infinite;
        }

        @keyframes floatSlow {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        .float-gfx {
          animation: floatSlow 3.6s ease-in-out infinite;
        }

        .figma-frame {
          position: relative;
          border-radius: 0.5rem;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #11171f;
          padding: 0.7rem 0.75rem 0.75rem;
          transition: border-color 0.25s ease;
        }

        .figma-frame:hover {
          border-color: rgba(255, 255, 255, 0.25);
        }

        .figma-comp {
          position: relative;
          display: inline-flex;
          align-items: center;
          gap: 0.42rem;
          border-radius: 0.35rem;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #1a222d;
          padding: 0.36rem 0.62rem;
          font-size: 0.73rem;
          font-weight: 500;
          color: #e2e8f0;
          cursor: pointer;
          transition:
            transform 0.2s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.2s ease,
            background-color 0.2s ease,
            color 0.2s ease;
        }

        .figma-comp:hover {
          transform: translateY(-1px);
          border-color: var(--stage-accent, #0d99ff);
          background: rgba(255, 255, 255, 0.08);
          color: #ffffff;
        }

        .figma-handle {
          position: absolute;
          width: 5px;
          height: 5px;
          background: #ffffff;
          border: 1px solid var(--stage-accent, #0d99ff);
          opacity: 0;
          transform: scale(0.5);
          transition:
            opacity 0.18s ease,
            transform 0.18s ease;
          pointer-events: none;
        }

        .figma-comp:hover .figma-handle {
          opacity: 1;
          transform: scale(1);
        }

        .figma-handle.tl {
          top: -3px;
          left: -3px;
        }
        .figma-handle.tr {
          top: -3px;
          right: -3px;
        }
        .figma-handle.bl {
          bottom: -3px;
          left: -3px;
        }
        .figma-handle.br {
          bottom: -3px;
          right: -3px;
        }

        .gfx-panel {
          position: absolute;
          inset: 0;
          display: flex;
          opacity: 0;
          pointer-events: none;
          filter: blur(8px);
          transform: translateY(26px) scale(0.95);
          transition:
            opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.52s cubic-bezier(0.22, 1, 0.36, 1),
            filter 0.42s ease;
        }

        .gfx-panel.is-exit-up {
          opacity: 0;
          filter: blur(8px);
          transform: translateY(-28px) scale(0.94);
        }

        .gfx-panel.is-exit-down {
          opacity: 0;
          filter: blur(8px);
          transform: translateY(28px) scale(0.94);
        }

        .gfx-panel.is-enter {
          opacity: 1;
          pointer-events: auto;
          filter: blur(0px);
          transform: translateY(0) scale(1);
        }

        @keyframes chipReveal {
          from {
            opacity: 0;
            transform: translateY(8px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .tool-tile-enter {
          animation: chipReveal 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
        }

        @keyframes titleReveal {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .title-reveal {
          animation: titleReveal 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>
    </div>
  );
}
