import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { Badge } from './Badge';
import { Button } from './Button';

interface PagePlaceholderProps {
  title: string;
  subtitle: string;
  domain?: 'Full Stack Development' | 'AI Engineering & Automation' | 'Cybersecurity' | 'Cross-domain' | string;
  categoryLabel?: string;
  phaseNote?: string;
  backHref?: string;
  backLabel?: string;
  highlights?: readonly string[];
  ctaHref?: string;
  ctaLabel?: string;
}

export function PagePlaceholder({
  title,
  subtitle,
  domain = 'Full Stack Development',
  categoryLabel = 'Route Ready',
  phaseNote = 'Phase 1 Architecture Foundation — Route is live and structurally bound to centralized content.',
  backHref = '/',
  backLabel = 'Back to Overview',
  highlights,
  ctaHref,
  ctaLabel,
}: PagePlaceholderProps) {
  return (
    <section className="w-full max-w-5xl mx-auto py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb / Back Link */}
      <div className="mb-8">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>{backLabel}</span>
        </Link>
      </div>

      {/* Main Glassmorphic Container */}
      <div className="relative rounded-2xl border border-slate-200/80 bg-white/90 p-8 md:p-12 shadow-[0_4px_20px_rgba(0,102,255,0.04)] backdrop-blur-xl overflow-hidden">
        {/* Subtle Ambient Radial Lighting */}
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-gradient-to-bl from-blue-500/10 via-cyan-400/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -z-10 w-80 h-80 bg-gradient-to-tr from-slate-200/40 to-transparent rounded-full blur-2xl pointer-events-none" />

        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Badge variant="cyan" size="md">
            <Sparkles className="w-3 h-3 text-cyan-600" />
            {categoryLabel}
          </Badge>
          <Badge variant="accent" size="md">
            <Layers className="w-3 h-3 text-blue-600" />
            {domain}
          </Badge>
          <Badge variant="outline" size="md">
            <ShieldCheck className="w-3 h-3 text-emerald-600" />
            SSR & Types Validated
          </Badge>
        </div>

        {/* Page Title & Subtitle */}
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-900 mb-4">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl leading-relaxed mb-8">
          {subtitle}
        </p>

        {/* Status Callout Card */}
        <div className="rounded-xl border border-blue-100 bg-blue-50/40 p-5 md:p-6 mb-8 text-sm">
          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-blue-950 mb-1">Architecture Status</p>
              <p className="text-blue-900/80 leading-relaxed">{phaseNote}</p>
            </div>
          </div>
        </div>

        {/* Highlights or Capabilities List if present */}
        {highlights && highlights.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-3">
              Planned Architecture Deliverables
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2.5 text-sm text-slate-700 bg-slate-50/80 border border-slate-200/60 rounded-lg px-3.5 py-2.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-100">
          <Button href="/" variant="outline" size="md">
            Return to Hub
          </Button>
          {ctaHref && (
            <Button href={ctaHref} variant="primary" size="md">
              <span>{ctaLabel || 'Explore Domain'}</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
