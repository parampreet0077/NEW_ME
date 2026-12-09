import type { Metadata } from 'next';
import { PagePlaceholder } from '@/components/ui/PagePlaceholder';
import { Badge } from '@/components/ui/Badge';
import { Cpu } from 'lucide-react';
import { skillsData } from '@/data/skills';

export const metadata: Metadata = {
  title: 'AI Automation Lab',
  description:
    'Exploration lab dedicated to autonomous agentic systems, LLM pipeline orchestration, and multi-model workflow automation.',
};

export default function AILabPage() {
  const aiSkills = skillsData.find((group) => group.id === 'ai-automation')?.skills || [];

  return (
    <div className="space-y-12 pb-16">
      <PagePlaceholder
        title="AI Automation Lab"
        subtitle="Experimental laboratory for autonomous LLM agents, dynamic reasoning loops, and multi-modal automation pipelines."
        domain="AI Engineering & Automation"
        categoryLabel="AI Engineering"
        phaseNote="Phase 1 routing foundation active. Dedicated lab space prepared for interactive LLM sandboxes, agent benchmark visualizers, and prompt evaluation trees in subsequent phases."
        highlights={[
          "Autonomous agent task execution architecture",
          "Enterprise RAG with vector semantic retrieval",
          "Deterministic fallback routing & guardrail validations",
          "Multi-model integration (OpenAI, Anthropic Claude, open weights)",
        ]}
        ctaHref="/contact"
        ctaLabel="Inquire About AI Automation"
      />

      {/* Lab Capability Preview */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 space-y-6">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Lab Focus Areas & Architectural Competencies
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {aiSkills.map((skill) => (
              <div
                key={skill.name}
                className="p-3 rounded-lg border border-slate-100 bg-slate-50/70 flex items-center justify-between text-xs font-medium text-slate-700"
              >
                <span>{skill.name}</span>
                <Badge variant={skill.highlighted ? 'accent' : 'subtle'} size="sm">
                  {skill.categoryLabel}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
