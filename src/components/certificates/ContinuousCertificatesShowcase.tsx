/* eslint-disable @next/next/no-img-element */
'use client';

import React, { useState, useEffect, useRef } from 'react';

interface ExhibitCert {
  id: string;
  image: string;
  fallback: string;
  title: string;
  issuer: string;
  date: string;
  credential: string;
  yOffset: string;
  tilt: string;
  underTilt: string;
  folioAlign: 'folio-left' | 'folio-right';
  indexAlign: 'index-left' | 'index-right';
}

const CERTIFICATES: ExhibitCert[] = [
  {
    id: '01',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCCfcoIUT9qF9ty3GdMkb3UQtwDiR2xTm0RFgwq6-_qLpVAn1HfWDfPl1u38BQhBzkJttgQbH7Bwu5GA6zWo-ZoXKpnvVI-_LfF7H9SgIPwZ_3UtocNHsB8kW9v0NE1rWDXkXvkMxuM93agbush-jo2LejBUospkdINW8De5Pvpftm3BJOdNVCfo3b3BmGGLwmAj0P8DqT73SDa0L_XKRkjIxDtlbdQG4jg10E-gHNpmeCzgNdH5w',
    fallback: '/certificates/mongodb.jpg',
    title: 'Introduction to MongoDB',
    issuer: 'MongoDB Inc. · Coursera',
    date: 'Nov 2026',
    credential: 'ID: PUPA3065QB32',
    yOffset: '-14px',
    tilt: '-1.3deg',
    underTilt: '2.2deg',
    folioAlign: 'folio-left',
    indexAlign: 'index-right',
  },
  {
    id: '02',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB8qOpLgjQ9rc1bIunVKnq7iFumfG-Cwq80BDaSIDQlurJRaNBj_aX32o2fu3-14wbf6VBdEN-SiZtR7VmSx4byrSqnT6mxoYwnqifFpbvD6pndWkbXyp0wSv2cZIYg0LSFAm70-okmLd2bCjLLI9Vz6SLGzt_9_2w2xalJPBxnt4TtB-3NQhIimlwM7ID2FsT3LJ31o1_lsxJZczY99m0gw8pGX1ELTKLElAWNrPZbVWNBqM-MRgCeFQ',
    fallback: '/certificates/thiranex-full-stack-internship.jpg',
    title: 'FullStack Development Internship',
    issuer: 'Thiranex EduTech LLP',
    date: 'Sep – Oct 2026',
    credential: 'ID: THX-SEP1526-008',
    yOffset: '14px',
    tilt: '1deg',
    underTilt: '-2deg',
    folioAlign: 'folio-right',
    indexAlign: 'index-left',
  },
  {
    id: '03',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDy6wwj1oU1EdU_rX5EOfsQnDcnrCaxgNQsfFlI-jZ2cZT-UVmkHXWqgYDj0saxaAQVxdPLxBQKYNMTKLUfuq0kksRaTT0dk2n-ufjo2MCfjJiPU83cRUvxAOlS46KrdFldx31uEZNhH01ZsRGbYZ6cVYXPCcaDYM13WEzKbrmiocZnuUUrEpqZWQ3U3nHSChEUiuk9dDB5rPCAwypZVkY-hMB_6whL2kE8xLnT8Nb4T3cI',
    fallback: '/certificates/cpp-iit-bombay.jpg',
    title: 'C++ Training Certification',
    issuer: 'EduPyramids · SINE, IIT Bombay',
    date: 'Nov 2025',
    credential: 'ID: 4565992P31 · Score 70%',
    yOffset: '-8px',
    tilt: '-0.8deg',
    underTilt: '1.8deg',
    folioAlign: 'folio-left',
    indexAlign: 'index-right',
  },
  {
    id: '04',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDXQPgjYHsBAvztAeQU6xI9GfZpy3FJyiTv7tN2hDKiyUA1-I3gy2DUWf4CVK5Q8IGj-iXvsVu-fbERMSolJwxhB1aLGrWWt4n6oaHmvoxja_22d9dYBJLsWoi5VtdDtm6XjDkPHjon6UJEhZKiGwkIqageq2pVTqdvSFYeQpxjbgnuZO_QSI61ydEbFImwsdaXjJxcD7WBIg0cjPDYOsDYaaktGzUfp6o1UkMe0fxfHtQQ',
    fallback: '/certificates/dcsc-cybersecurity.jpg',
    title: 'DCSC Technical Certification',
    issuer: 'DCSC',
    date: 'Aug 2026',
    credential: 'ID: DCSC-PSRS0326',
    yOffset: '16px',
    tilt: '1.2deg',
    underTilt: '-1.7deg',
    folioAlign: 'folio-right',
    indexAlign: 'index-left',
  },
  {
    id: '05',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDSV-32_5KyFA9oqFUWKWnyzqWvmHPJkwbIDm3EDS2kkKz_QQBO2wP63MKevGAknUPQ1Enh4cpX5TZuV--mMJu0q8T_f00v3kvikdbqTfv8nir6_FaUDRjZaQnarct9k7G6cWqViBi_ki9BCXLCyNVjjWZSQH8Tu5PdNEGTfFu7rNfw8LY5fTxGgfYgv9wpRDZBjjIBSR_B2oDkDiUJDlLPpyKHOeMD6jQjMwXv3qnrNg',
    fallback: '/certificates/cpp-iit-bombay.jpg',
    title: 'C Programming Training',
    issuer: 'EduPyramids · SINE, IIT Bombay',
    date: 'Nov 2025',
    credential: 'ID: 4565992IWK · Score 60%',
    yOffset: '-12px',
    tilt: '-1deg',
    underTilt: '2deg',
    folioAlign: 'folio-left',
    indexAlign: 'index-right',
  },
  {
    id: '06',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBo6R9u5iqpBJQ9wVlpXTN0ymeHIdREqj6569SIS_Vpw3b8xytJKULLCi47bwirQVRbJjCz3I_7dyTwaNlnUmLHdboEOUxG4onCyaxopFu8FwSOqjuYSo9DivADdokyZl2tGY7J73QTkXNqHEIDtkqy0oVW8Lh9Fj5Xig2GG212jxchmypZEBBOx6F2SL-q2m8ZKn9d12nLw8tsEmR44xrFpvTeOXo1_im-IZvnuOaMXpI',
    fallback: '/certificates/dcsc-cybersecurity.jpg',
    title: 'CyberCure Hackathon (CTF)',
    issuer: 'CyberCure Technologies · JNU',
    date: 'Sep 2025',
    credential: 'ID: CCT1757945436',
    yOffset: '12px',
    tilt: '1.1deg',
    underTilt: '-1.8deg',
    folioAlign: 'folio-right',
    indexAlign: 'index-left',
  },
  {
    id: '07',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBQdteG0rMxeOgC0zlq0byboHHYQnbonRIFfUOLSiOjQiy35humMISTAXQgJphmD9pzI2ZTokeu6flGG2h5JobYZRHJFHmGK5f3Ll8MQ-FZvrnlC0OdxNimmLpCfyLussC-SHOvYtAT36_QxRySS_NgpajT-qBeHWWjFpy9Mfmzh5ukqAeFtEB3PT26X_L-D6pumQsbsVbo8GMHoEc0pIZFSnqpuhuC3CbnbiEACYITb4kb0g',
    fallback: '/certificates/thiranex-cyber-internship.jpg',
    title: 'Cyber Security Internship',
    issuer: 'Thiranex EduTech LLP',
    date: 'Jul – Aug 2026',
    credential: 'ID: THX-JUL0326-123',
    yOffset: '-10px',
    tilt: '-0.9deg',
    underTilt: '2.1deg',
    folioAlign: 'folio-left',
    indexAlign: 'index-right',
  },
];

