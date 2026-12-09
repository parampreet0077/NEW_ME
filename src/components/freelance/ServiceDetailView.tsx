import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  SERVICE_SLUG_TO_FORM_OPTION,
  type FreelanceService,
  type ServiceSlug,
} from '@/data/freelance';
import { ServiceVisual } from './StudioVisuals';
import { SelectedWork } from './SelectedWork';
import { FAQAccordion } from './FAQAccordion';
import { ProjectCTA } from './ProjectCTA';
import { MasterSubpageHero } from '@/components/ui/MasterSubpageHero';

interface ServiceDetailViewProps {
  service: FreelanceService;
}

const HERO_HEADLINES: Record<ServiceSlug, { main: string; italic: string }> = {
  'web-development': {
    main: 'Digital experiences built for',
    italic: 'real business needs.',
  },
  'ai-automation': {
    main: 'Make your workflows',
    italic: 'work smarter.',
  },
  'security-focused-development': {
    main: 'Build with',
    italic: 'security in mind.',
  },
};

export function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const preselectParam = encodeURIComponent(
    SERVICE_SLUG_TO_FORM_OPTION[service.slug] || service.title
  );
  const startHref = `/freelance/start-project?service=${preselectParam}`;
  const headline = HERO_HEADLINES[service.slug];

  return (
    <div className="w-full bg-[#F8F7F4] text-[#202033]">
      <MasterSubpageHero
        prefix={`SERVICE ${service.number}`}
        title={service.title}
        subtitle={service.tagline}
        backHref="/freelance/services"
        backLabel="ALL SERVICES"
        showScrollCue={false}
      />

      {/* A. Service Hero */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-20 pb-16 sm:pb-24 border-b border-[#202033]/10">
        <Link
          href="/freelance/services"
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#707184] hover:text-[#171A2B] transition-colors mb-10 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
          <span>All Services</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-[0.25em] text-[#5367E8]">
              Service {service.number} · {service.title}
            </span>
            <h1 className="text-4xl sm:text-6xl font-bold text-[#202033] tracking-tight leading-[1.05]">
              {headline.main}{' '}
              <span className="font-serif italic font-normal text-[#5367E8]">
                {headline.italic}
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-[#707184] leading-relaxed max-w-2xl">
              {service.tagline}
            </p>
            <div className="pt-2">
              <Link
                href={startHref}
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#171A2B] text-white hover:bg-[#5367E8] transition-colors text-xs font-bold uppercase tracking-[0.16em]"
              >
                <span>Discuss This Service</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ServiceVisual slug={service.slug} />
          </div>
        </div>
      </section>

      {/* B. Business Problems */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-[#202033]/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
              Problems Solved
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#202033]">
              Where this helps most.
            </h2>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {service.businessProblems.map((prob) => (
              <div
                key={prob.title}
                className="p-6 rounded-2xl bg-white border border-[#202033]/10 space-y-2.5"
              >
                <h3 className="text-base font-bold text-[#202033]">{prob.title}</h3>
                <p className="text-sm text-[#707184] leading-relaxed">{prob.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* C & D. What I Can Build + Deliverables */}
      <section className="w-full bg-[#EEEFFA] border-b border-[#202033]/10 py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
                Solutions
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#202033]">
                What I Can Build
              </h2>
            </div>

            <ul className="space-y-3.5">
              {service.whatICanBuild.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[#202033]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5367E8] mt-2.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 p-7 sm:p-9 rounded-2xl bg-white border border-[#202033]/10">
            <div className="space-y-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#707184]">
                Scope-Dependent
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#202033]">
                Typical Deliverables
              </h2>
            </div>

            <ul className="space-y-3.5">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#202033]">
                  <CheckCircle2 className="w-4 h-4 text-[#5367E8] mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-xs text-[#707184] pt-2 border-t border-[#202033]/10">
              Exact deliverables depend on the agreed project scope and requirements.
            </p>
          </div>
        </div>
      </section>

      {/* E. Development Approach */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-[#202033]/10">
        <div className="space-y-10">
          <div className="space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
              Implementation
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#202033]">
              Development Approach
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.approach.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl border border-[#202033]/10 bg-white space-y-2.5"
              >
                <span className="font-mono text-xs font-bold text-[#5367E8]">{step.step}</span>
                <h3 className="text-lg font-bold text-[#202033]">{step.title}</h3>
                <p className="text-sm text-[#707184] leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Relevant Projects */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-[#202033]/10">
        <SelectedWork
          slugs={service.relatedProjectSlugs}
          heading="Relevant Projects"
          subheading="Existing portfolio work related to this service area."
        />
      </section>

      {/* G. Service FAQs */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
              Questions
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#202033]">
              Service FAQ
            </h2>
          </div>
          <FAQAccordion items={service.faqs} />
        </div>
      </section>

      {/* H. Final CTA */}
      <ProjectCTA
        heading="Let's discuss your requirements."
        description="Share your goals, timeline, and context. I'll review your brief and follow up."
        buttonLabel="Start a Project"
        href={startHref}
      />
    </div>
  );
}
