import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Thank You — Inquiry Received | Parampreet Singh',
  description: 'Your project inquiry has been received.',
};

export default function ThankYouPage() {
  return (
    <div className="w-full bg-[#F8F7F4] text-[#202033]">
      <section className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-36 text-center space-y-8">
        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-dashed border-[#5367E8]/40" />
          <div className="w-14 h-14 rounded-full bg-[#171A2B] text-white flex items-center justify-center shadow-lg">
            <Check className="w-6 h-6 text-[#DDE5FF]" />
          </div>
        </div>

        <div className="space-y-4">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
            Inquiry Confirmed
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold text-[#202033] tracking-tight">
            Thank you for{' '}
            <span className="font-serif italic font-normal text-[#5367E8]">
              reaching out.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#707184] leading-relaxed max-w-xl mx-auto">
            Your project inquiry has been received. I&apos;ll review the details and get back to you through your preferred contact method.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-[#EEEFFA] border border-[#202033]/10 text-left max-w-xl mx-auto space-y-2">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#5367E8]">
            What Happens Next
          </span>
          <p className="text-sm text-[#202033]/85 leading-relaxed">
            I will review your project goals, scope, and timeline, and reach out to schedule a brief discussion or clarify any initial questions.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#171A2B] text-white hover:bg-[#5367E8] transition-colors text-xs font-bold uppercase tracking-[0.16em]"
          >
            <span>Return to Portfolio</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#202033] border border-[#202033]/15 hover:border-[#5367E8] hover:text-[#5367E8] transition-colors text-xs font-bold uppercase tracking-[0.16em]"
          >
            <span>Explore Projects</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
