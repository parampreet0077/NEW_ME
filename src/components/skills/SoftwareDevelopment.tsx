'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { TECH, type TechItem, type TechLayer } from './tech-data';

type Filter = 'all' | TechLayer;

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const RINGS = [
  { radius: 74, layer: 'frontend' as TechLayer },
  { radius: 116, layer: 'backend' as TechLayer },
  { radius: 154, layer: 'database' as TechLayer },
];

export default function SoftwareDevelopment() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState<string>('nextjs');
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const [paused, setPaused] = useState<boolean>(false);
  const [positions, setPositions] = useState<number[]>(() =>
    TECH.map((item) => item.angle)
  );
  const [stageDimensions, setStageDimensions] = useState<{ width: number; height: number; scale: number }>({
    width: 630,
    height: 375,
    scale: 1,
  });

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const selected = TECH.find((item) => item.id === selectedId) ?? TECH[0];

  const selectTech = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const applyFilter = useCallback((filter: Filter) => {
    setActiveFilter(filter);

    if (filter !== 'all') {
      const first = TECH.find((item) => item.layer === filter);
      if (first) setSelectedId(first.id);
    }
  }, []);

  // Track responsive stage size and orbit scaling factor
  useEffect(() => {
    const updateDimensions = () => {
      if (!stageRef.current) return;
      const w = stageRef.current.offsetWidth;
      const h = stageRef.current.offsetHeight;
      let scale = 1;
      if (w < 330) {
        scale = 0.56;
      } else if (w < 390) {
        scale = 0.64;
      } else if (w < 480) {
        scale = 0.76;
      } else if (w < 580) {
        scale = 0.9;
      }
      setStageDimensions({ width: w, height: h, scale });
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions, { passive: true });
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  // Orbit rotation animation loop
  useEffect(() => {
    if (prefersReducedMotion) return;

    let frame = 0;
    let previous = 0;
    let elapsed = 0;

    const animate = (time: number) => {
      if (!previous) previous = time;

      const delta = Math.min(time - previous, 40);
      previous = time;

      if (!paused) {
        elapsed += delta;

        if (elapsed >= 32) {
          const step = elapsed / 40;
          elapsed = 0;

          setPositions((current) =>
            current.map((angle, index) => {
              const item = TECH[index];
              return (angle + item.speed * step + 360) % 360;
            })
          );
        }
      }

      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [paused, prefersReducedMotion]);

  const isVisible = useCallback(
    (layer: TechLayer) => activeFilter === 'all' || activeFilter === layer,
    [activeFilter]
  );

  // Calculate beam target coordinates in SVG space
  const selectedIndex = TECH.findIndex((item) => item.id === selected.id);
  const activeAngle = positions[selectedIndex >= 0 ? selectedIndex : 0] * (Math.PI / 180);
  const activeRadius = (selected.ring === 72 ? 74 : selected.ring === 112 ? 116 : 154) * stageDimensions.scale;
  const beamTargetX = stageDimensions.width / 2 + Math.cos(activeAngle) * activeRadius;
  const beamTargetY = stageDimensions.height / 2 + Math.sin(activeAngle) * activeRadius;

  return (
    <div className="software-section">
      <div className="software-inner">
        {/* ================= 1. EDITORIAL HEADER ================= */}
        <header className="software-header">
          <div>
            <div className="header-meta">
              <span className="meta-line" />
              <span className="section-eyebrow">
                01 // ENGINEERING — FULL-STACK CAPABILITY
              </span>
            </div>

            <h2>
              Software Development<span>.</span>
            </h2>
          </div>

          <p>
            Building robust full-stack applications, reactive interfaces and performant backend architectures.
          </p>
        </header>

        {/* ================= 2. FILTER BAR ================= */}
        <div className="stack-filters" role="tablist" aria-label="Technology layer filters">
          {(
            [
              ['all', 'All Stack (10)'],
              ['frontend', '01 Frontend'],
              ['backend', '02 Backend'],
              ['database', '03 Database & APIs'],
            ] as const
          ).map(([filter, label]) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter}
              onClick={() => applyFilter(filter)}
              className={activeFilter === filter ? 'filter-active' : ''}
            >
              {label}
            </button>
          ))}
        </div>

        {/* ================= 3. MAIN TWO-COLUMN AREA ================= */}
        <div className="software-grid">
          {/* LEFT: ORBIT + DELIVERY PANELS */}
          <div className="software-left">
            <div
              ref={stageRef}
              className="orbit-stage"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setPaused(false);
                }
              }}
              aria-label="Interactive Technology Orbit"
            >
              {/* Dynamic SVG Active Connector Beam */}
              <svg className="orbit-connectors" aria-hidden="true">
                <line
                  id="active-beam"
                  className="active-beam"
                  x1={stageDimensions.width / 2}
                  y1={stageDimensions.height / 2}
                  x2={beamTargetX}
                  y2={beamTargetY}
                />
              </svg>

              {/* Concentric Orbit Rings */}
              {RINGS.map(({ radius, layer }) => {
                const isRingActive = selected.layer === layer;
                const scaledRadius = radius * stageDimensions.scale;

                return (
                  <div
                    key={radius}
                    className={`orbit-ring ${isRingActive ? 'ring-active' : ''}`}
                    style={{
                      width: scaledRadius * 2,
                      height: scaledRadius * 2,
                    }}
                  />
                );
              })}

              {/* Center Core Hub */}
              <div className="core-hub">
                <span>CORE</span>
                <strong>STACK</strong>
              </div>

              {/* Ten Orbiting Technology Nodes */}
              {TECH.map((item: TechItem, index: number) => {
                const angle = (positions[index] * Math.PI) / 180;
                const baseRadius = item.ring === 72 ? 74 : item.ring === 112 ? 116 : 154;
                const radius = baseRadius * stageDimensions.scale;

                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                const visible = isVisible(item.layer);
                const isSelected = selectedId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`orbit-node ${isSelected ? 'node-selected' : ''} ${
                      !visible ? 'node-dimmed' : ''
                    }`}
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                    }}
                    onClick={() => selectTech(item.id)}
                    aria-pressed={isSelected}
                    title={`${item.name} (${item.role})`}
                  >
                    <span className="node-dot" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>

            {/* DELIVERY PIPELINE & CAPABILITY PANELS */}
            <div className="bottom-panels">
              <div className="pipeline-panel">
                <span className="panel-label">DELIVERY PIPELINE</span>

                <div className="pipeline-steps">
                  <div>
                    <b>01</b>
                    <strong>Architect</strong>
                  </div>
                  <div>
                    <b>02</b>
                    <strong>Build</strong>
                  </div>
                  <div>
                    <b>03</b>
                    <strong>Deploy</strong>
                  </div>
                </div>

                <span className="panel-caption">
                  Production-ready systems · Full lifecycle
                </span>
              </div>

              <div className="capability-panel">
                <span className="panel-label">CAPABILITY</span>

                <div className="capability-stats">
                  <div>
                    <strong>
                      10<span>+</span>
                    </strong>
                    <small>Core Tools</small>
                  </div>
                  <div>
                    <strong>03</strong>
                    <small>Stack Layers</small>
                  </div>
                </div>

                <span className="panel-caption">
                  Frontend · Backend · APIs
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: INSPECTOR CARD + BENTO GRID */}
          <div className="software-right">
            {/* Live Technology Inspector Card */}
            <article className="inspector-card" aria-live="polite">
              <div className="inspector-top">
                <span>{selected.layerLabel}</span>
                <small>{selected.role}</small>
              </div>

              <h3>{selected.name}</h3>

              <p>{selected.description}</p>

              <div className="inspector-bottom">
                <span>Interactive Orbit</span>
                <strong>
                  {String(TECH.findIndex((item) => item.id === selected.id) + 1).padStart(2, '0')} / 10
                </strong>
              </div>
            </article>

            {/* 10-Technology Bento Selector Grid */}
            <div className="bento-grid" role="group" aria-label="Technology Bento Selector">
              {TECH.map((item: TechItem, index: number) => {
                const isSelected = selectedId === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`bento-tile ${isSelected ? 'tile-selected' : ''}`}
                    onMouseEnter={() => selectTech(item.id)}
                    onFocus={() => selectTech(item.id)}
                    onClick={() => selectTech(item.id)}
                    aria-pressed={isSelected}
                  >
                    <span>
                      <strong>{item.name}</strong>
                      <small>{item.role}</small>
                    </span>
                    <span className="bento-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .software-section {
          width: 100%;
          padding: 0;
          background: transparent;
          color: #191919;
          overflow: hidden;
        }

        .software-inner {
          width: 100%;
          max-width: none;
          margin: 0 auto;
        }

        /* 1. EDITORIAL HEADER */
        .software-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          padding-bottom: 20px;
          margin-bottom: 20px;
          border-bottom: 1px solid #e5e5e5;
          min-height: 88px;
        }

        .header-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 6px;
        }

        .meta-line {
          display: inline-block;
          width: 24px;
          height: 1px;
          background-color: #94a3b8;
        }

        .section-eyebrow,
        .panel-label {
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
          font-size: 11px;
          letter-spacing: 0.18em;
          color: #64748b;
          text-transform: uppercase;
          font-weight: 600;
        }

        .software-header h2 {
          margin: 0;
          font-family: var(--font-serif-cormorant), 'Cormorant Garamond', Georgia, serif;
          font-size: clamp(34px, 4.2vw, 50px);
          line-height: 0.98;
          font-weight: 600;
          color: #0f172a;
          letter-spacing: -0.02em;
        }

        .software-header h2 span {
          color: #1e60ff;
        }

        .software-header p {
          max-width: 420px;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
          font-size: 14px;
          line-height: 1.65;
          color: #475569;
          margin: 0;
        }

        /* 2. FILTER BAR */
        .stack-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 20px;
          min-height: 40px;
          align-items: center;
        }

        .stack-filters button {
          padding: 8px 18px;
          border: 1.5px solid #e2e8f0;
          border-radius: 9999px;
          background: #ffffff;
          color: #475569;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.03em;
          cursor: pointer;
          transition: all 0.22s ease;
          user-select: none;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
        }

        .stack-filters button:hover {
          border-color: #0f172a;
          color: #0f172a;
          transform: translateY(-1px);
        }

        .stack-filters button.filter-active {
          color: #ffffff !important;
          background: #0f172a !important;
          border-color: #0f172a !important;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.14);
        }

        /* 3. MAIN TWO-COLUMN AREA */
        .software-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.82fr);
          gap: 20px;
          align-items: start;
        }

        .software-left,
        .software-right {
          display: flex;
          flex-direction: column;
          gap: 16px;
          min-width: 0;
        }

        /* 4. ORBIT STAGE (375px height - spacious and uncrowded) */
        .orbit-stage {
          height: 375px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #ffffff;
          border: 1.5px solid #e5e5e5;
          border-radius: 1.25rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          overflow: hidden;
          isolation: isolate;
          user-select: none;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }

        .orbit-stage:hover {
          border-color: #cbd5e1;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
        }

        .orbit-ring {
          position: absolute;
          border: 1px dashed #cbd5e1;
          border-radius: 50%;
          pointer-events: none;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .orbit-ring.ring-active {
          border: 1.5px solid #1e60ff !important;
          box-shadow: 0 0 20px rgba(30, 96, 255, 0.16);
        }

        .orbit-connectors {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 2;
        }

        :global(#active-beam) {
          stroke: #1e60ff;
          stroke-width: 1.6;
          stroke-dasharray: 5 4;
          transition: all 0.15s ease-out;
        }

        .core-hub {
          position: absolute;
          z-index: 5;
          width: 62px;
          height: 62px;
          border-radius: 1rem;
          background: #0f172a;
          color: #ffffff;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.18);
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
          pointer-events: none;
        }

        .core-hub span {
          font-size: 8.5px;
          font-weight: 700;
          color: #93c5fd;
          letter-spacing: 2px;
        }

        .core-hub strong {
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.5px;
        }

        .orbit-node {
          position: absolute;
          z-index: 8;
          transform: translate(-50%, -50%);
          display: inline-flex;
          align-items: center;
          gap: 7px;
          white-space: nowrap;
          padding: 7px 12px;
          border-radius: 8px;
          border: 1.5px solid #e2e8f0;
          background: #ffffff;
          color: #1e293b;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
          font-size: 10.5px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease,
            box-shadow 0.2s ease, opacity 0.3s ease, transform 0.2s ease;
          user-select: none;
          outline: none;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
        }

        .orbit-node:hover,
        .orbit-node.node-selected {
          background: #0f172a !important;
          border-color: #0f172a !important;
          color: #ffffff !important;
          z-index: 12 !important;
          box-shadow: 0 8px 20px rgba(15, 23, 42, 0.18);
        }

        .node-dot {
          width: 6.5px;
          height: 6.5px;
          flex-shrink: 0;
          border-radius: 50%;
          background: #1e60ff;
          transition: background 0.2s ease;
        }

        .orbit-node.node-selected .node-dot {
          background: #60a5fa;
        }

        .orbit-node.node-dimmed {
          opacity: 0.18;
        }

        /* 5. BOTTOM PANELS (125px height) */
        .bottom-panels {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: 16px;
        }

        .pipeline-panel,
        .capability-panel {
          height: 125px;
          padding: 14px 18px;
          border: 1.5px solid #e5e5e5;
          border-radius: 1.25rem;
          background: #ffffff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .pipeline-steps {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin: 6px 0;
        }

        .pipeline-steps div {
          display: flex;
          flex-direction: column;
          gap: 3px;
          padding: 7px 9px;
          background: #f8fafc;
          border-radius: 8px;
          border: 1px solid #f1f5f9;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
        }

        .pipeline-steps b {
          color: #1e60ff;
          font-size: 9.5px;
          font-weight: 700;
        }

        .pipeline-steps strong {
          font-size: 10.5px;
          color: #0f172a;
          font-weight: 700;
        }

        .panel-caption {
          display: block;
          color: #64748b;
          font-size: 9.5px;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
        }

        .capability-panel {
          background: #0f172a;
          color: #ffffff;
          border-color: #0f172a;
          box-shadow: 0 6px 18px rgba(15, 23, 42, 0.15);
        }

        .capability-stats {
          display: flex;
          gap: 24px;
          margin: 6px 0;
        }

        .capability-stats div {
          display: flex;
          flex-direction: column;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
        }

        .capability-stats strong {
          font-size: 26px;
          line-height: 1;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .capability-stats strong span {
          color: #60a5fa;
        }

        .capability-stats small {
          font-size: 9.5px;
          color: #94a3b8;
          margin-top: 4px;
          font-weight: 500;
        }

        .capability-panel .panel-label {
          color: #94a3b8;
        }

        .capability-panel .panel-caption {
          color: #94a3b8;
        }

        /* 6. INSPECTOR CARD (220px height) */
        .inspector-card {
          height: 220px;
          padding: 20px 22px;
          border: 1.5px solid #e5e5e5;
          border-radius: 1.25rem;
          background: #ffffff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .inspector-top,
        .inspector-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
        }

        .inspector-top span {
          padding: 5px 10px;
          border-radius: 6px;
          background: #eff6ff;
          color: #1e60ff;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.04em;
          border: 1px solid rgba(30, 96, 255, 0.12);
        }

        .inspector-top small,
        .inspector-bottom span {
          color: #64748b;
          font-size: 10.5px;
          font-weight: 500;
        }

        .inspector-card h3 {
          margin: 10px 0 6px;
          font-family: var(--font-serif-cormorant), 'Cormorant Garamond', Georgia, serif;
          font-size: 34px;
          line-height: 1;
          font-weight: 600;
          color: #0f172a;
          letter-spacing: -0.01em;
        }

        .inspector-card p {
          min-height: 48px;
          margin: 0;
          color: #475569;
          font-size: 12px;
          line-height: 1.65;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
        }

        .inspector-bottom {
          padding-top: 12px;
          margin-top: 6px;
          border-top: 1px solid #f1f5f9;
        }

        .inspector-bottom strong {
          color: #0f172a;
          font-size: 11.5px;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
        }

        /* 7. BENTO GRID (280px height - perfectly matches left column!) */
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px;
          height: 280px;
        }

        .bento-tile {
          min-width: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          border: 1.5px solid #e2e8f0;
          border-radius: 10px;
          background: #ffffff;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
          user-select: none;
          outline: none;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
        }

        .bento-tile > span {
          display: flex;
          flex-direction: column;
          gap: 1.5px;
          min-width: 0;
        }

        .bento-tile strong {
          font-size: 11px;
          font-weight: 700;
          color: #0f172a;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .bento-tile small {
          color: #64748b;
          font-size: 9.5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .bento-index {
          color: #94a3b8;
          font-size: 9.5px;
          font-family: var(--font-sans-inter), 'Inter', sans-serif;
          font-weight: 600;
        }

        .bento-tile:hover {
          border-color: #1e60ff;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(30, 96, 255, 0.08);
        }

        .bento-tile.tile-selected {
          background: #0f172a !important;
          border-color: #0f172a !important;
          color: #ffffff !important;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.14);
        }

        .bento-tile.tile-selected strong {
          color: #ffffff !important;
        }

        .bento-tile.tile-selected small,
        .bento-tile.tile-selected .bento-index {
          color: #94a3b8 !important;
        }

        /* 8. RESPONSIVE MEDIA QUERIES */
        @media (max-width: 850px) {
          .software-section {
            padding: 36px 0 40px;
          }

          .software-grid {
            grid-template-columns: 1fr;
          }

          .orbit-stage {
            height: 330px;
          }

          .software-right {
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: start;
          }

          .bento-grid {
            height: auto;
          }
        }

        @media (max-width: 420px) {
          .core-hub {
            width: 50px;
            height: 50px;
          }

          .core-hub span {
            font-size: 7.5px;
          }

          .core-hub strong {
            font-size: 11px;
          }

          .pipeline-panel,
          .capability-panel {
            height: auto;
            min-height: 110px;
            gap: 8px;
          }

          .pipeline-steps {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 600px) {
          .software-section {
            padding: 24px 0 32px;
          }

          .software-header {
            align-items: flex-start;
            flex-direction: column;
            gap: 10px;
            min-height: auto;
          }

          .software-header p {
            max-width: 100%;
          }

          .stack-filters {
            gap: 6px;
          }

          .stack-filters button {
            padding: 6px 12px;
            font-size: 9.5px;
          }

          .orbit-stage {
            height: 280px;
          }

          .software-right {
            display: flex;
            flex-direction: column;
          }

          .bottom-panels {
            grid-template-columns: 1fr;
          }

          .orbit-node {
            padding: 5px 9px;
            font-size: 8.5px;
          }

          .inspector-card {
            height: auto;
            min-height: 175px;
            padding: 16px 18px;
          }

          .inspector-card h3 {
            font-size: 28px;
          }

          .bento-grid {
            height: auto;
          }
        }

        @media (max-width: 420px) {
          .core-hub {
            width: 50px;
            height: 50px;
          }

          .core-hub span {
            font-size: 7.5px;
          }

          .core-hub strong {
            font-size: 11px;
          }

          .pipeline-panel,
          .capability-panel {
            height: auto;
            min-height: 110px;
            gap: 8px;
          }

          .pipeline-steps {
            grid-template-columns: 1fr;
          }
        }

        /* 9. REDUCED MOTION */
        @media (prefers-reduced-motion: reduce) {
          .orbit-node,
          .orbit-ring,
          .bento-tile,
          :global(#active-beam) {
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
