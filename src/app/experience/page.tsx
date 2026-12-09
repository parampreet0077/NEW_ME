import type { Metadata } from 'next';
import { PagePlaceholder } from '@/components/ui/PagePlaceholder';
import { Badge } from '@/components/ui/Badge';
import { Briefcase, Calendar, MapPin, Info } from 'lucide-react';
import { experienceData } from '@/data/experience';

export const metadata: Metadata = {
  title: 'Experience & Internships',
  description:
    'Chronological engineering experience, industry internships, leadership roles, and technical milestones.',
};

export default function ExperiencePage() {
  const hasExperience = experienceData.length > 0;

  return (
    <div className="space-y-12 pb-16">
      <PagePlaceholder
        title="Experience & Internships"
        subtitle="Chronological track record of professional roles, architectural contributions, and real-world system deployments."
        domain="Cross-domain"
        categoryLabel="Professional Timeline"
        phaseNote="Phase 1 routing foundation active. Fictional company names and unverified achievements have been removed. Centralized schema in src/data/experience.ts is ready for verified records."
        highlights={[
          "Full-stack web application development & scaling",
          "Production AI agent integrations & automation pipelines",
          "Security posture evaluations & container hardening",
          "Cross-functional collaboration and technical leadership",
        ]}
      />

      {/* Experience Timeline Preview */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 space-y-6">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Professional Career Track ({experienceData.length})
            </h2>
          </div>

          {hasExperience ? (
            <div className="space-y-6">
              {experienceData.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200/70 p-6 space-y-3 bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{item.role}</h3>
                      <p className="text-sm font-medium text-blue-600">{item.company}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="accent" size="sm">
                        <Calendar className="w-3 h-3 text-blue-600" />
                        {item.period}
                      </Badge>
                      <Badge variant="outline" size="sm">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {item.location}
                      </Badge>
                    </div>
                  </div>

                  <ul className="space-y-1.5 pt-2">
                    {item.highlights.map((h, idx) => (
                      <li key={idx} className="text-xs text-slate-600 flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {item.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono text-slate-500 bg-slate-50 px-2 py-0.5 rounded border border-slate-200/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/50 p-8 text-center space-y-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                <Info className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-slate-900">
                Awaiting Verified Experience Records
              </h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Fictional companies, internship titles, and claims have been removed. Verified career history and employment milestones will be documented here once provided.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
