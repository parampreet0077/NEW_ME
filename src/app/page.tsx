import React from 'react';
import type { Metadata } from 'next';
import { WelcomeScreen } from '@/components/sections/WelcomeScreen';
import { IntroductionSection } from '@/components/sections/IntroductionSection';
import { ProjectsTeaserSection } from '@/components/sections/ProjectsTeaserSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { CertificatesSection } from '@/components/sections/CertificatesSection';
import { FreelanceSection } from '@/components/sections/FreelanceSection';
import { PortfolioFooter } from '@/components/sections/PortfolioFooter';

export const metadata: Metadata = {
  title: 'Parampreet Singh — Developer · Creative Thinker',
  description:
    'Personal portfolio of Parampreet Singh. Building digital experiences, solving real problems, and exploring what’s next in technology.',
};

export default function HomePage() {
  return (
    <>
      {/* 1. Welcome Screen (Preserved exactly as approved) */}
      <WelcomeScreen targetSectionId="introduction-section" durationMs={3000} />

      {/* 2. Personal Introduction Section (Preserved exactly as approved) */}
      <IntroductionSection id="introduction-section" />

      {/* Layered Lavender Blue Flow Background System for Post-Intro Home Page Sections */}
      <div className="relative overflow-hidden bg-[#F8FAFF]">
        {/* Delicate Dotted Editorial Texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage: 'radial-gradient(rgba(24, 36, 58, 0.07) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Subtle Lavender & Misty Blue Atmospheric Mesh Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(860px 480px at 84% 10%, rgba(220, 235, 255, 0.45), transparent 72%), radial-gradient(820px 460px at 14% 36%, rgba(234, 231, 255, 0.48), transparent 72%), radial-gradient(840px 480px at 82% 66%, rgba(220, 223, 255, 0.42), transparent 72%), radial-gradient(760px 420px at 20% 90%, rgba(229, 240, 255, 0.45), transparent 72%)',
          }}
        />

        {/* 3. Homepage Projects Section (Minimal, premium, editorial typography with typing effect) */}
        <ProjectsTeaserSection />

        {/* 4. Skills & Expertise Section (Classic white editorial architecture) */}
        <SkillsSection />

        {/* 5. Certificates Section (Cinematic intro + vertical showcase) */}
        <CertificatesSection />

        {/* 6. Freelance Section (Light blue editorial theme & animated typography) */}
        <FreelanceSection />

        {/* 7. Portfolio Footer (Final section: soft lavender editorial theme) */}
        <PortfolioFooter />
      </div>
    </>
  );
}
