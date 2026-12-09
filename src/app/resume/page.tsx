import type { Metadata } from 'next';
import { PagePlaceholder } from '@/components/ui/PagePlaceholder';
import { Button } from '@/components/ui/Button';
import { Download, FileText, Shield, Terminal, Cpu } from 'lucide-react';
import { profileData } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Curriculum Vitae (Resume)',
  description:
    'Formal engineering curriculum vitae detailing technical competencies, project architectures, and academic background.',
};

export default function ResumePage() {
  return (
    <div className="space-y-12 pb-16">
      <PagePlaceholder
        title="Curriculum Vitae & Qualifications"
        subtitle="Formal technical summary highlighting capabilities across Full Stack Architecture, AI Automation, and Cybersecurity Defenses."
        domain="Cross-domain"
        categoryLabel="Formal Resume"
        phaseNote="Phase 1 routing foundation active. PDF document path is registered at /resume/Param_Resume.pdf. Replace placeholder file with official PDF."
        highlights={[
          "Senior Full Stack engineering qualifications",
          "Autonomous agent orchestration & RAG specialization",
          "Application security auditing & zero-trust posture",
          "Automated PDF viewer and download distribution",
        ]}
      />

      {/* Resume Overview Card */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 md:p-10 shadow-sm space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <FileText className="w-5 h-5 text-blue-600" />
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                  {profileData.fullName}
                </h2>
              </div>
              <p className="text-sm text-slate-600">{profileData.professionalTitle}</p>
            </div>

            <Button href={profileData.resumePath} isExternal variant="primary" size="md">
              <Download className="w-4 h-4 mr-2" />
              <span>Download PDF Resume</span>
            </Button>
          </div>

          {/* Quick Domain Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70">
              <div className="flex items-center gap-2 mb-2">
                <Terminal className="w-4 h-4 text-blue-600" />
                <h3 className="font-semibold text-slate-900 text-sm">Full Stack</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                App Router, React 19, TypeScript strict mode, design systems, edge deployment.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70">
              <div className="flex items-center gap-2 mb-2">
                <Cpu className="w-4 h-4 text-blue-600" />
                <h3 className="font-semibold text-slate-900 text-sm">AI Engineering</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Multi-agent workflows, vector retrieval, prompt evaluation, Python orchestration.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/70">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-blue-600" />
                <h3 className="font-semibold text-slate-900 text-sm">Cybersecurity</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                OWASP Top 10 mitigation, token architecture, API vulnerability assessments.
              </p>
            </div>
          </div>

          <div className="pt-2 text-xs text-slate-500 font-mono flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Document Target: {profileData.resumePath}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
