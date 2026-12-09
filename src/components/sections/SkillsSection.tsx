'use client';

import React, { useEffect, useRef, useState } from 'react';
import SoftwareDevelopment from '@/components/skills/SoftwareDevelopment';
import AIDesignSecurityShowcase from '@/components/skills/AIDesignSecurityShowcase';
import MyExpertiseHeader from '@/components/skills/MyExpertiseHeader';

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills-section"
      className="relative w-full text-[#111111] overflow-hidden"
      style={{
        background:
          'radial-gradient(760px 420px at 14% 16%, rgba(220, 223, 255, 0.45), transparent 72%), radial-gradient(700px 400px at 86% 78%, rgba(229, 240, 255, 0.55), transparent 72%), linear-gradient(180deg, #EAE7FF 0%, #F8FAFF 14%, #F2F5FF 65%, #E5F0FF 100%)',
      }}
    >
      {/* ================= 1. CLASSIC EDITORIAL HEADING (REFERENCE) ================= */}
      <MyExpertiseHeader />

      {/* ================= 2. CONNECTED EDGE-TO-EDGE DISCIPLINE BANDS ================= */}
      {/* Category 01: Software Development Tech Stack Orbit */}
      <article
        id="software-development"
        className={`w-full border-b border-slate-200/70 transition-all duration-700 ease-out delay-100 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <SoftwareDevelopment />
        </div>
      </article>

      {/* Categories 02 — 04: AI, Design & Security Interactive Capabilities Showcase */}
      <article
        id="capabilities-showcase"
        className={`w-full border-b border-slate-200/70 transition-all duration-700 ease-out delay-200 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <AIDesignSecurityShowcase />
        </div>
      </article>
    </section>
  );
}
