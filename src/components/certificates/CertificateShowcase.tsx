'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CertificateItem } from '@/types/certificates';
import { CertificateEnvironment } from './CertificateEnvironment';

interface CertificateShowcaseProps {
  cert: CertificateItem;
  priority?: boolean;
}

export function CertificateShowcase({ cert, priority = false }: CertificateShowcaseProps) {
  return (
    <article
      id={`certificate-${cert.number}`}
      className="w-full relative scroll-mt-12 overflow-hidden"
    >
      <CertificateEnvironment theme={cert.theme} isHomepage className="py-20 sm:py-28 md:py-36">
        <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col items-center">
          {/* Top Meta Bar */}
          <div className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-200/80 pb-4 mb-6 sm:mb-8">
            <div className="space-y-1">
              <span className="text-xs font-mono font-semibold text-neutral-400 tracking-wider">
                CERTIFICATION {cert.number}
              </span>

              {/* Clickable Certificate Title */}
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#111111] tracking-tight">
                <Link
                  href={`/certificates/${cert.slug}`}
                  className="hover:text-[#1E60FF] transition-colors inline-flex items-center gap-2 group"
                >
                  <span>{cert.title}</span>
                  <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all text-[#1E60FF]" />
                </Link>
              </h3>
            </div>

            <div className="flex flex-col sm:items-end gap-1">
              <span className="text-xs sm:text-sm font-medium text-neutral-600">
                {cert.organization}
              </span>
              {cert.assetType === 'course-reference' ? (
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/80">
                  Course Reference Asset · Official Document Pending
                </span>
              ) : (
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/80">
                  Verified Certificate Document
                </span>
              )}
            </div>
          </div>

          {/* Center Stage: Certificate Image Viewer (~70vh desktop, uncropped, no card box) */}
          <div className="w-full relative h-[48vh] sm:h-[58vh] md:h-[65vh] lg:h-[70vh] min-h-[340px] max-h-[780px] flex items-center justify-center">
            <Link
              href={`/certificates/${cert.slug}`}
              className="relative w-full h-full flex items-center justify-center cursor-pointer group"
              aria-label={`View details for ${cert.title}`}
            >
              <Image
                src={cert.image}
                alt={cert.title}
                fill
                sizes="(max-width: 1280px) 100vw, 1152px"
                className="object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-[1.01]"
                priority={priority}
              />
            </Link>
          </div>

          {/* Footer Instruction & Link */}
          <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-6 border-t border-neutral-200/60 text-xs">
            <p className="text-neutral-500 italic">
              Tap the certificate title to explore its details.
            </p>

            <Link
              href={`/certificates/${cert.slug}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[#111111] hover:text-[#1E60FF] uppercase tracking-wider text-[11px] transition-colors"
            >
              <span>Explore Details &amp; Learning</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#1E60FF]" />
            </Link>
          </div>
        </div>
      </CertificateEnvironment>
    </article>
  );
}
