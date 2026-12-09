import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { SoftwareDevPrototype } from '@/components/prototypes/SoftwareDevPrototype';

export const metadata: Metadata = {
  title: 'Prototype: Software Development — Figma-Inspired Interactive UI | Parampreet Singh',
  description: 'Isolated Figma-inspired interactive design prototype for the Software Development skills section.',
};

export default function SoftwareDevPrototypePage() {
  return (
    <main className="min-h-screen bg-white text-[#111111]">
      {/* Top Prototype Navigation Bar */}
      <div className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-neutral-200/80 px-6 sm:px-8 lg:px-12 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/#skills-section"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-neutral-500 hover:text-[#1E60FF] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Portfolio</span>
          </Link>

          <span className="text-neutral-300">|</span>

          <span className="font-mono text-xs text-neutral-400">
            PROTOTYPE: <strong className="text-[#111111] font-semibold">Editorial Typography Showcase</strong>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-blue-50 text-[#1E60FF] border border-blue-200/70 font-semibold">
            Isolated Preview
          </span>

          <Link
            href="/#skills-section"
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[#1E60FF] hover:underline"
          >
            <span>Compare with Current</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Prototype Component */}
      <SoftwareDevPrototype />
    </main>
  );
}
