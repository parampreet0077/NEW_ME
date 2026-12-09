import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface ProjectCTAProps {
  heading?: string;
  description?: string;
  buttonLabel?: string;
  href?: string;
}

export function ProjectCTA({
  heading = 'Have something in mind?',
  description = "Let's turn your next idea into something real.",
  buttonLabel = 'Start a Project',
  href = '/freelance/start-project',
}: ProjectCTAProps) {
  return (
    <section className="w-full bg-[#171A2B] text-white py-24 sm:py-32 px-5 sm:px-8 lg:px-12 relative overflow-hidden">
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[260px] rounded-full bg-[#5367E8]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
        <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-[#9A8AE8]">
          Next Step
        </span>
        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-tight leading-tight">
          {heading}
        </h2>
        <p className="text-base sm:text-xl text-[#DDE5FF]/80 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        <div className="pt-3">
          <Link
            href={href}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#5367E8] text-white hover:bg-white hover:text-[#171A2B] transition-colors text-xs font-bold uppercase tracking-[0.16em]"
          >
            <span>{buttonLabel}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
