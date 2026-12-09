'use client';

import React from 'react';
import { CertificatesIntro } from './CertificatesIntro';
import { ContinuousCertificatesShowcase } from '@/components/certificates/ContinuousCertificatesShowcase';

export function CertificatesSection() {
  const handleScrollToShowcase = () => {
    const showcase = document.getElementById('certificates-showcase');
    if (showcase) {
      showcase.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="certificates"
      className="relative w-full text-[#111111]"
      style={{
        background:
          'radial-gradient(760px 400px at 84% 28%, rgba(220, 235, 255, 0.45), transparent 72%), radial-gradient(680px 360px at 16% 74%, rgba(234, 231, 255, 0.5), transparent 72%), linear-gradient(180deg, #E5F0FF 0%, #F8FAFF 18%, #F4F2FF 65%, #EAE7FF 100%)',
      }}
    >
      {/* 1. Cinematic Introduction */}
      <CertificatesIntro onScrollClick={handleScrollToShowcase} />

      {/* 2. Continuous Slow-Moving Auto Carousel Marquee */}
      <ContinuousCertificatesShowcase />
    </section>
  );
}
