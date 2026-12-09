import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Calendar, Hash, Award, Clock } from 'lucide-react';
import { certificatesData } from '@/data/certificates';
import { CertificateEnvironment } from '@/components/certificates/CertificateEnvironment';

interface CertificateDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return certificatesData.map((cert) => ({
    slug: cert.slug,
  }));
}

export async function generateMetadata({
  params,
}: CertificateDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cert = certificatesData.find((c) => c.slug === slug);

  if (!cert) {
    return {
      title: 'Certificate Not Found — Parampreet Singh',
    };
  }

  return {
    title: `${cert.title} — Parampreet Singh`,
    description: cert.shortDescription,
  };
}

export default async function CertificateDetailPage({
  params,
}: CertificateDetailPageProps) {
  const { slug } = await params;
  const cert = certificatesData.find((c) => c.slug === slug);

  if (!cert) {
    notFound();
  }

  const isDcsc = cert.theme === 'dcsc';
  const isPython = cert.theme === 'python';
  const isMongodb = cert.theme === 'mongodb';
  const isCpp = cert.theme === 'cpp-iit';
  const isThiranexFullstack = cert.theme === 'thiranex-fullstack';
  const isThiranexCyber = cert.theme === 'thiranex-cyber';

  // Compute theme-specific page background classes
  let pageBgClass = 'relative w-full min-h-screen text-[#111111] py-12 sm:py-20 overflow-hidden';
  if (isDcsc) {
    pageBgClass = 'relative w-full min-h-screen bg-[#0B0F14] text-neutral-100 selection:bg-emerald-500/30 selection:text-emerald-200 py-12 sm:py-20 overflow-hidden';
  } else if (isPython) {
    pageBgClass = 'relative w-full min-h-screen bg-gradient-to-b from-[#F2F7FC] via-[#FAF9F2] to-[#F3F7FB] text-[#111111] selection:bg-amber-100 selection:text-black py-12 sm:py-20 overflow-hidden';
  } else if (isMongodb) {
    pageBgClass = 'relative w-full min-h-screen bg-gradient-to-b from-[#F0FDF4] via-[#F7FEE7] to-[#F0FDF4] text-[#111111] selection:bg-emerald-100 selection:text-black py-12 sm:py-20 overflow-hidden';
  } else if (isCpp) {
    pageBgClass = 'relative w-full min-h-screen bg-gradient-to-b from-[#F0FDFA] via-[#F8FAFC] to-[#EFF6FF] text-[#111111] selection:bg-teal-100 selection:text-black py-12 sm:py-20 overflow-hidden';
  } else if (isThiranexFullstack) {
    pageBgClass = 'relative w-full min-h-screen bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-[#F0F9FF] text-[#111111] selection:bg-blue-100 selection:text-black py-12 sm:py-20 overflow-hidden';
  } else if (isThiranexCyber) {
    pageBgClass = 'relative w-full min-h-screen bg-gradient-to-b from-[#EEF2FF] via-[#F8FAFC] to-[#F1F5F9] text-[#111111] selection:bg-indigo-100 selection:text-black py-12 sm:py-20 overflow-hidden';
  }

  // Accent styling for badges, checkmarks and card containers
  const accentColorClass = isDcsc
    ? 'text-emerald-400'
    : isPython
    ? 'text-[#306998]'
    : isMongodb
    ? 'text-[#059669]'
    : isCpp
    ? 'text-teal-700'
    : isThiranexFullstack
    ? 'text-[#2563EB]'
    : isThiranexCyber
    ? 'text-[#4F46E5]'
    : 'text-[#1E60FF]';

  const cardContainerClass = isDcsc
    ? 'space-y-4 rounded-2xl bg-[#121820]/90 backdrop-blur-md border border-emerald-900/40 p-6 sm:p-8 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.5)]'
    : isPython
    ? 'space-y-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-blue-100/80 p-6 sm:p-8 shadow-[0_4px_20px_-8px_rgba(48,105,152,0.06)]'
    : isMongodb
    ? 'space-y-4 rounded-2xl bg-white/85 backdrop-blur-sm border border-emerald-100 p-6 sm:p-8 shadow-[0_4px_20px_-8px_rgba(0,237,100,0.08)]'
    : isCpp
    ? 'space-y-4 rounded-2xl bg-white/85 backdrop-blur-sm border border-teal-100 p-6 sm:p-8 shadow-[0_4px_20px_-8px_rgba(13,148,136,0.08)]'
    : isThiranexFullstack
    ? 'space-y-4 rounded-2xl bg-white/85 backdrop-blur-sm border border-blue-100 p-6 sm:p-8 shadow-[0_4px_20px_-8px_rgba(37,99,235,0.08)]'
    : isThiranexCyber
    ? 'space-y-4 rounded-2xl bg-white/85 backdrop-blur-sm border border-indigo-100 p-6 sm:p-8 shadow-[0_4px_20px_-8px_rgba(79,70,229,0.08)]'
    : 'space-y-4 rounded-2xl bg-white/80 backdrop-blur-sm border border-neutral-200/80 p-6 sm:p-8 shadow-sm';

  const checkItemClass = isDcsc
    ? 'flex items-start gap-3 p-4 rounded-xl border border-emerald-900/50 bg-[#17202B]/80 shadow-sm'
    : isPython
    ? 'flex items-start gap-3 p-4 rounded-xl border border-blue-100/80 bg-white/90 shadow-sm'
    : isMongodb
    ? 'flex items-start gap-3 p-4 rounded-xl border border-emerald-100 bg-white/90 shadow-sm'
    : isCpp
    ? 'flex items-start gap-3 p-4 rounded-xl border border-teal-100 bg-white/90 shadow-sm'
    : isThiranexFullstack
    ? 'flex items-start gap-3 p-4 rounded-xl border border-blue-100 bg-white/90 shadow-sm'
    : isThiranexCyber
    ? 'flex items-start gap-3 p-4 rounded-xl border border-indigo-100 bg-white/90 shadow-sm'
    : 'flex items-start gap-3 p-4 rounded-xl border border-neutral-200/70 bg-neutral-50/60';

  return (
    <main className={pageBgClass}>
      {/* ================= FULL-PAGE BRAND ENVIRONMENT DECORATION ================= */}

      {/* 01. MONGODB DECORATION */}
      {isMongodb && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
          <div className="absolute top-0 left-0 w-[650px] h-[650px] bg-[radial-gradient(ellipse_at_center,_rgba(0,237,100,0.16)_0%,_rgba(2,52,48,0.05)_45%,_transparent_70%)]" />
          <div className="absolute top-[35%] right-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.14)_0%,_transparent_65%)]" />
          <div className="absolute bottom-0 left-1/3 w-[700px] h-[700px] bg-[radial-gradient(ellipse_at_center,_rgba(0,237,100,0.12)_0%,_transparent_70%)]" />

          {/* Floating Leaves */}
          <svg className="absolute top-44 left-8 sm:left-14 w-9 h-9 text-[#00ED64] opacity-35 animate-float-gentle" viewBox="0 0 32 32" fill="currentColor">
            <path d="M16 2C16 2 28 12 28 20C28 26.6 22.6 30 16 30C9.4 30 4 26.6 4 20C4 12 16 2 16 2Z" />
            <path d="M16 2V30" stroke="#023430" strokeWidth="1.5" strokeOpacity="0.3" />
          </svg>
          <svg className="absolute top-1/3 right-10 sm:right-20 w-11 h-11 text-[#059669] opacity-30 animate-float-gentle-alt" style={{ animationDelay: '1.8s' }} viewBox="0 0 32 32" fill="currentColor">
            <path d="M16 2C16 2 28 12 28 20C28 26.6 22.6 30 16 30C9.4 30 4 26.6 4 20C4 12 16 2 16 2Z" />
          </svg>
          <svg className="absolute bottom-40 right-14 w-8 h-8 text-[#00ED64] opacity-30 animate-float-gentle" style={{ animationDelay: '3.2s' }} viewBox="0 0 32 32" fill="currentColor">
            <path d="M16 2C16 2 28 12 28 20C28 26.6 22.6 30 16 30C9.4 30 4 26.6 4 20C4 12 16 2 16 2Z" />
          </svg>
        </div>
      )}

      {/* 02. PYTHON DECORATION (PRESERVED APPROVED IMPLEMENTATION) */}
      {isPython && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
          <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(48,105,152,0.22)_0%,_rgba(55,118,171,0.08)_45%,_transparent_70%)]" />
          <div className="absolute top-[25%] right-0 w-[650px] h-[650px] bg-[radial-gradient(ellipse_at_center,_rgba(255,212,59,0.22)_0%,_rgba(245,176,0,0.08)_45%,_transparent_70%)]" />
          <div className="absolute bottom-0 left-1/4 w-[700px] h-[700px] bg-[radial-gradient(ellipse_at_center,_rgba(48,105,152,0.18)_0%,_rgba(255,212,59,0.10)_40%,_transparent_70%)]" />

          {/* Floating Subtle Python Logo on Left Side of Page */}
          <div className="absolute top-48 left-6 sm:left-12 w-20 h-20 opacity-30 animate-float-gentle">
            <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
              <path
                fill="#3776AB"
                d="M54.5 5C29.6 5 31.1 15.8 31.1 15.8l.03 11.2h23.7v3.4H21.2S5 28.5 5 53.4c0 24.8 14.2 23.9 14.2 23.9h8.5v-12s-.5-14.2 13.9-14.2h23.8s13.3.2 13.3-13V18.3S81.9 5 54.5 5zm-13 7.8c2.6 0 4.8 2.1 4.8 4.8s-2.1 4.8-4.8 4.8-4.8-2.1-4.8-4.8 2.1-4.8 4.8-4.8z"
              />
              <path
                fill="#FFD43B"
                d="M55.5 105c24.9 0 23.4-10.8 23.4-10.8l-.03-11.2H55.2v-3.4h33.6S105 81.5 105 56.6c0-24.8-14.2-23.9-14.2-23.9h-8.5v12s.5 14.2-13.9 14.2H44.6s-13.3-.2-13.3 13v19.8S28.1 105 55.5 105zm13-7.8c-2.6 0-4.8-2.1-4.8-4.8s2.1-4.8 4.8-4.8 4.8 2.1 4.8 4.8-2.1 4.8-4.8 4.8z"
              />
            </svg>
          </div>

          {/* Floating Subtle Python Logo on Bottom Right of Page */}
          <div
            className="absolute bottom-40 right-8 sm:right-16 w-24 h-24 opacity-25 animate-float-gentle-alt"
            style={{ animationDelay: '2s' }}
          >
            <svg viewBox="0 0 110 110" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
              <path
                fill="#3776AB"
                d="M54.5 5C29.6 5 31.1 15.8 31.1 15.8l.03 11.2h23.7v3.4H21.2S5 28.5 5 53.4c0 24.8 14.2 23.9 14.2 23.9h8.5v-12s-.5-14.2 13.9-14.2h23.8s13.3.2 13.3-13V18.3S81.9 5 54.5 5zm-13 7.8c2.6 0 4.8 2.1 4.8 4.8s-2.1 4.8-4.8 4.8-4.8-2.1-4.8-4.8 2.1-4.8 4.8-4.8z"
              />
              <path
                fill="#FFD43B"
                d="M55.5 105c24.9 0 23.4-10.8 23.4-10.8l-.03-11.2H55.2v-3.4h33.6S105 81.5 105 56.6c0-24.8-14.2-23.9-14.2-23.9h-8.5v12s.5 14.2-13.9 14.2H44.6s-13.3-.2-13.3 13v19.8S28.1 105 55.5 105zm13-7.8c-2.6 0-4.8-2.1-4.8-4.8s2.1-4.8 4.8-4.8 4.8 2.1 4.8 4.8-2.1 4.8-4.8 4.8z"
              />
            </svg>
          </div>

          <div className="absolute top-28 right-24 w-12 h-12 rounded-2xl border border-[#306998]/40 bg-[#306998]/12 animate-float-gentle" />
          <div className="absolute top-2/3 left-16 w-14 h-14 rounded-full border border-[#FFD43B]/60 bg-[#FFD43B]/20 animate-float-gentle-alt" />
        </div>
      )}

      {/* 03. DCSC CYBERSECURITY DECORATION (LINUX TERMINAL ENVIRONMENT) */}
      {isDcsc && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
          <div className="absolute top-0 left-0 w-[700px] h-[700px] bg-[radial-gradient(ellipse_at_center,_rgba(34,197,94,0.12)_0%,_rgba(15,23,42,0.4)_50%,_transparent_75%)]" />
          <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.10)_0%,_transparent_65%)]" />
          <div className="absolute bottom-0 left-1/4 w-[750px] h-[750px] bg-[radial-gradient(ellipse_at_center,_rgba(34,197,94,0.08)_0%,_transparent_70%)]" />

          {/* Glowing Terminal Commands in Detail Page Background (Desktop & Tablet) */}
          <div className="hidden sm:block absolute top-44 left-6 sm:left-14 font-mono text-xs text-emerald-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)] bg-black/60 px-3 py-1.5 rounded-md border border-emerald-900/50 opacity-80 animate-float-gentle">
            <span className="text-emerald-500 font-bold">user@kali</span>:<span className="text-blue-400">~</span>$ <span className="text-emerald-300">whoami</span>
            <div className="text-emerald-400/90 text-[11px] pt-0.5">parampreet_singh</div>
          </div>

          <div className="hidden sm:block absolute top-1/2 right-6 sm:right-16 font-mono text-xs text-emerald-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)] bg-black/60 px-3 py-1.5 rounded-md border border-emerald-900/50 opacity-80 animate-float-gentle-alt" style={{ animationDelay: '2s' }}>
            <span className="text-red-400 font-bold">root@kali</span>:<span className="text-blue-400">~</span># <span className="text-emerald-300">nmap -sV target</span>
            <div className="text-emerald-300/90 text-[11px] pt-0.5">[+] 443/tcp OPEN ssl/https</div>
          </div>

          <div className="hidden sm:block absolute bottom-44 left-10 font-mono text-xs text-emerald-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)] bg-black/60 px-3 py-1.5 rounded-md border border-emerald-900/50 opacity-80 animate-float-gentle" style={{ animationDelay: '3.5s' }}>
            <span className="text-emerald-400 font-bold">dcsc@audit</span>:<span className="text-blue-400">~</span># <span className="text-emerald-300">burpsuite --intercept</span>
            <span className="inline-block w-2 h-3.5 bg-emerald-400 animate-cursor ml-1" />
          </div>

          {/* Sonar Radar Circles */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full border border-emerald-500/10 pointer-events-none" />
        </div>
      )}

      {/* 04. C++ IIT BOMBAY DECORATION */}
      {isCpp && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
          <div className="absolute top-0 left-0 w-[650px] h-[650px] bg-[radial-gradient(ellipse_at_center,_rgba(13,148,136,0.16)_0%,_rgba(6,95,70,0.06)_45%,_transparent_70%)]" />
          <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(30,58,138,0.12)_0%,_transparent_65%)]" />
          <div className="absolute bottom-0 left-1/4 w-[700px] h-[700px] bg-[radial-gradient(ellipse_at_center,_rgba(13,148,136,0.10)_0%,_transparent_70%)]" />

          {/* Dot matrix texture */}
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: 'radial-gradient(#0D9488 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* Code fragments */}
          <div className="hidden sm:block absolute top-44 left-8 sm:left-14 font-mono text-xs text-teal-800/70 space-y-1 animate-float-gentle">
            <div><span className="text-teal-900 font-bold">#include</span> &lt;iostream&gt;</div>
            <div className="text-[11px] text-teal-700/80">template &lt;typename T&gt;</div>
          </div>
          <div className="hidden sm:block absolute top-1/2 right-10 sm:right-16 font-mono text-xs text-blue-900/70 animate-float-gentle-alt" style={{ animationDelay: '1.8s' }}>
            <div><span className="text-blue-950 font-bold">std::vector</span>&lt;int&gt; memory;</div>
            <div className="text-[11px] text-teal-800/80">{`// Spoken Tutorial · IIT Bombay`}</div>
          </div>
        </div>
      )}

      {/* 05. THIRANEX FULL STACK DECORATION */}
      {isThiranexFullstack && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
          <div className="absolute top-0 left-0 w-[650px] h-[650px] bg-[radial-gradient(ellipse_at_center,_rgba(37,99,235,0.16)_0%,_rgba(30,58,138,0.08)_45%,_transparent_70%)]" />
          <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(6,182,212,0.12)_0%,_transparent_65%)]" />
          <div className="absolute bottom-0 left-1/4 w-[700px] h-[700px] bg-[radial-gradient(ellipse_at_center,_rgba(37,99,235,0.10)_0%,_transparent_70%)]" />

          {/* Architectural circuit grid */}
          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #2563EB 1px, transparent 1px), linear-gradient(to bottom, #2563EB 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Engineering tags */}
          <div className="hidden sm:block absolute top-44 left-8 sm:left-14 font-mono text-xs text-blue-800/75 space-y-1 animate-float-gentle">
            <div><span className="text-blue-950 font-bold">GET</span> /api/v1/services</div>
            <div className="text-[11px] text-blue-600/80 font-semibold">[200 OK] Deployment Ready</div>
          </div>
          <div className="hidden sm:block absolute top-1/2 right-10 sm:right-16 font-mono text-xs text-blue-900/75 animate-float-gentle-alt" style={{ animationDelay: '2s' }}>
            &lt;Component lifecycle=&quot;mounted&quot; /&gt;
          </div>
        </div>
      )}

      {/* 06. THIRANEX CYBERSECURITY DECORATION */}
      {isThiranexCyber && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
          <div className="absolute top-0 left-0 w-[650px] h-[650px] bg-[radial-gradient(ellipse_at_center,_rgba(49,46,129,0.15)_0%,_rgba(79,70,229,0.07)_45%,_transparent_70%)]" />
          <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(14,165,233,0.10)_0%,_transparent_65%)]" />
          <div className="absolute bottom-0 left-1/4 w-[700px] h-[700px] bg-[radial-gradient(ellipse_at_center,_rgba(49,46,129,0.10)_0%,_transparent_70%)]" />

          {/* Shield contour lattice */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'linear-gradient(45deg, #4338CA 25%, transparent 25%), linear-gradient(-45deg, #4338CA 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #4338CA 75%), linear-gradient(-45deg, transparent 75%, #4338CA 75%)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Threat monitoring tags */}
          <div className="hidden sm:block absolute top-44 left-8 sm:left-14 font-mono text-xs text-indigo-900/75 space-y-1 animate-float-gentle">
            <div><span className="text-indigo-950 font-bold">[PKT_INSPECT]</span> INGRESS: ALLOW</div>
            <div className="text-[11px] text-indigo-600/80 font-medium">SOC Surveillance Active</div>
          </div>
          <div className="hidden sm:block absolute top-1/2 right-10 sm:right-16 font-mono text-xs text-indigo-900/75 animate-float-gentle-alt" style={{ animationDelay: '2.2s' }}>
            [SECURITY_ALERT] 0 CRITICALS
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Navigation / Return Link */}
        <div className="mb-8 sm:mb-12">
          <Link
            href="/#certificates"
            className={
              isDcsc
                ? 'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 hover:text-emerald-300 transition-colors group'
                : isPython
                ? 'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#306998] hover:text-[#1E415E] transition-colors group'
                : 'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#666666] hover:text-[#111111] transition-colors group'
            }
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to Certificates</span>
          </Link>
        </div>

        {/* ================= CERTIFICATE HEADER ================= */}
        <header
          className={
            isDcsc
              ? 'border-b border-emerald-900/50 pb-8 sm:pb-12 space-y-4'
              : 'border-b border-neutral-200/90 pb-8 sm:pb-12 space-y-4'
          }
        >
          <div className="flex items-center gap-3">
            <span
              className={
                isDcsc
                  ? 'font-mono text-xs sm:text-sm font-bold text-emerald-400 tracking-wider'
                  : isPython
                  ? 'font-mono text-xs sm:text-sm font-bold text-[#306998] tracking-wider'
                  : isMongodb
                  ? 'font-mono text-xs sm:text-sm font-bold text-[#059669] tracking-wider'
                  : isCpp
                  ? 'font-mono text-xs sm:text-sm font-bold text-teal-700 tracking-wider'
                  : isThiranexFullstack
                  ? 'font-mono text-xs sm:text-sm font-bold text-[#2563EB] tracking-wider'
                  : isThiranexCyber
                  ? 'font-mono text-xs sm:text-sm font-bold text-[#4F46E5] tracking-wider'
                  : 'font-mono text-xs sm:text-sm font-bold text-[#1E60FF] tracking-wider'
              }
            >
              CERTIFICATE {cert.number}
            </span>
            {cert.assetType === 'course-reference' ? (
              <span
                className={
                  isDcsc
                    ? 'text-[10px] font-mono uppercase tracking-wider text-emerald-300 bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-800/80'
                    : 'text-[10px] font-mono uppercase tracking-wider text-amber-700 bg-amber-50/90 px-2.5 py-0.5 rounded-full border border-amber-200/80'
                }
              >
                Course Reference Asset · Official Document Pending
              </span>
            ) : (
              <span
                className={
                  isDcsc
                    ? 'text-[10px] font-mono uppercase tracking-wider text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-700/80'
                    : 'text-[10px] font-mono uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/80'
                }
              >
                Verified Certificate Document
              </span>
            )}
          </div>

          <h1
            className={
              isDcsc
                ? 'font-serif text-[#F8FAFC] font-light text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight'
                : 'font-serif text-[#111111] font-light text-3xl sm:text-5xl md:text-6xl tracking-tight leading-tight'
            }
          >
            {cert.title}
          </h1>

          <p
            className={
              isDcsc
                ? 'font-sans text-base sm:text-lg text-neutral-300 font-medium'
                : 'font-sans text-base sm:text-lg text-neutral-600 font-medium'
            }
          >
            {cert.organization}
          </p>

          {/* Verified Metadata Row if available */}
          {cert.verifiedDetails && (
            <div
              className={
                isDcsc
                  ? 'flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-neutral-400'
                  : 'flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-neutral-500'
              }
            >
              {cert.verifiedDetails.issueDate && (
                <div className="flex items-center gap-1.5">
                  <Calendar className={isDcsc ? 'w-3.5 h-3.5 text-emerald-400' : 'w-3.5 h-3.5 text-neutral-400'} />
                  <span>Issued: {cert.verifiedDetails.issueDate}</span>
                </div>
              )}
              {cert.verifiedDetails.duration && (
                <div className="flex items-center gap-1.5">
                  <Clock className={isDcsc ? 'w-3.5 h-3.5 text-emerald-400' : 'w-3.5 h-3.5 text-neutral-400'} />
                  <span>Duration: {cert.verifiedDetails.duration}</span>
                </div>
              )}
              {cert.verifiedDetails.credentialId && (
                <div className="flex items-center gap-1.5">
                  <Hash className={isDcsc ? 'w-3.5 h-3.5 text-emerald-400' : 'w-3.5 h-3.5 text-neutral-400'} />
                  <span>ID: {cert.verifiedDetails.credentialId}</span>
                </div>
              )}
              {cert.verifiedDetails.score && (
                <div className="flex items-center gap-1.5">
                  <Award className={isDcsc ? 'w-3.5 h-3.5 text-emerald-400' : 'w-3.5 h-3.5 text-neutral-400'} />
                  <span>Score: {cert.verifiedDetails.score}</span>
                </div>
              )}
            </div>
          )}
        </header>

        {/* ================= BRAND-INSPIRED CERTIFICATE VIEWER ================= */}
        <section className="my-10 sm:my-14 w-full">
          <CertificateEnvironment
            theme={cert.theme}
            className="rounded-2xl sm:rounded-3xl py-12 sm:py-16 md:py-20"
          >
            <div className="w-full relative aspect-[16/11] sm:aspect-[16/10] flex items-center justify-center p-4">
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain p-2"
                priority
              />
            </div>
          </CertificateEnvironment>

          {cert.officialNote && (
            <p className={isDcsc ? 'text-xs text-neutral-500 italic text-center mt-3' : 'text-xs text-neutral-400 italic text-center mt-3'}>
              {cert.officialNote}
            </p>
          )}
        </section>

        {/* ================= DETAILED SECTIONS ================= */}
        <div
          className={
            isDcsc
              ? 'space-y-12 sm:space-y-16 border-t border-emerald-900/50 pt-10 sm:pt-14'
              : 'space-y-12 sm:space-y-16 border-t border-neutral-200/90 pt-10 sm:pt-14'
          }
        >
          {/* 1. ABOUT THIS CERTIFICATION */}
          <section className={cardContainerClass}>
            <h2
              className={
                isDcsc
                  ? 'text-xs sm:text-sm font-mono font-bold tracking-[0.2em] uppercase text-emerald-400/80'
                  : 'text-xs sm:text-sm font-mono font-bold tracking-[0.2em] uppercase text-neutral-400'
              }
            >
              ABOUT THIS CERTIFICATION
            </h2>
            <p
              className={
                isDcsc
                  ? 'text-base sm:text-lg text-neutral-200 leading-relaxed max-w-3xl'
                  : 'text-base sm:text-lg text-neutral-700 leading-relaxed max-w-3xl'
              }
            >
              {cert.aboutDescription}
            </p>
          </section>

          {/* 2. WHAT I LEARNED */}
          <section className={cardContainerClass}>
            <h2
              className={
                isDcsc
                  ? 'text-xs sm:text-sm font-mono font-bold tracking-[0.2em] uppercase text-emerald-400/80'
                  : 'text-xs sm:text-sm font-mono font-bold tracking-[0.2em] uppercase text-neutral-400'
              }
            >
              WHAT I LEARNED
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-3xl pt-2">
              {cert.learningPoints.map((item, idx) => (
                <div key={idx} className={checkItemClass}>
                  <CheckCircle2 className={`w-4 h-4 ${accentColorClass} shrink-0 mt-0.5`} />
                  <span
                    className={
                      isDcsc
                        ? 'text-xs sm:text-sm text-neutral-200 leading-normal font-medium'
                        : 'text-xs sm:text-sm text-neutral-800 leading-normal font-medium'
                    }
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* 3. DETAILED DESCRIPTION */}
          <section className={cardContainerClass}>
            <h2
              className={
                isDcsc
                  ? 'text-xs sm:text-sm font-mono font-bold tracking-[0.2em] uppercase text-emerald-400/80'
                  : 'text-xs sm:text-sm font-mono font-bold tracking-[0.2em] uppercase text-neutral-400'
              }
            >
              DETAILED DESCRIPTION
            </h2>
            <p
              className={
                isDcsc
                  ? 'text-sm sm:text-base text-neutral-300 leading-relaxed max-w-3xl'
                  : 'text-sm sm:text-base text-neutral-600 leading-relaxed max-w-3xl'
              }
            >
              {cert.detailedDescription}
            </p>
          </section>

          {/* 4. RETURN NAVIGATION */}
          <footer
            className={
              isDcsc
                ? 'pt-8 border-t border-emerald-900/50 flex items-center justify-between'
                : 'pt-8 border-t border-neutral-200/90 flex items-center justify-between'
            }
          >
            <Link
              href="/#certificates"
              className={
                isDcsc
                  ? 'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400 hover:text-emerald-300 transition-colors group'
                  : isPython
                  ? 'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#306998] hover:text-[#1E415E] transition-colors group'
                  : 'inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#666666] hover:text-[#111111] transition-colors group'
              }
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to Certificates</span>
            </Link>

            <span
              className={
                isDcsc
                  ? 'text-[11px] font-mono text-neutral-500'
                  : 'text-[11px] font-mono text-neutral-400'
              }
            >
              Parampreet Singh · Portfolio
            </span>
          </footer>
        </div>
      </div>
    </main>
  );
}
