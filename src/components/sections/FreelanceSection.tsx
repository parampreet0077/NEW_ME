'use client';

import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { DM_Sans } from 'next/font/google';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export function FreelanceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.15 }
    );

    const current = sectionRef.current;
    if (current) observer.observe(current);

    return () => {
      if (current) observer.unobserve(current);
    };
  }, [isVisible]);

  return (
    <section
      ref={sectionRef}
      id="freelance"
      aria-label="Freelance Services Introduction"
      className={`${dmSans.className} relative w-full min-h-[85vh] sm:min-h-[90vh] flex items-center justify-center py-28 sm:py-36 md:py-44 px-6 sm:px-8 lg:px-12 select-none overflow-hidden bg-gradient-to-b from-[#EAE7FF] via-[#DCEBFF] to-[#F8FAFF]`}
    >
      {/* ================= 1. REFINED LIGHT-BLUE AMBIENT ATMOSPHERE ================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {/* Central Icy Blue Radial Wash */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[960px] h-[550px] sm:h-[720px] bg-[radial-gradient(ellipse_at_center,_rgba(224,242,254,0.75)_0%,_rgba(186,230,253,0.35)_40%,_transparent_70%)]" />

        {/* Top-Left Sky Blue Ambient Tint */}
        <div className="absolute top-10 left-8 sm:left-24 w-[420px] h-[420px] bg-[radial-gradient(ellipse_at_center,_rgba(199,226,254,0.35)_0%,_transparent_65%)]" />

        {/* Bottom-Right Powder Blue Accent */}
        <div className="absolute bottom-10 right-8 sm:right-24 w-[480px] h-[480px] bg-[radial-gradient(ellipse_at_center,_rgba(219,234,254,0.40)_0%,_transparent_65%)]" />

        {/* Floating Ambient Subtle Nodes (Light-Blue, Restrained) */}
        <div className="absolute top-20 sm:top-28 left-8 sm:left-24 w-14 h-14 sm:w-16 sm:h-16 rounded-3xl border border-[#BAE6FD]/60 bg-[#E0F2FE]/40 animate-float-gentle opacity-60" />
        <div
          className="absolute bottom-20 sm:bottom-28 right-8 sm:right-24 w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#93C5FD]/45 bg-[#DBEAFE]/35 animate-float-gentle-alt opacity-55"
          style={{ animationDelay: '2s' }}
        />

        {/* Soft Boundary Top & Bottom Fades into Lavender Blue Flow */}
        <div className="absolute inset-x-0 top-0 h-28 sm:h-40 bg-gradient-to-b from-[#EAE7FF] via-[#EAE7FF]/70 to-transparent z-10" />
        <div className="absolute inset-x-0 bottom-0 h-28 sm:h-40 bg-gradient-to-t from-[#F8FAFF] via-[#F8FAFF]/70 to-transparent z-10" />
      </div>

      {/* ================= 2. MAIN EDITORIAL CONTENT ================= */}
      <div className="relative z-20 max-w-5xl mx-auto flex flex-col items-center text-center space-y-8 sm:space-y-10 md:space-y-12">
        {/* Availability Indicator */}
        <div
          className={`transition-all duration-700 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '150ms' }}
        >
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-[#BAE6FD] shadow-[0_2px_12px_-3px_rgba(2,132,199,0.12)]">
            <span className="w-2 h-2 rounded-full bg-[#0284C7] animate-pulse" aria-hidden="true" />
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[#0369A1]">
              AVAILABLE FOR SELECT PROJECTS
            </span>
          </div>
        </div>

        {/* Main Heading: Large and Dominant */}
        <h2
          className={`text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold text-[#0F172A] tracking-[-0.03em] leading-[1.02] max-w-5xl transition-all duration-1000 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '350ms' }}
        >
          LET&apos;S WORK TOGETHER.
        </h2>

        {/* Supporting Text Presentation (Animated) */}
        <div className="space-y-4 sm:space-y-5 max-w-3xl">
          {/* Primary Line */}
          <p
            className={`text-lg sm:text-2xl md:text-3xl font-semibold text-[#1E293B] tracking-tight transition-all duration-800 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '600ms' }}
          >
            Have an idea? Let&apos;s make it happen.
          </p>

          {/* Description */}
          <p
            className={`text-sm sm:text-base md:text-lg text-[#475569] font-normal leading-relaxed max-w-2xl mx-auto transition-all duration-800 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ transitionDelay: '800ms' }}
          >
            I collaborate on websites, full-stack applications and AI-powered solutions, helping turn ideas into practical digital experiences.
          </p>
        </div>

        {/* Call to Action */}
        <div
          className={`pt-2 sm:pt-4 transition-all duration-800 ease-out ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '1000ms' }}
        >
          <Link
            href="/freelance"
            className="group inline-flex items-center gap-3 px-7 sm:px-9 py-4 sm:py-4.5 rounded-full bg-white/95 hover:bg-[#0284C7] text-[#0369A1] hover:text-white border border-[#BAE6FD] hover:border-[#0284C7] shadow-[0_4px_20px_-4px_rgba(2,132,199,0.15)] hover:shadow-[0_8px_30px_-4px_rgba(2,132,199,0.35)] transition-all duration-300 font-bold text-xs sm:text-sm uppercase tracking-[0.16em] active:scale-[0.98]"
            aria-label="Explore Freelance Services"
          >
            <span>EXPLORE FREELANCE SERVICES</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#0284C7] group-hover:text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
}
