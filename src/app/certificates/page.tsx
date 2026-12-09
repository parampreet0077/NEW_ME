import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { certificatesData } from '@/data/certificates';
import { CertificateShowcase } from '@/components/certificates/CertificateShowcase';

export const metadata: Metadata = {
  title: 'Certificates & Credentials — Parampreet Singh',
  description:
    'Verified professional certifications, cybersecurity licenses, and technical accreditations earned by Parampreet Singh.',
};

export default function CertificatesPage() {
  return (
    <div className="w-full min-h-screen bg-white text-[#111111] selection:bg-neutral-200 selection:text-black">
      {/* ================= PAGE INTRODUCTION ================= */}
      <section className="relative w-full h-[55vh] min-h-[420px] flex flex-col items-center justify-center text-center px-6">
        <div className="absolute top-8 left-24 sm:top-12 sm:left-28">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#666666] hover:text-[#111111] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Home</span>
          </Link>
        </div>

        <h1 className="font-serif text-[#111111] font-light tracking-[0.12em] sm:tracking-[0.16em] md:tracking-[0.2em] text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-none uppercase animate-fade-in">
          CERTIFICATES
        </h1>

        <p className="font-sans text-xs sm:text-sm font-medium uppercase tracking-[0.25em] text-[#888888] mt-6 sm:mt-8">
          Verified Credentials &amp; Curriculum Reference Assets
        </p>
      </section>

      {/* ================= BRAND-INSPIRED CERTIFICATES SHOWCASE ================= */}
      <section className="w-full pb-32 sm:pb-48 space-y-0">
        {certificatesData.map((cert, index) => (
          <CertificateShowcase
            key={cert.id}
            cert={cert}
            priority={index === 0}
          />
        ))}
      </section>
    </div>
  );
}
