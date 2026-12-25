import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { getProjectBySlug, projectsData } from '@/data/projects';
import { MasterSubpageHero } from '@/components/ui/MasterSubpageHero';

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return {
    title: `${project.name} — Parampreet Singh`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="w-full min-h-screen bg-white text-[#111111] selection:bg-neutral-200 selection:text-black">
      <MasterSubpageHero
        prefix="PROJECT PREVIEW"
        title={project.name}
        subtitle={project.categoryLabel}
        backHref="/projects"
        backLabel="BACK TO PROJECTS"
        showScrollCue={false}
      />

      <div className="max-w-5xl mx-auto py-12 sm:py-16 px-6 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">

        {/* Large Visual Preview Area */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl sm:rounded-3xl overflow-hidden border border-neutral-200 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.06)] bg-neutral-50">
          <Image
            src={project.image}
            alt={project.name}
            fill
            sizes="(max-width: 1280px) 100vw, 1024px"
            className="object-cover object-top"
            priority
          />
        </div>

        {/* Explore Project CTA */}
        {(project.liveUrl || project.githubUrl) && (
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.liveUrl || project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-[0.16em] px-6 py-3 rounded-full bg-[#111111] text-white hover:bg-[#1E60FF] transition-colors shadow-sm"
            >
              <span>EXPLORE PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
            </a>
          </div>
        )}

        {/* Project Description, Tech Stack & Key Features */}
        <section
          aria-labelledby="case-study-status"
          className="rounded-2xl border border-neutral-200/90 bg-[#FBFBFB] p-5 sm:p-8 md:p-10 space-y-6"
        >
          <div className="flex items-center gap-2.5 text-[#111111]">
            <Sparkles className="w-5 h-5 text-[#1E60FF]" />
            <h2 id="case-study-status" className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-700">
              Project Overview
            </h2>
          </div>

          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
            {project.detailedDescription}
          </p>

          {project.technologies.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-neutral-400">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-white text-neutral-700 border border-neutral-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {project.keyHighlights && project.keyHighlights.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-neutral-400">
                Key Features
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.keyHighlights.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-neutral-700"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1E60FF] mt-2 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Links */}
          <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-neutral-200/60">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-[0.16em] px-6 py-3 rounded-full bg-[#111111] text-white hover:bg-[#1E60FF] transition-colors"
            >
              <span>Back to Projects</span>
            </Link>

            {(project.liveUrl || project.githubUrl) && (
              <a
                href={project.liveUrl || project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-xs font-bold uppercase tracking-[0.16em] px-6 py-3 rounded-full bg-white text-[#111111] border border-neutral-300 hover:border-[#1E60FF] hover:text-[#1E60FF] transition-colors"
              >
                <span>{project.liveUrl ? 'Visit Live Website' : 'View on GitHub'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
              </a>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
