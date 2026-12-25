'use client';

import React from 'react';
import type { ServiceSlug } from '@/data/freelance';

export function HeroStudioVisual() {
  return (
    <div
      className="relative w-full min-h-[300px] sm:aspect-[5/4] rounded-3xl overflow-hidden border border-[#202033]/10 bg-[#171A2B] p-5 sm:p-8 flex items-center justify-center shadow-[0_30px_70px_-20px_rgba(23,26,43,0.28)]"
      aria-hidden="true"
    >
      {/* Fine Technical Grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(221,229,255,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(221,229,255,0.2) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient Cobalt & Lavender Glows */}
      <div className="absolute -top-20 -right-16 w-72 h-72 rounded-full bg-[#5367E8]/30 blur-3xl" />
      <div className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-[#9A8AE8]/25 blur-3xl" />

      {/* Central Abstract Digital Structure */}
      <div className="relative z-10 w-full max-w-sm space-y-4">
        {/* Top Floating Label */}
        <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#DDE5FF]/80">
          <span>STUDIO // ARCHITECTURE</span>
          <span className="text-[#9A8AE8]">01 — 03</span>
        </div>

        {/* Layered Glassmorphic Frame */}
        <div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5367E8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#9A8AE8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
            </div>
            <span className="font-mono text-[10px] text-[#DDE5FF]/70">SYSTEM.BUILD</span>
          </div>

          {/* Geometric SVG Composition */}
          <svg viewBox="0 0 320 130" className="w-full h-auto" fill="none">
            <rect x="8" y="12" width="130" height="44" rx="10" fill="rgba(83,103,232,0.18)" stroke="#5367E8" strokeWidth="1.2" />
            <text x="24" y="38" fill="#DDE5FF" fontSize="11" fontFamily="monospace">WEB ENGINEERING</text>

            <rect x="182" y="12" width="130" height="44" rx="10" fill="rgba(154,138,232,0.18)" stroke="#9A8AE8" strokeWidth="1.2" />
            <text x="198" y="38" fill="#E9E3FA" fontSize="11" fontFamily="monospace">AI AUTOMATION</text>

            <rect x="85" y="78" width="150" height="44" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(221,229,255,0.45)" strokeWidth="1.2" />
            <text x="108" y="104" fill="#FFFFFF" fontSize="11" fontFamily="monospace">SECURITY HYGIENE</text>

            <path d="M73 56 C 73 70, 120 68, 120 78" stroke="#5367E8" strokeWidth="1.5" strokeDasharray="4 4" />
            <path d="M247 56 C 247 70, 200 68, 200 78" stroke="#9A8AE8" strokeWidth="1.5" strokeDasharray="4 4" />
          </svg>
        </div>

        {/* Bottom Floating Service Pills */}
        <div className="flex flex-wrap gap-2">
          {['Next.js', 'n8n Workflows', 'Auth & Security', 'REST APIs'].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-[10px] font-mono bg-white/10 text-[#DDE5FF] border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ServiceVisual({ slug }: { slug: ServiceSlug }) {
  if (slug === 'web-development') {
    return (
      <div
        className="relative w-full aspect-[4/3] rounded-2xl border border-[#202033]/10 bg-[#EEEFFA] p-6 sm:p-8 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="w-full max-w-md rounded-xl border border-[#202033]/12 bg-white shadow-lg overflow-hidden">
          <div className="px-4 py-2.5 border-b border-neutral-200 flex items-center justify-between bg-[#F8F7F4]">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#5367E8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#9A8AE8]" />
              <span className="w-2.5 h-2.5 rounded-full bg-neutral-300" />
            </div>
            <span className="font-mono text-[10px] text-[#707184]">layout.tsx</span>
          </div>
          <div className="p-5 space-y-4">
            <div className="h-3 w-24 rounded-full bg-[#DDE5FF]" />
            <div className="h-6 w-3/4 rounded-lg bg-[#202033]" />
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="h-20 rounded-lg bg-[#F8F7F4] border border-neutral-200" />
              <div className="h-20 rounded-lg bg-[#E9E3FA]/60 border border-[#9A8AE8]/30" />
              <div className="h-20 rounded-lg bg-[#DDE5FF]/50 border border-[#5367E8]/30" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'ai-automation') {
    return (
      <div
        className="relative w-full aspect-[4/3] rounded-2xl border border-[#202033]/10 bg-[#171A2B] p-6 sm:p-8 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-16 right-0 w-56 h-56 rounded-full bg-[#9A8AE8]/25 blur-3xl" />
        <svg viewBox="0 0 360 220" className="w-full max-w-md h-auto relative z-10" fill="none">
          <path d="M70 110 C 130 110, 130 55, 185 55" stroke="#5367E8" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M70 110 C 130 110, 130 165, 185 165" stroke="#9A8AE8" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M255 55 C 295 55, 295 110, 325 110" stroke="#5367E8" strokeWidth="2" strokeDasharray="5 5" />
          <path d="M255 165 C 295 165, 295 110, 325 110" stroke="#9A8AE8" strokeWidth="2" strokeDasharray="5 5" />

          <rect x="12" y="88" width="76" height="44" rx="10" fill="#202033" stroke="#5367E8" strokeWidth="1.5" />
          <text x="50" y="114" fill="#DDE5FF" fontSize="11" fontFamily="monospace" textAnchor="middle">TRIGGER</text>

          <rect x="168" y="33" width="104" height="44" rx="10" fill="#202033" stroke="#5367E8" strokeWidth="1.5" />
          <text x="220" y="59" fill="#FFFFFF" fontSize="11" fontFamily="monospace" textAnchor="middle">LLM / API</text>

          <rect x="168" y="143" width="104" height="44" rx="10" fill="#202033" stroke="#9A8AE8" strokeWidth="1.5" />
          <text x="220" y="169" fill="#E9E3FA" fontSize="11" fontFamily="monospace" textAnchor="middle">n8n ROUTE</text>

          <circle cx="332" cy="110" r="14" fill="#5367E8" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="relative w-full aspect-[4/3] rounded-2xl border border-[#202033]/10 bg-[#171A2B] p-6 sm:p-8 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -bottom-16 left-0 w-56 h-56 rounded-full bg-[#5367E8]/25 blur-3xl" />
      <div className="relative z-10 flex flex-col items-center gap-4">
        <svg viewBox="0 0 160 160" className="w-36 h-36" fill="none">
          <circle cx="80" cy="80" r="72" stroke="rgba(221,229,255,0.2)" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="80" cy="80" r="52" stroke="rgba(83,103,232,0.45)" strokeWidth="1.2" />
          <path
            d="M80 34 L116 49 V78 C116 102 100 120 80 128 C60 120 44 102 44 78 V49 L80 34 Z"
            fill="rgba(83,103,232,0.18)"
            stroke="#5367E8"
            strokeWidth="2"
          />
          <path
            d="M68 80 L76 88 L94 70"
            stroke="#DDE5FF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#DDE5FF] tracking-[0.2em] uppercase">
          <span className="w-2 h-2 rounded-full bg-[#5367E8]" />
          <span>AUTH · VALIDATION · HYGIENE</span>
        </div>
      </div>
    </div>
  );
}
