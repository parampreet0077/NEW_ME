import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '@/data/projects';

interface SelectedWorkProps {
  slugs: readonly string[];
  heading?: string;
  subheading?: string;
}

const COMMERCIAL_SLUGS = new Set(['sd-engineering', 'momi-repairing-works']);

export function SelectedWork({
  slugs,
  heading = 'Selected Work',
  subheading = 'Existing portfolio projects demonstrating web engineering, automation, and security-focused implementation.',
}: SelectedWorkProps) {
  const selectedProjects = slugs
    .map((slug) => projectsData.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const [featured, ...supporting] = selectedProjects;

  return (
    <div className="space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#202033]/10 pb-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#5367E8]">
            Proof of Capability
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-[#202033] tracking-tight">
            {heading}
          </h2>
          <p className="text-sm sm:text-base text-[#707184] leading-relaxed">{subheading}</p>
        </div>

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#202033] hover:text-[#5367E8] transition-colors shrink-0"
        >
          <span>Explore All Projects</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Featured Project (Full-Width Asymmetric Row) */}
      {featured && (
        <Link
          href={`/projects/${featured.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-5 sm:p-6 rounded-3xl bg-white border border-[#202033]/10 hover:border-[#5367E8]/40 transition-colors"
        >
          <div className="lg:col-span-7 relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#EEEFFA]">
            <Image
              src={featured.image}
              alt={featured.name}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#DDE5FF] text-[#171A2B] font-semibold">
                {COMMERCIAL_SLUGS.has(featured.slug) ? 'Client Project' : 'Independent Project'}
              </span>
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#707184]">
                {featured.categoryLabel}
              </span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#202033] group-hover:text-[#5367E8] transition-colors">
              {featured.name}
            </h3>

            <p className="text-sm sm:text-base text-[#707184] leading-relaxed">
              {featured.shortDescription}
            </p>

            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#5367E8]">
              <span>View Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      )}

      {/* Supporting Projects Grid */}
      {supporting.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {supporting.map((project) => {
            const isCommercial = COMMERCIAL_SLUGS.has(project.slug);
            return (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="group block space-y-4"
              >
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#202033]/10 bg-[#EEEFFA]">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#707184]">
                      {project.categoryLabel}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E9E3FA] text-[#171A2B]">
                      {isCommercial ? 'Client' : 'Independent'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#202033] group-hover:text-[#5367E8] transition-colors">
                      {project.name}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#707184] group-hover:text-[#5367E8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                  </div>

                  <p className="text-sm text-[#707184] leading-relaxed line-clamp-2">
                    {project.shortDescription}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
