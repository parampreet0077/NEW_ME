import React from 'react';
import type { Metadata } from 'next';
import { ProcessTimeline } from '@/components/freelance/ProcessTimeline';
import { ProjectCTA } from '@/components/freelance/ProjectCTA';
import { MasterSubpageHero } from '@/components/ui/MasterSubpageHero';

export const metadata: Metadata = {
  title: 'How I Work — Process | Parampreet Singh',
  description:
    'A clear five-stage process from discovery and planning to design, development, testing, and delivery.',
};

export default function FreelanceProcessPage() {
  return (
    <div className="w-full bg-[#F8F7F4] text-[#202033]">
      <MasterSubpageHero
        prefix="WORKING"
        title="PROCESS"
        subtitle="FROM FIRST CONVERSATION TO FINAL DELIVERY"
        backHref="/freelance"
        backLabel="FREELANCE"
        showScrollCue
      />

      {/* Detailed Process Timeline */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 border-b border-[#202033]/10">
        <ProcessTimeline detailed />
      </section>

      {/* Communication & Collaboration + Project Engagement */}
      <section className="w-full bg-[#EEEFFA] py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          <div className="p-8 rounded-3xl bg-white border border-[#202033]/10 space-y-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
              Collaboration
            </span>
            <h2 className="font-serif text-3xl font-light text-[#202033]">
              Communication &amp; Collaboration
            </h2>
            <ul className="space-y-3 text-sm sm:text-base text-[#707184] leading-relaxed">
              <li>
                <strong className="text-[#202033]">Project Discussions:</strong> Direct async updates via email or WhatsApp, with scheduled calls when helpful.
              </li>
              <li>
                <strong className="text-[#202033]">Progress Updates:</strong> Regular milestone previews so you can see how the work is taking shape.
              </li>
              <li>
                <strong className="text-[#202033]">Feedback &amp; Changes:</strong> Reasonable refinements within scope are handled iteratively; new requirements are scoped transparently.
              </li>
              <li>
                <strong className="text-[#202033]">Delivery Expectations:</strong> Deliverables, timelines, and handover format are agreed upon before development begins.
              </li>
            </ul>
          </div>

          <div className="p-8 rounded-3xl bg-[#171A2B] text-white space-y-4">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A8AE8]">
              Engagement
            </span>
            <h2 className="font-serif text-3xl font-light text-white">
              How Projects Are Evaluated
            </h2>
            <p className="text-sm sm:text-base text-[#DDE5FF]/80 leading-relaxed">
              Project pricing and timelines are decided after understanding your requirements. Every inquiry is evaluated based on:
            </p>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#DDE5FF]">
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5367E8]" />
                <span>Overall complexity and architecture</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5367E8]" />
                <span>Required features and user flows</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5367E8]" />
                <span>Defined scope and deliverables</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5367E8]" />
                <span>Expected delivery window</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5367E8]" />
                <span>Third-party APIs or tool integrations</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <ProjectCTA
        heading="Ready to discuss your project?"
        description="Share your requirements and timeline through the guided project brief."
        buttonLabel="Start a Project"
        href="/freelance/start-project"
      />
    </div>
  );
}
