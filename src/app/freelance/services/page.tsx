import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FREELANCE_SERVICES } from '@/data/freelance';
import { ServiceVisual } from '@/components/freelance/StudioVisuals';
import { ProjectCTA } from '@/components/freelance/ProjectCTA';
import { MasterSubpageHero } from '@/components/ui/MasterSubpageHero';

export const metadata: Metadata = {
  title: 'Services Overview — Freelance Studio | Parampreet Singh',
  description:
    'Explore Web Development, AI & Workflow Automation, and Security-Focused Development services tailored to business needs.',
};

export default function FreelanceServicesPage() {
  return (
    <div className="w-full bg-[#F8F7F4] text-[#202033]">
      <MasterSubpageHero
        prefix="SERVICES"
        title="SOLUTIONS"
        subtitle="BUILT AROUND YOUR NEXT MOVE"
        backHref="/freelance"
        backLabel="FREELANCE"
        showScrollCue
      />

      {/* Alternating Service Compositions */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-24">
        {FREELANCE_SERVICES.map((service, idx) => {
          const isReversed = idx === 1;
          return (
            <article
              key={service.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-20 border-b border-[#202033]/10 last:border-b-0 last:pb-0"
            >
              <div className={`lg:col-span-6 space-y-6 ${isReversed ? 'lg:order-2' : ''}`}>
                <div className="space-y-3">
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-[#5367E8]">
                    SERVICE {service.number}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#202033]">
                    {service.title}
                  </h2>
                  <p className="text-base text-[#707184] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-white border border-[#202033]/10 space-y-2.5">
                    <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#5367E8]">
                      What Can Be Built
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#202033]">
                      {service.whatICanBuild.slice(0, 4).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#5367E8] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#EEEFFA] border border-[#202033]/10 space-y-2.5">
                    <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#707184]">
                      Main Deliverables
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#202033]">
                      {service.deliverables.slice(0, 4).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#9A8AE8] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    href={`/freelance/services/${service.slug}`}
                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#171A2B] text-white hover:bg-[#5367E8] transition-colors text-xs font-bold uppercase tracking-[0.15em]"
                  >
                    <span>Explore {service.shortTitle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>

              <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                <ServiceVisual slug={service.slug} />
              </div>
            </article>
          );
        })}
      </section>

      {/* How to Choose a Service */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-28">
        <div className="p-8 sm:p-10 rounded-3xl bg-[#EEEFFA] border border-[#202033]/10 space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#202033]">
            Not sure which service fits best?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-[#707184] leading-relaxed">
            <div className="p-5 rounded-2xl bg-white border border-[#202033]/10">
              <p className="font-semibold text-[#202033] mb-1.5">Choose Web Development if</p>
              <p>You need a new business website, e-commerce store, custom dashboard, or web application.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-[#202033]/10">
              <p className="font-semibold text-[#202033] mb-1.5">Choose AI &amp; Automation if</p>
              <p>You want to connect tools, automate repetitive workflows, or integrate AI into existing processes.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-[#202033]/10">
              <p className="font-semibold text-[#202033] mb-1.5">Choose Security-Focused Dev if</p>
              <p>You need secure authentication, 2FA, hardened backend APIs, or an application security review.</p>
            </div>
          </div>
        </div>
      </section>

      <ProjectCTA />
    </div>
  );
}
