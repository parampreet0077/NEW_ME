import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { AvailabilityIndicator } from '@/components/freelance/AvailabilityIndicator';
import { HeroStudioVisual, ServiceVisual } from '@/components/freelance/StudioVisuals';
import { MasterSubpageHero } from '@/components/ui/MasterSubpageHero';
import { SelectedWork } from '@/components/freelance/SelectedWork';
import { ProcessTimeline } from '@/components/freelance/ProcessTimeline';
import { FAQAccordion } from '@/components/freelance/FAQAccordion';
import { ProjectCTA } from '@/components/freelance/ProjectCTA';
import {
  BUSINESS_USE_CASES,
  FREELANCE_FAQS,
  FREELANCE_SERVICES,
  WHY_WORK_WITH_ME,
} from '@/data/freelance';

export const metadata: Metadata = {
  title: 'Freelance & Digital Studio — Parampreet Singh',
  description:
    'Independent software developer building thoughtful web applications, AI & workflow automations, and security-focused digital solutions for businesses.',
};

export default function FreelanceLandingPage() {
  return (
    <div className="w-full bg-[#F8F7F4] text-[#202033]">
      <MasterSubpageHero
        prefix="DIGITAL STUDIO"
        title="FREELANCE"
        subtitle="DIGITAL IDEAS, THOUGHTFULLY ENGINEERED"
        backHref="/"
        backLabel="HOME"
        showScrollCue
      />

      {/* A. Asymmetric Studio Hero */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-20 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-7">
            <AvailabilityIndicator />

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-[#202033] tracking-tight leading-[1.03]">
              Digital ideas,{' '}
              <span className="font-serif italic font-normal text-[#5367E8]">
                thoughtfully engineered.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-[#707184] leading-relaxed max-w-xl">
              I build meaningful digital experiences, intelligent automations, and practical software solutions for growing businesses.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/freelance/services"
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#171A2B] text-white hover:bg-[#5367E8] transition-colors text-xs font-bold uppercase tracking-[0.16em]"
              >
                <span>Explore Services</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                href="/freelance/start-project"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-white text-[#202033] border border-[#202033]/15 hover:border-[#5367E8] hover:text-[#5367E8] transition-colors text-xs font-bold uppercase tracking-[0.16em]"
              >
                <span>Start a Project</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroStudioVisual />
          </div>
        </div>
      </section>

      {/* B. Introduction Section (Soft Periwinkle Contrast) */}
      <section className="w-full bg-[#EEEFFA] border-y border-[#202033]/10 py-20 sm:py-28 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6 space-y-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
              Philosophy
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#202033] leading-[1.1]">
              Good technology starts with{' '}
              <span className="italic text-[#5367E8]">understanding the problem.</span>
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-5 text-base sm:text-lg text-[#707184] leading-relaxed lg:pt-6">
            <p>
              I combine software development, practical problem-solving, and workflow automation to create digital solutions that fit how your business actually operates.
            </p>
            <p>
              Before choosing tools or writing code, I focus on what your team or customers need to accomplish—so the final result is clear, maintainable, and genuinely useful.
            </p>
          </div>
        </div>
      </section>

      {/* C. Services Section (Three Visually Distinct Compositions) */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 border-b border-[#202033]/10">
        <div className="space-y-3 mb-16 max-w-2xl">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
            Capabilities
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#202033]">
            Three focused ways we can work together.
          </h2>
        </div>

        <div className="space-y-20 sm:space-y-24">
          {FREELANCE_SERVICES.map((service, idx) => {
            const isReversed = idx === 1;
            return (
              <div
                key={service.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-2' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-serif italic text-3xl text-[#5367E8]">
                      {service.number}
                    </span>
                    <span className="h-px w-8 bg-[#5367E8]/40" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#707184]">
                      Service
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#202033]">
                    {service.title}
                  </h3>

                  <p className="text-base text-[#707184] leading-relaxed">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {service.capabilities.slice(0, 5).map((cap) => (
                      <span
                        key={cap}
                        className="px-3 py-1 rounded-full text-xs bg-white border border-[#202033]/10 text-[#202033]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/freelance/services/${service.slug}`}
                      className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#5367E8] hover:text-[#171A2B] transition-colors"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                  <ServiceVisual slug={service.slug} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* D. Business Solutions Section */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 border-b border-[#202033]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-5 space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
              Business Solutions
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#202033]">
              What I Can Build for Your Business
            </h2>
          </div>
          <div className="lg:col-span-7 flex items-end">
            <p className="text-base text-[#707184] leading-relaxed max-w-xl">
              Practical digital systems tailored to your requirements. Scope and features are always defined around your actual goals.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#202033]/10 border-y border-[#202033]/10">
          {BUSINESS_USE_CASES.map((item) => (
            <div
              key={item.number}
              className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <span className="md:col-span-1 font-mono text-xs font-bold text-[#5367E8]">
                {item.number}
              </span>
              <h3 className="md:col-span-4 text-xl font-bold text-[#202033]">{item.title}</h3>
              <p className="md:col-span-7 text-sm sm:text-base text-[#707184] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* E. Selected Work Section */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 border-b border-[#202033]/10">
        <SelectedWork
          slugs={[
            'sd-engineering',
            'momi-repairing-works',
            'billable-hours',
            'web3task-youtube-watch-party',
            'archlld-studio',
            'flowtask-studio',
            'osint-investigation',
          ]}
        />
      </section>

      {/* F. Working Process */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28 border-b border-[#202033]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
              Process
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#202033]">
              How I Work
            </h2>
          </div>

          <Link
            href="/freelance/process"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#202033] hover:text-[#5367E8] transition-colors"
          >
            <span>Explore My Process</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <ProcessTimeline />
      </section>

      {/* G. Why Work With Me */}
      <section className="w-full bg-[#EEEFFA] border-b border-[#202033]/10 py-20 sm:py-28 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-2 mb-12">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
              Working Together
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#202033]">
              Why Work With Me
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_WORK_WITH_ME.map((point) => (
              <div key={point.number} className="space-y-3 border-t border-[#202033]/15 pt-6">
                <span className="font-mono text-xs font-bold text-[#5367E8]">{point.number}</span>
                <h3 className="text-lg font-bold text-[#202033]">{point.title}</h3>
                <p className="text-sm text-[#707184] leading-relaxed">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. FAQ */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
        <div className="space-y-2 mb-10">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
            FAQ
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#202033]">
            Frequently Asked Questions
          </h2>
        </div>

        <FAQAccordion items={FREELANCE_FAQS} />
      </section>

      {/* I. Final CTA */}
      <ProjectCTA />
    </div>
  );
}
