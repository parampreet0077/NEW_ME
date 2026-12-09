import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Code2 } from 'lucide-react';
import { ComplementarySkillsPrototype } from '@/components/prototypes/ComplementarySkillsPrototype';

export const metadata: Metadata = {
  title: 'Prototype: Complementary Skills — Figma-Inspired Editorial UX | Parampreet Singh',
  description: 'Isolated Figma-inspired interactive design prototype for Complementary Skills: AI & Automation, Design & Creative Tools, and Cybersecurity.',
};

export default function ComplementarySkillsPrototypePage() {
  return (
    <main className="min-h-screen bg-white text-[#111111]">
      {/* Top Prototype Navigation Bar */}
      <div className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-neutral-200/80 px-4 sm:px-8 lg:px-12 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href="/#skills-section"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-neutral-500 hover:text-[#1E60FF] transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Return to Portfolio</span>
            <span className="sm:hidden">Portfolio</span>
          </Link>

          <span className="text-neutral-300 hidden sm:inline">|</span>

          <span className="font-mono text-xs text-neutral-400 truncate hidden sm:inline">
            PROTOTYPE: <strong className="text-[#111111] font-semibold">Complementary Disciplines</strong> (02·03·04)
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href="/prototype/software-dev"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-600 hover:text-[#1E60FF] transition-colors bg-neutral-100 hover:bg-neutral-200/70 px-2.5 py-1 rounded"
          >
            <Code2 className="w-3.5 h-3.5 text-neutral-500" />
            <span className="hidden sm:inline">Software Dev Prototype</span>
            <span className="sm:hidden">Dev Prototype</span>
          </Link>

          <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-blue-50 text-[#1E60FF] border border-blue-200/70 font-semibold">
            Isolated Preview
          </span>

          <Link
            href="/#skills-section"
            className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-[#1E60FF] hover:underline"
          >
            <span>Current Homepage</span>
            <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Prototype Component */}
      <ComplementarySkillsPrototype />
    </main>
  );
}
