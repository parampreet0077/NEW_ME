import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ProjectBriefForm } from '@/components/freelance/ProjectBriefForm';
import { AvailabilityIndicator } from '@/components/freelance/AvailabilityIndicator';

export const metadata: Metadata = {
  title: 'Start a Project — Project Inquiry | Parampreet Singh',
  description:
    'Share your project idea, requirements, timeline, and budget through a guided multi-step project brief.',
};

export default function StartProjectPage() {
  return (
    <div className="w-full bg-[#F8F7F4] text-[#202033]">
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-12 sm:pt-20 pb-24 sm:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Editorial Guidance & Studio Context */}
          <aside className="lg:col-span-5 space-y-7 lg:sticky lg:top-28">
            <AvailabilityIndicator />

            <div className="space-y-4">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
                Project Brief
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-[#202033] tracking-tight leading-[1.06]">
                Tell me about{' '}
                <span className="font-serif italic font-normal text-[#5367E8]">
                  your project.
                </span>
              </h1>
              <p className="text-base text-[#707184] leading-relaxed">
                Share a few details about your idea, requirements, and expectations. I&apos;ll review your inquiry and get back to you.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#EEEFFA] border border-[#202033]/10 space-y-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5367E8]">
                Guidance
              </span>
              <p className="text-sm text-[#202033]/85 leading-relaxed">
                Providing detailed information helps me understand your requirements better and prepare a thoughtful response.
              </p>
            </div>
          </aside>

          {/* Right Column: Multi-Step Form */}
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-white border border-[#202033]/10 shadow-[0_20px_50px_-24px_rgba(23,26,43,0.12)]">
            <Suspense
              fallback={
                <div className="py-12 text-sm text-[#707184] font-mono">
                  Loading project brief...
                </div>
              }
            >
              <ProjectBriefForm />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