export function ContinuousCertificatesShowcase() {
  const [selectedCert, setSelectedCert] = useState<ExhibitCert | null>(null);
  const [isSlowMode, setIsSlowMode] = useState(false);

  const stageRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const BASE_SPEED = 1.15;
  const HOVER_SPEED = 0.24;
  const targetSpeedRef = useRef<number>(BASE_SPEED);
  const currentSpeedRef = useRef<number>(BASE_SPEED);
  const offsetRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const animFrameRef = useRef<number | null>(null);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Velocity-Interpolated Infinite Marquee (Right -> Left)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    lastTimeRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTimeRef.current) / 16.6667, 2.5);
      lastTimeRef.current = now;

      currentSpeedRef.current +=
        (targetSpeedRef.current - currentSpeedRef.current) * 0.065;
      offsetRef.current -= currentSpeedRef.current * dt;

      if (trackRef.current) {
        const halfWidth = trackRef.current.scrollWidth / 2;
        if (halfWidth > 0 && Math.abs(offsetRef.current) >= halfWidth) {
          offsetRef.current += halfWidth;
        }
        trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
      }

      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    targetSpeedRef.current = HOVER_SPEED;
    setIsSlowMode(true);
  };

  const handleMouseLeave = () => {
    targetSpeedRef.current = BASE_SPEED;
    setIsSlowMode(false);
  };

  const handleTouchStart = () => {
    targetSpeedRef.current = HOVER_SPEED;
    setIsSlowMode(true);
  };

  const handleTouchEnd = () => {
    targetSpeedRef.current = BASE_SPEED;
    setIsSlowMode(false);
  };

  // 2 sets of items for seamless infinite horizontal scroll
  const duplicatedExhibits = [...CERTIFICATES, ...CERTIFICATES];

  return (
    <>
      <section
        ref={stageRef}
        id="certificates-showcase"
        className="exhibition-stage select-none"
        aria-label="Certificates Exhibition"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Editorial Context Header */}
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-3 px-6 pt-7 pb-1 sm:px-10">
          <div>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#2563EB]">
              05 · Verified Credentials
            </span>
            <p className="mt-1 text-sm text-slate-600">
              Verified internships, technical trainings, and hands-on engineering milestones.
            </p>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400">
            {isSlowMode
              ? 'Slow-Motion Inspection · Click any document'
              : '7 Exhibits · Hover to slow · Click to inspect'}
          </span>
        </div>

        {/* Carousel Viewport with Soft Gradient Edge Fade Masks */}
        <div className="relative w-full overflow-hidden">
          <div className="edge-fade-left" aria-hidden="true" />
          <div className="edge-fade-right" aria-hidden="true" />

          <div ref={trackRef} className="marquee-track">
            {duplicatedExhibits.map((cert, index) => {
              const uniqueKey = `${cert.id}-${index}`;
              const isFolioRight = cert.folioAlign === 'folio-right';
              const isIndexRight = cert.indexAlign === 'index-right';

              return (
                <article
                  key={uniqueKey}
                  className="exhibit-item"
                  onClick={() => setSelectedCert(cert)}
                  style={
                    {
                      '--y-offset': cert.yOffset,
                      '--tilt': cert.tilt,
                      '--under-tilt': cert.underTilt,
                    } as React.CSSProperties
                  }
                >
                  <span
                    className={`archival-index ${
                      isIndexRight ? 'index-right' : 'index-left'
                    }`}
                  >
                    <span className="text-[#2563EB]">●</span> DOC · {cert.id}
                  </span>

                  <div className="paper-underlay" aria-hidden="true" />

                  <div className="doc-frame">
                    <div className="doc-media">
                      <img
                        src={cert.image}
                        alt={`${cert.title} — ${cert.issuer}`}
                        loading="lazy"
                        onError={(e) => {
                          if (cert.fallback && e.currentTarget.src !== cert.fallback) {
                            e.currentTarget.src = cert.fallback;
                          }
                        }}
                      />
                    </div>
                  </div>

                  <div
                    className={`folio-tag ${
                      isFolioRight ? 'folio-right' : 'folio-left'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-[14px] font-bold leading-snug text-[#111827]">
                        {cert.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] font-medium text-[#2563EB]">
                        {cert.date}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5">
                      <span className="text-[11px] font-medium text-slate-600">
                        {cert.issuer}
                      </span>
                      {cert.credential && (
                        <span className="font-mono text-[9.5px] text-slate-400">
                          {cert.credential}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Minimal Archival Lightbox Modal */}
      {selectedCert && (
        <div
          id="lightbox"
          className="lightbox-backdrop is-open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lb-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedCert(null);
          }}
        >
          <div className="relative w-full max-w-3xl rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xl">
            <div className="mb-3 flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#2563EB]">
                  DOC · {selectedCert.id} — {selectedCert.date}
                </span>
                <h3
                  id="lb-title"
                  className="mt-0.5 font-display text-lg font-bold text-[#111827]"
                >
                  {selectedCert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="cursor-pointer rounded-md border border-slate-200 px-3 py-2 font-mono text-[11px] text-slate-600 hover:bg-slate-50 transition-colors shrink-0"
              >
                Close (Esc)
              </button>
            </div>

            <div className="flex max-h-[65vh] items-center justify-center rounded-lg border border-slate-100 bg-slate-50 p-3">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[58vh] w-auto object-contain drop-shadow-md"
                onError={(e) => {
                  if (
                    selectedCert.fallback &&
                    e.currentTarget.src !== selectedCert.fallback
                  ) {
                    e.currentTarget.src = selectedCert.fallback;
                  }
                }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-500">
              <span>{selectedCert.issuer}</span>
              <span>{selectedCert.credential}</span>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .exhibition-stage {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: radial-gradient(60% 70% at 50% 50%, #ffffff 0%, #f7f9fc 100%);
        }

        .font-display {
          font-family: var(--font-display-space), 'Space Grotesk', sans-serif;
        }

        .edge-fade-left,
        .edge-fade-right {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 6.5rem;
          z-index: 20;
          pointer-events: none;
        }
        .edge-fade-left {
          left: 0;
          background: linear-gradient(to right, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
        }
        .edge-fade-right {
          right: 0;
          background: linear-gradient(to left, #ffffff 0%, rgba(255, 255, 255, 0) 100%);
        }

        @media (max-width: 640px) {
          .edge-fade-left,
          .edge-fade-right {
            width: 2.25rem;
          }
        }

        .marquee-track {
          display: flex;
          align-items: center;
          gap: 3.5rem;
          width: max-content;
          will-change: transform;
          padding: 2.25rem 1.75rem 3rem;
        }

        @media (max-width: 768px) {
          .marquee-track {
            gap: 2.25rem;
            padding: 1.75rem 1rem 2.5rem;
          }
        }

        .exhibit-item {
          position: relative;
          width: 380px;
          flex-shrink: 0;
          transform: translateY(var(--y-offset, 0px)) rotate(var(--tilt, 0deg));
          transition:
            transform 0.55s cubic-bezier(0.22, 1, 0.36, 1),
            z-index 0s;
          cursor: pointer;
        }

        @media (max-width: 640px) {
          .exhibit-item {
            width: 290px;
          }
        }

        .exhibit-item:hover {
          z-index: 15;
          transform: translateY(calc(var(--y-offset, 0px) - 8px)) rotate(0deg) scale(1.025);
        }

        .paper-underlay {
          position: absolute;
          inset: 6px -6px -6px 8px;
          border-radius: 0.5rem;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          transform: rotate(var(--under-tilt, 1.8deg));
          transition:
            transform 0.5s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.35s ease;
          z-index: 0;
        }

        .exhibit-item:hover .paper-underlay {
          transform: rotate(0.6deg) translate(3px, 3px);
          border-color: #cbd5e1;
        }

        .doc-frame {
          position: relative;
          z-index: 1;
          border-radius: 0.45rem;
          background: #ffffff;
          border: 1px solid #e2e8f0;
          padding: 0.75rem;
          box-shadow:
            0 14px 34px -18px rgba(15, 23, 42, 0.16),
            0 2px 6px -1px rgba(15, 23, 42, 0.05);
          transition:
            box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.35s ease;
        }

        .exhibit-item:hover .doc-frame {
          border-color: rgba(37, 99, 235, 0.35);
          box-shadow:
            0 24px 48px -18px rgba(15, 23, 42, 0.22),
            0 4px 12px -2px rgba(37, 99, 235, 0.08);
        }

        .doc-media {
          position: relative;
          width: 100%;
          aspect-ratio: 1.414 / 1;
          background: #f8fafc;
          border: 1px solid #f1f5f9;
          border-radius: 0.25rem;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .doc-media img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }

        .folio-tag {
          position: relative;
          z-index: 2;
          margin-top: -1.15rem;
          width: 88%;
          border-radius: 0.4rem;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          padding: 0.7rem 0.9rem;
          box-shadow: 0 10px 24px -12px rgba(15, 23, 42, 0.14);
          transition:
            transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.3s ease;
        }

        .exhibit-item:hover .folio-tag {
          border-color: rgba(37, 99, 235, 0.3);
          transform: translateY(-2px);
        }

        .folio-left {
          margin-left: 0.5rem;
          margin-right: auto;
        }

        .folio-right {
          margin-left: auto;
          margin-right: 0.5rem;
        }

        .archival-index {
          position: absolute;
          top: -0.7rem;
          z-index: 3;
          border-radius: 9999px;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          padding: 0.15rem 0.55rem;
          font-family: var(--font-mono-jetbrains), 'JetBrains Mono', monospace;
          font-size: 9.5px;
          font-weight: 500;
          letter-spacing: 0.12em;
          color: #475569;
          box-shadow: 0 2px 8px -2px rgba(15, 23, 42, 0.08);
        }

        .index-left {
          left: 1rem;
        }

        .index-right {
          right: 1rem;
        }

        .lightbox-backdrop {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(248, 250, 252, 0.88);
          backdrop-filter: blur(8px);
          padding: 1rem;
          animation: lbFadeIn 0.25s ease-out;
        }

        @keyframes lbFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
