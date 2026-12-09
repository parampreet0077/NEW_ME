import type { Metadata } from 'next';
import { PagePlaceholder } from '@/components/ui/PagePlaceholder';
import { Badge } from '@/components/ui/Badge';
import { GitFork, Info } from 'lucide-react';
import { projectsData } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Open Source Initiatives',
  description:
    'Open source contributions, developer libraries, utility toolkits, and architectural templates.',
};

export default function OpenSourcePage() {
  const openSourceProjects = projectsData.filter((p) => p.category === 'open-source');
  const hasProjects = openSourceProjects.length > 0;

  return (
    <div className="space-y-12 pb-16">
      <PagePlaceholder
        title="Open Source Projects & Toolkits"
        subtitle="Contributing resilient libraries, developer primitives, and open-source tooling to the global engineering community."
        domain="Cross-domain"
        categoryLabel="Open Source"
        phaseNote="Phase 1 routing foundation active. Dedicated space prepared for GitHub live telemetry, package release metrics, and community libraries."
        highlights={[
          "Modular UI & micro-interaction primitives for Next.js",
          "Strict TypeScript utilities and runtime validator schemas",
          "Security inspection scripts and DevSecOps GitHub Actions",
          "Automated release workflows with semantic versioning",
        ]}
      />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GitFork className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Community Initiatives ({openSourceProjects.length})
              </h2>
            </div>
            <Badge variant="outline" size="sm">
              Community Stack
            </Badge>
          </div>

          {hasProjects ? (
            <div className="space-y-4">
              {openSourceProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-5 rounded-xl border border-slate-200/60 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-semibold text-slate-900 text-sm">{proj.name}</h3>
                    <p className="text-xs text-slate-600 mt-1 max-w-xl">{proj.shortDescription}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="subtle" size="sm">
                      {proj.technologies.slice(0, 3).join(', ')}
                    </Badge>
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
                Awaiting Verified Open Source Repositories
              </h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Fictional sample repositories have been removed. Verified public GitHub repositories and open-source contributions will be indexed here once verified.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
