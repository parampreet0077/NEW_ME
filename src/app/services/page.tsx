import type { Metadata } from 'next';
import { PagePlaceholder } from '@/components/ui/PagePlaceholder';
import { Badge } from '@/components/ui/Badge';
import { Check, Wrench } from 'lucide-react';
import { servicesData } from '@/data/services';

export const metadata: Metadata = {
  title: 'Engineering Services & Advisory',
  description:
    'Freelance engineering, system architecture consulting, AI agent implementation, and cybersecurity posture reviews.',
};

export default function ServicesPage() {
  return (
    <div className="space-y-12 pb-16">
      <PagePlaceholder
        title="Freelance Services & Architecture Advisory"
        subtitle="End-to-end technical execution across high-performance web engineering, autonomous AI workflows, and security auditing."
        domain="Cross-domain"
        categoryLabel="Service Offerings"
        phaseNote="Phase 1 routing foundation active. Service packages are modeled in src/data/services.ts and ready for scheduling or inquiry integration."
        highlights={[
          "Next.js & React production application architecture",
          "Custom autonomous LLM agents and enterprise RAG pipelines",
          "Web application security posture audits & OWASP hardening",
          "High-throughput microservices and cloud infrastructure design",
        ]}
        ctaHref="/contact"
        ctaLabel="Initiate Project Inquiry"
      />

      {/* Services Grid */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 space-y-6">
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Specialized Service Offerings ({servicesData.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {servicesData.map((svc) => (
              <div
                key={svc.id}
                className="rounded-xl border border-slate-200/80 p-6 bg-slate-50/50 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <Badge variant="accent" size="sm" className="mb-3">
                    {svc.domain}
                  </Badge>
                  <h3 className="font-bold text-slate-900 text-base mb-2">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {svc.shortDescription}
                  </p>

                  <div className="space-y-2 border-t border-slate-200/60 pt-3">
                    <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      Key Deliverables
                    </p>
                    <ul className="space-y-1.5">
                      {svc.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/60 flex flex-wrap gap-1">
                  {svc.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
