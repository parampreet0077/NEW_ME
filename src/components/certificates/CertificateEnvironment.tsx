'use client';

import React from 'react';
import { CertificateTheme } from '@/types/certificates';

interface CertificateEnvironmentProps {
  theme: CertificateTheme;
  children: React.ReactNode;
  className?: string;
  isHomepage?: boolean;
}

export function CertificateEnvironment({
  theme,
  children,
  className = '',
  isHomepage,
}: CertificateEnvironmentProps) {
  const isHomepageShowcase = isHomepage ?? (!className.includes('rounded-'));
  return (
    <div
      className={`relative w-full overflow-hidden transition-colors duration-700 select-none ${className}`}
    >
      {/* ================= 1. THEME-SPECIFIC AMBIENT BACKGROUND & DECORATION ================= */}

      {/* ----- 01. MONGODB (PRESERVED GREEN THEME + 6 FLOATING LEAVES) ----- */}
      {theme === 'mongodb' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,_rgba(0,237,100,0.11)_0%,_rgba(2,52,48,0.05)_45%,_rgba(255,255,255,0)_75%)]" />

          {/* Leaf 1: Top Left */}
          <svg
            className="absolute top-12 left-8 sm:left-16 w-8 h-8 text-[#00ED64] opacity-40 animate-float-gentle"
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16 2C16 2 28 12 28 20C28 26.6 22.6 30 16 30C9.4 30 4 26.6 4 20C4 12 16 2 16 2Z" />
            <path d="M16 2V30" stroke="#023430" strokeWidth="1.5" strokeOpacity="0.3" />
          </svg>

          {/* Leaf 2: Upper Right Corner */}
          <svg
            className="absolute top-16 right-10 sm:right-24 w-10 h-10 text-[#059669] opacity-35 animate-float-gentle-alt"
            style={{ animationDelay: '1.2s' }}
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16 2C16 2 28 12 28 20C28 26.6 22.6 30 16 30C9.4 30 4 26.6 4 20C4 12 16 2 16 2Z" />
            <path d="M16 2V30" stroke="#023430" strokeWidth="1.5" strokeOpacity="0.3" />
          </svg>

          {/* Leaf 3: Mid Left Whitespace */}
          <svg
            className="absolute top-1/2 -translate-y-8 left-4 sm:left-12 w-6 h-6 text-[#10B981] opacity-30 animate-float-gentle"
            style={{ animationDelay: '2.5s' }}
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16 2C16 2 28 12 28 20C28 26.6 22.6 30 16 30C9.4 30 4 26.6 4 20C4 12 16 2 16 2Z" />
          </svg>

          {/* Leaf 4: Mid Right Whitespace */}
          <svg
            className="absolute top-1/2 translate-y-6 right-6 sm:right-16 w-7 h-7 text-[#34D399] opacity-35 animate-float-gentle-alt"
            style={{ animationDelay: '3.8s' }}
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16 2C16 2 28 12 28 20C28 26.6 22.6 30 16 30C9.4 30 4 26.6 4 20C4 12 16 2 16 2Z" />
          </svg>

          {/* Leaf 5: Bottom Left Corner */}
          <svg
            className="absolute bottom-16 left-12 sm:left-28 w-9 h-9 text-[#059669] opacity-30 animate-float-gentle"
            style={{ animationDelay: '0.8s' }}
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16 2C16 2 28 12 28 20C28 26.6 22.6 30 16 30C9.4 30 4 26.6 4 20C4 12 16 2 16 2Z" />
            <path d="M16 2V30" stroke="#023430" strokeWidth="1.5" strokeOpacity="0.3" />
          </svg>

          {/* Leaf 6: Bottom Right Corner */}
          <svg
            className="absolute bottom-12 right-12 sm:right-20 w-8 h-8 text-[#00ED64] opacity-35 animate-float-gentle-alt"
            style={{ animationDelay: '4.5s' }}
            viewBox="0 0 32 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M16 2C16 2 28 12 28 20C28 26.6 22.6 30 16 30C9.4 30 4 26.6 4 20C4 12 16 2 16 2Z" />
          </svg>
        </div>
      )}

      {/* ----- 02. PYTHON (PRESERVED APPROVED DUAL-TONE BLUE/YELLOW THEME) ----- */}
      {theme === 'python' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_45%,_rgba(48,105,152,0.22)_0%,_rgba(55,118,171,0.12)_40%,_rgba(255,255,255,0)_72%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_55%,_rgba(255,212,59,0.20)_0%,_rgba(245,176,0,0.10)_38%,_rgba(255,255,255,0)_72%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,_rgba(30,65,94,0.08)_0%,_rgba(255,255,255,0)_60%)]" />

          {/* Second Subtle Python Logo on Left Side */}
          <div className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-10 lg:left-14 w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24 opacity-35 animate-float-gentle">
            <svg
              viewBox="0 0 110 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full drop-shadow-sm"
              aria-hidden="true"
            >
              <path
                fill="#3776AB"
                d="M54.5 5C29.6 5 31.1 15.8 31.1 15.8l.03 11.2h23.7v3.4H21.2S5 28.5 5 53.4c0 24.8 14.2 23.9 14.2 23.9h8.5v-12s-.5-14.2 13.9-14.2h23.8s13.3.2 13.3-13V18.3S81.9 5 54.5 5zm-13 7.8c2.6 0 4.8 2.1 4.8 4.8s-2.1 4.8-4.8 4.8-4.8-2.1-4.8-4.8 2.1-4.8 4.8-4.8z"
              />
              <path
                fill="#FFD43B"
                d="M55.5 105c24.9 0 23.4-10.8 23.4-10.8l-.03-11.2H55.2v-3.4h33.6S105 81.5 105 56.6c0-24.8-14.2-23.9-14.2-23.9h-8.5v12s.5 14.2-13.9 14.2H44.6s-13.3-.2-13.3 13v19.8S28.1 105 55.5 105zm13-7.8c-2.6 0-4.8-2.1-4.8-4.8s2.1-4.8 4.8-4.8 4.8 2.1 4.8 4.8-2.1 4.8-4.8 4.8z"
              />
            </svg>
          </div>

          <div className="absolute top-12 left-10 sm:left-24 w-12 h-12 rounded-2xl border border-[#306998]/45 bg-[#306998]/12 opacity-60 animate-float-gentle" />
          <div
            className="absolute top-16 right-12 sm:right-28 w-14 h-14 rounded-full border border-[#FFD43B]/60 bg-[#FFD43B]/20 opacity-65 animate-float-gentle-alt"
            style={{ animationDelay: '1.5s' }}
          />
          <div
            className="absolute bottom-14 left-14 sm:left-28 w-10 h-10 rounded-full border border-[#FFD43B]/50 bg-[#FFD43B]/16 opacity-55 animate-float-gentle"
            style={{ animationDelay: '2.8s' }}
          />
          <div
            className="absolute bottom-16 right-10 sm:right-24 w-12 h-12 rounded-2xl border border-[#306998]/45 bg-[#306998]/12 opacity-60 animate-float-gentle-alt"
            style={{ animationDelay: '4s' }}
          />

          <svg
            className="absolute top-1/4 right-8 sm:right-16 w-32 h-32 text-[#306998] opacity-25 animate-ambient-pulse"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            aria-hidden="true"
          >
            <path d="M30 20 H70 A20 20 0 0 1 90 40 V50 A20 20 0 0 1 70 70 H50" />
            <circle cx="70" cy="30" r="3" fill="#FFD43B" />
          </svg>
        </div>
      )}

      {/* ----- 03. DCSC CYBERSECURITY (LINUX TERMINAL GREEN THEME) ----- */}
      {theme === 'dcsc' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          {isHomepageShowcase ? (
            /* ================= LIGHT PROFESSIONAL HOMEPAGE ENVIRONMENT ================= */
            <>
              {/* Soft white and light grey foundation with subtle muted green ambient gradients */}
              <div className="absolute inset-0 bg-[#FAFAFA]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,_rgba(16,185,129,0.14)_0%,_rgba(5,150,105,0.06)_45%,_rgba(250,250,250,0)_75%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_35%,_rgba(34,197,94,0.12)_0%,_rgba(16,185,129,0.05)_40%,_transparent_65%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_65%,_rgba(15,23,42,0.04)_0%,_rgba(5,150,105,0.06)_40%,_transparent_65%)]" />

              {/* Cybersecurity Dot Matrix / Radar Grid */}
              <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                  backgroundImage: 'radial-gradient(#059669 1.2px, transparent 1.2px)',
                  backgroundSize: '24px 24px',
                }}
              />

              {/* Terminal Command 1: Top Left (Desktop & Tablet) */}
              <div className="hidden sm:block absolute top-20 sm:top-24 left-4 sm:left-12 font-mono text-[11px] sm:text-xs space-y-1 opacity-95 animate-float-gentle z-10">
                <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-emerald-300/80 shadow-[0_2px_12px_-2px_rgba(5,150,105,0.15)]">
                  <span className="text-emerald-700 font-bold">user@kali</span>
                  <span className="text-neutral-400">:</span>
                  <span className="text-blue-600">~</span>
                  <span className="text-neutral-400">$</span>
                  <span className="text-emerald-950 font-bold drop-shadow-[0_0_4px_rgba(16,185,129,0.30)]">whoami</span>
                </div>
                <div className="text-emerald-800 text-[10px] sm:text-[11px] pl-3.5 font-bold">
                  parampreet_singh
                </div>
              </div>

              {/* Terminal Command 2: Top Right (Desktop & Tablet) */}
              <div
                className="hidden sm:block absolute top-20 sm:top-24 right-4 sm:right-12 font-mono text-[11px] sm:text-xs space-y-1 opacity-95 animate-float-gentle-alt z-10"
                style={{ animationDelay: '1.2s' }}
              >
                <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-emerald-300/80 shadow-[0_2px_12px_-2px_rgba(5,150,105,0.15)]">
                  <span className="text-rose-600 font-bold">root@kali</span>
                  <span className="text-neutral-400">:</span>
                  <span className="text-blue-600">~</span>
                  <span className="text-neutral-400">#</span>
                  <span className="text-emerald-950 font-bold drop-shadow-[0_0_4px_rgba(16,185,129,0.30)]">nmap -sV target</span>
                </div>
                <div className="text-emerald-800 text-[10px] sm:text-[11px] pl-3.5 font-bold">
                  [+] 443/tcp OPEN ssl/https
                </div>
              </div>

              {/* Terminal Command 3: Bottom Left (Desktop & Tablet) */}
              <div
                className="hidden sm:block absolute bottom-16 sm:bottom-20 left-4 sm:left-14 font-mono text-[11px] sm:text-xs space-y-1 opacity-95 animate-float-gentle z-10"
                style={{ animationDelay: '2.5s' }}
              >
                <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-emerald-300/80 shadow-[0_2px_12px_-2px_rgba(5,150,105,0.15)]">
                  <span className="text-emerald-700 font-bold">user@kali</span>
                  <span className="text-neutral-400">:</span>
                  <span className="text-blue-600">~</span>
                  <span className="text-neutral-400">$</span>
                  <span className="text-emerald-950 font-bold drop-shadow-[0_0_4px_rgba(16,185,129,0.30)]">./security-analysis</span>
                </div>
                <div className="text-emerald-800 text-[10px] sm:text-[11px] pl-3.5 font-bold">
                  [*] Web App PenTesting Verified
                </div>
              </div>

              {/* Terminal Command 4: Bottom Right with Blinking Cursor (Desktop & Tablet) */}
              <div
                className="hidden sm:block absolute bottom-16 sm:bottom-20 right-4 sm:right-14 font-mono text-[11px] sm:text-xs space-y-1 opacity-95 animate-float-gentle-alt z-10"
                style={{ animationDelay: '3.8s' }}
              >
                <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-emerald-300/80 shadow-[0_2px_12px_-2px_rgba(5,150,105,0.15)]">
                  <span className="text-emerald-700 font-bold">dcsc@audit</span>
                  <span className="text-neutral-400">:</span>
                  <span className="text-blue-600">~</span>
                  <span className="text-neutral-400">#</span>
                  <span className="text-emerald-950 font-bold drop-shadow-[0_0_4px_rgba(16,185,129,0.30)]">burpsuite --intercept</span>
                  <span className="inline-block w-2 h-3.5 bg-emerald-600 animate-cursor ml-0.5" />
                </div>
              </div>

              {/* Subtle Defensive Sonar Rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full border border-emerald-600/10 pointer-events-none animate-ambient-pulse" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-emerald-500/15 pointer-events-none" />
            </>
          ) : (
            /* ================= APPROVED DARK DETAIL PAGE VIEWER ================= */
            <>
              {/* Deep Charcoal / Dark Graphite & Terminal Green Ambient Glow */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,_rgba(11,15,20,0.85)_0%,_rgba(15,23,42,0.65)_50%,_rgba(255,255,255,0)_80%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,_rgba(34,197,94,0.15)_0%,_transparent_60%)]" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_60%,_rgba(16,185,129,0.12)_0%,_transparent_60%)]" />

              {/* Terminal Command 1: Top Left */}
              <div className="absolute top-8 sm:top-12 left-4 sm:left-12 font-mono text-[11px] sm:text-xs text-emerald-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.45)] space-y-1 opacity-85 sm:opacity-95 animate-float-gentle">
                <div className="flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-md border border-emerald-900/40">
                  <span className="text-emerald-500 font-bold">user@kali</span>
                  <span className="text-neutral-500">:</span>
                  <span className="text-blue-400">~</span>
                  <span className="text-neutral-500">$</span>
                  <span className="text-emerald-300 font-semibold">whoami</span>
                </div>
                <div className="text-emerald-400/90 text-[10px] sm:text-[11px] pl-3 font-semibold">
                  parampreet_singh
                </div>
              </div>

              {/* Terminal Command 2: Top Right */}
              <div
                className="absolute top-8 sm:top-12 right-4 sm:right-12 font-mono text-[11px] sm:text-xs text-emerald-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.45)] space-y-1 opacity-85 sm:opacity-95 animate-float-gentle-alt"
                style={{ animationDelay: '1.2s' }}
              >
                <div className="flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-md border border-emerald-900/40">
                  <span className="text-red-400 font-bold">root@kali</span>
                  <span className="text-neutral-500">:</span>
                  <span className="text-blue-400">~</span>
                  <span className="text-neutral-500">#</span>
                  <span className="text-emerald-300 font-semibold">nmap -sV target</span>
                </div>
                <div className="text-emerald-300/90 text-[10px] sm:text-[11px] pl-3">
                  [+] 443/tcp OPEN ssl/https
                </div>
              </div>

              {/* Terminal Command 3: Bottom Left */}
              <div
                className="absolute bottom-8 sm:bottom-12 left-4 sm:left-14 font-mono text-[11px] sm:text-xs text-emerald-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.45)] space-y-1 opacity-85 sm:opacity-95 animate-float-gentle"
                style={{ animationDelay: '2.5s' }}
              >
                <div className="flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-md border border-emerald-900/40">
                  <span className="text-emerald-500 font-bold">user@kali</span>
                  <span className="text-neutral-500">:</span>
                  <span className="text-blue-400">~</span>
                  <span className="text-neutral-500">$</span>
                  <span className="text-emerald-300 font-semibold">./security-analysis</span>
                </div>
                <div className="text-emerald-300/85 text-[10px] sm:text-[11px] pl-3">
                  [*] Web App PenTesting Verified
                </div>
              </div>

              {/* Terminal Command 4: Bottom Right with Blinking Cursor */}
              <div
                className="absolute bottom-8 sm:bottom-12 right-4 sm:right-14 font-mono text-[11px] sm:text-xs text-emerald-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.45)] space-y-1 opacity-85 sm:opacity-95 animate-float-gentle-alt"
                style={{ animationDelay: '3.8s' }}
              >
                <div className="flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-md border border-emerald-900/40">
                  <span className="text-emerald-400 font-bold">dcsc@audit</span>
                  <span className="text-neutral-500">:</span>
                  <span className="text-blue-400">~</span>
                  <span className="text-neutral-500">#</span>
                  <span className="text-emerald-300 font-semibold">burpsuite --intercept</span>
                  <span className="inline-block w-2 h-3.5 bg-emerald-400 animate-cursor ml-0.5" />
                </div>
              </div>

              {/* Subtle Defensive Sonar Rings */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[580px] rounded-full border border-emerald-500/10 pointer-events-none animate-ambient-pulse" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-emerald-500/15 pointer-events-none" />
            </>
          )}
        </div>
      )}

      {/* ----- 04. C++ (IIT BOMBAY ACADEMIC TEAL & PROGRAMMING THEME) ----- */}
      {theme === 'cpp-iit' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_45%,_rgba(13,148,136,0.18)_0%,_rgba(6,95,70,0.08)_40%,_rgba(255,255,255,0)_72%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_55%,_rgba(30,58,138,0.14)_0%,_rgba(249,115,22,0.06)_40%,_rgba(255,255,255,0)_72%)]" />

          {/* Subtle C++ Code Fragments & IIT Bombay Mathematical Elements */}
          <div className="absolute top-10 sm:top-14 left-6 sm:left-16 font-mono text-xs text-teal-800/70 space-y-1 animate-float-gentle">
            <div>
              <span className="text-teal-900 font-bold">#include</span> &lt;iostream&gt;
            </div>
            <div className="text-[11px] text-teal-700/80">template &lt;typename T&gt;</div>
          </div>

          <div
            className="absolute top-10 sm:top-14 right-6 sm:right-20 font-mono text-xs text-blue-900/70 space-y-1 animate-float-gentle-alt"
            style={{ animationDelay: '1.5s' }}
          >
            <div>
              <span className="text-blue-950 font-bold">std::vector</span>&lt;int&gt; memory;
            </div>
            <div className="text-[11px] text-orange-700/80 font-medium">{`// Spoken Tutorial · IIT Bombay`}</div>
          </div>

          <div
            className="absolute bottom-10 sm:bottom-14 left-6 sm:left-20 font-mono text-xs text-teal-900/70 animate-float-gentle"
            style={{ animationDelay: '2.8s' }}
          >
            <span className="font-bold text-teal-950">virtual void</span> execute() override;
          </div>

          <div
            className="absolute bottom-10 sm:bottom-14 right-6 sm:right-20 font-mono text-xs text-teal-800/70 animate-float-gentle-alt"
            style={{ animationDelay: '4s' }}
          >
            constexpr double score = 70.0; // 2 Credits
          </div>

          {/* Academic Dot Matrix & Institutional Arcs */}
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage: 'radial-gradient(#0D9488 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <svg
            className="absolute top-1/2 right-10 -translate-y-1/2 w-36 h-36 text-teal-800/15 animate-ambient-pulse"
            viewBox="0 0 100 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="50" cy="50" r="42" />
            <polygon points="50,12 85,75 15,75" strokeDasharray="3 3" />
          </svg>
        </div>
      )}

      {/* ----- 05. THIRANEX FULL STACK (ROYAL BLUE DEVELOPMENT THEME) ----- */}
      {theme === 'thiranex-fullstack' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_45%,_rgba(37,99,235,0.18)_0%,_rgba(30,58,138,0.10)_45%,_rgba(255,255,255,0)_72%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_55%,_rgba(6,182,212,0.12)_0%,_transparent_55%)]" />

          {/* Full-Stack Code & Architecture Elements */}
          <div className="absolute top-10 sm:top-14 left-6 sm:left-16 font-mono text-xs text-blue-800/75 space-y-1 animate-float-gentle">
            <div>
              <span className="text-blue-950 font-bold">const</span> [state, setState] = useState();
            </div>
            <div className="text-[11px] text-cyan-700/80 font-medium">{`// Full Stack Engineering`}</div>
          </div>

          <div
            className="absolute top-10 sm:top-14 right-6 sm:right-20 font-mono text-xs text-blue-900/75 space-y-1 animate-float-gentle-alt"
            style={{ animationDelay: '1.5s' }}
          >
            <div>
              <span className="text-blue-700 font-bold">GET</span> /api/v1/services
            </div>
            <div className="text-[11px] text-blue-600/80 font-semibold">[200 OK] Deployment Ready</div>
          </div>

          <div
            className="absolute bottom-10 sm:bottom-14 left-6 sm:left-20 font-mono text-xs text-blue-900/70 animate-float-gentle"
            style={{ animationDelay: '2.5s' }}
          >
            &lt;Component lifecycle=&quot;mounted&quot; /&gt;
          </div>

          <div
            className="absolute bottom-10 sm:bottom-14 right-6 sm:right-20 font-mono text-xs text-blue-800/75 animate-float-gentle-alt"
            style={{ animationDelay: '3.8s' }}
          >
            Thiranex EduTech · Full Stack
          </div>

          {/* Architectural Circuit Grid */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #2563EB 1px, transparent 1px), linear-gradient(to bottom, #2563EB 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="absolute top-1/2 left-8 -translate-y-1/2 text-blue-600/20 font-mono text-3xl font-light animate-float-gentle">
            &lt;/&gt;
          </div>
          <div className="absolute top-1/2 right-8 -translate-y-1/2 text-blue-600/20 font-mono text-3xl font-light animate-float-gentle-alt">
            &#123;&nbsp;&#125;
          </div>
        </div>
      )}

      {/* ----- 06. THIRANEX CYBERSECURITY (DEFENSIVE INDIGO & SLATE THEME) ----- */}
      {theme === 'thiranex-cyber' && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_45%,_rgba(49,46,129,0.16)_0%,_rgba(30,41,59,0.12)_45%,_rgba(255,255,255,0)_72%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_55%,_rgba(37,99,235,0.12)_0%,_transparent_55%)]" />

          {/* Defensive Cyber Monitoring & Security Vectors */}
          <div className="absolute top-10 sm:top-14 left-6 sm:left-16 font-mono text-xs text-indigo-800/75 space-y-1 animate-float-gentle">
            <div>
              <span className="text-indigo-950 font-bold">STATUS:</span> THREAT_MONITOR_ACTIVE
            </div>
            <div className="text-[11px] text-blue-700/80 font-medium">PKT_INSPECT: 0x7F4A</div>
          </div>

          <div
            className="absolute top-10 sm:top-14 right-6 sm:right-20 font-mono text-xs text-indigo-900/75 space-y-1 animate-float-gentle-alt"
            style={{ animationDelay: '1.5s' }}
          >
            <div>
              <span className="text-indigo-700 font-bold">FIREWALL</span>: ENFORCED
            </div>
            <div className="text-[11px] text-slate-600/80 font-medium">Vulnerability Assessment</div>
          </div>

          <div
            className="absolute bottom-10 sm:bottom-14 left-6 sm:left-20 font-mono text-xs text-indigo-900/75 animate-float-gentle"
            style={{ animationDelay: '2.8s' }}
          >
            [SEC_AUDIT] System Integrity Verified
          </div>

          <div
            className="absolute bottom-10 sm:bottom-14 right-6 sm:right-20 font-mono text-xs text-indigo-800/75 animate-float-gentle-alt"
            style={{ animationDelay: '4s' }}
          >
            Thiranex · Cyber Defense Internship
          </div>

          {/* Distinct Defensive Vector Lattice & Shield Contour */}
          <svg
            className="absolute top-1/2 left-8 -translate-y-1/2 w-24 h-28 text-indigo-700/18 animate-float-gentle"
            viewBox="0 0 80 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M40 10 L70 25 V55 C70 75 40 90 40 90 C40 90 10 75 10 55 V25 Z" />
          </svg>

          <svg
            className="absolute top-1/2 right-8 -translate-y-1/2 w-24 h-28 text-indigo-700/18 animate-float-gentle-alt"
            style={{ animationDelay: '2.5s' }}
            viewBox="0 0 80 100"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M40 10 L70 25 V55 C70 75 40 90 40 90 C40 90 10 75 10 55 V25 Z" />
          </svg>
        </div>
      )}

      {/* ================= 2. SOFT BOUNDARY FADES (MANDATORY REQUIREMENT) ================= */}
      {/* Soft Top-Edge Fade into Pure White */}
      <div
        className="absolute inset-x-0 top-0 h-28 sm:h-36 md:h-44 bg-gradient-to-b from-white via-white/80 to-transparent pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* Soft Bottom-Edge Fade into Pure White */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36 md:h-44 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* ================= 3. CONTENT AREA ================= */}
      <div className="relative z-20 w-full">{children}</div>
    </div>
  );
}
