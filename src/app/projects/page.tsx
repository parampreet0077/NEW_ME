import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '@/data/projects';
import { ProjectsEditorialHero } from '@/components/projects/ProjectsEditorialHero';

export const metadata: Metadata = {
  title: 'My Projects — Parampreet Singh',
  description:
    'Featured projects and technical implementations by Parampreet Singh across web development and workflow automation.',
};

export default function ProjectsPage() {
  return (
    <div className="w-full min-h-screen bg-[#FAF8F4] text-[#0B1120] selection:bg-[#DDE5FF] selection:text-[#0B1120]">
      {/* ================= PAGE INTRODUCTION ================= */}
      <ProjectsEditorialHero />

      {/* ================= PROJECT SHOWCASE LAYOUT ================= */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-24 md:py-28 divide-y divide-[#0B1120]/10">
        {projectsData.map((project, index) => {
          const projectNumber = String(index + 1).padStart(2, '0');
          const isReversed = index % 2 === 1;

          return (
            <article
              key={project.id}
              className="py-12 sm:py-20 lg:py-24 first:pt-4 last:pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center group"
            >
              {/* Visual Preview Frame */}
              <div
                className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="block p-2.5 sm:p-3 rounded-3xl bg-white border border-[#0B1120]/10 shadow-[0_24px_60px_-24px_rgba(11,17,32,0.12)] group-hover:border-[#1D4ED8]/30 group-hover:shadow-[0_30px_70px_-22px_rgba(29,78,216,0.16)] transition-all duration-500"
                >
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#F2F5FA]">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      priority={index === 0}
                    />
                  </div>
                </Link>
              </div>

              {/* Editorial Project Details */}
              <div
                className={`lg:col-span-5 space-y-6 ${
                  isReversed ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="flex items-center justify-between gap-3 border-b border-[#0B1120]/10 pb-4">
                  <span className="text-xs font-mono font-semibold text-[#1D4ED8] tracking-[0.2em]">
                    PROJECT {projectNumber}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white text-[#334155] border border-[#0B1120]/10 text-[11px] font-medium">
                    {project.categoryLabel}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B1120] tracking-tight leading-tight group-hover:text-[#1D4ED8] transition-colors duration-300">
                  {project.name}
                </h2>

                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-[0.16em] px-6 py-3.5 rounded-full bg-[#0B1120] text-white hover:bg-[#1D4ED8] transition-colors shadow-sm"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-[0.16em] px-6 py-3.5 rounded-full bg-white text-[#0B1120] border border-[#0B1120]/15 hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 text-slate-400" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
