'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { profileData } from '@/data/profile';

export function PortfolioFooter() {
  const handleBackToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const githubUrl =
    profileData.socialLinks.find((s) => s.platform === 'github')?.url ||
    'https://github.com/[placeholder-username]';
  const linkedinUrl =
    profileData.socialLinks.find((s) => s.platform === 'linkedin')?.url ||
    'https://linkedin.com/in/[placeholder-username]';
  const emailUrl = `mailto:${profileData.email}`;

  return (
    <footer
      id="footer"
      aria-label="Portfolio Footer"
      className="w-full text-[#292438] select-none py-16 sm:py-28 md:py-32 px-5 sm:px-8 lg:px-12 relative overflow-hidden"
      style={{
        background:
          'radial-gradient(680px 360px at 50% 38%, rgba(24, 36, 58, 0.045), transparent 72%), radial-gradient(760px 420px at 80% 75%, rgba(220, 235, 255, 0.45), transparent 72%), linear-gradient(180deg, #F8FAFF 0%, #EAE7FF 30%, #DCDFFF 100%)',
      }}
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* ================= 1. MAIN HEADING (CENTER ALIGNED) ================= */}
        <h2 className="text-center font-sans font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[-0.03em] leading-[1.08] max-w-4xl mx-auto flex flex-col items-center">
          <span className="text-[#292438]">GOT AN IDEA?</span>
          <span className="text-[#292438]">LET&apos;S BUILD</span>
          <span className="font-serif italic font-normal text-[#6551B5] tracking-tight mt-1">
            SOMETHING GREAT.
          </span>
        </h2>

        {/* ================= 2. SUPPORTING TEXT ================= */}
        <p className="text-center text-[#817795] text-base sm:text-lg md:text-xl font-normal max-w-xl mx-auto mt-6 sm:mt-8 leading-relaxed">
          Good ideas deserve to become real experiences. Let&apos;s make yours happen.
        </p>

        {/* ================= 3. CENTERED CTA BUTTON ================= */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2.5 px-8 sm:px-10 py-4 sm:py-4.5 rounded-full bg-[#6551B5] hover:bg-[#523EA1] text-white font-bold text-xs sm:text-sm uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_4px_20px_-4px_rgba(101,81,181,0.30)] hover:shadow-[0_8px_25px_-4px_rgba(101,81,181,0.45)] active:scale-[0.98]"
            aria-label="Let's Talk — Navigate to Contact"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* ================= 4. NAVIGATION & SOCIAL GROUPS ================= */}
        <div className="w-full border-t border-[#D4CCE5] mt-16 sm:mt-20 md:mt-24 pt-12 sm:pt-16" />

        <div className="w-full max-w-2xl mx-auto flex flex-col sm:flex-row items-center sm:items-start justify-center gap-12 sm:gap-24 md:gap-32 text-center sm:text-left">
          {/* Group 1: EXPLORE */}
          <div className="space-y-4 flex flex-col items-center sm:items-start">
            <h3 className="text-xs font-mono font-bold tracking-[0.25em] text-[#817795] uppercase">
              EXPLORE
            </h3>
            <ul className="space-y-3 flex flex-col items-center sm:items-start">
              <li>
                <Link
                  href="/"
                  className="text-sm font-medium text-[#292438] hover:text-[#6551B5] transition-colors duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="text-sm font-medium text-[#292438] hover:text-[#6551B5] transition-colors duration-200"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/certificates"
                  className="text-sm font-medium text-[#292438] hover:text-[#6551B5] transition-colors duration-200"
                >
                  Certificates
                </Link>
              </li>
              <li>
                <Link
                  href="/freelance"
                  className="text-sm font-medium text-[#292438] hover:text-[#6551B5] transition-colors duration-200"
                >
                  Freelance
                </Link>
              </li>
            </ul>
          </div>

          {/* Group 2: CONNECT */}
          <div className="space-y-4 flex flex-col items-center sm:items-start">
            <h3 className="text-xs font-mono font-bold tracking-[0.25em] text-[#817795] uppercase">
              CONNECT
            </h3>
            <ul className="space-y-3 flex flex-col items-center sm:items-start">
              <li>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#292438] hover:text-[#6551B5] transition-colors duration-200"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </li>
              <li>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#292438] hover:text-[#6551B5] transition-colors duration-200"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </li>
              <li>
                <a
                  href={emailUrl}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#292438] hover:text-[#6551B5] transition-colors duration-200"
                >
                  <span>Email</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ================= 5. BRANDING, COPYRIGHT & BACK TO TOP ================= */}
        <div className="w-full border-t border-[#D4CCE5] mt-12 sm:mt-16 pt-8 sm:pt-10" />

        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          {/* Personal Branding & Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <span className="font-serif font-bold text-lg sm:text-xl text-[#292438] tracking-tight">
              PARAMPREET SINGH.
            </span>
            <span className="text-[11px] font-mono text-[#817795] tracking-widest uppercase">
              © 2026 ALL RIGHTS RESERVED.
            </span>
          </div>

          {/* Back to Top Action */}
          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex items-center gap-2 min-h-[44px] px-2 text-xs font-mono uppercase tracking-[0.2em] text-[#817795] hover:text-[#6551B5] transition-colors duration-200 cursor-pointer focus:outline-none"
            aria-label="Back to top of page"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-1 text-[#6551B5]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
