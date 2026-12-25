import type { Metadata } from 'next';
import { PagePlaceholder } from '@/components/ui/PagePlaceholder';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight, Mail, ShieldCheck, MapPin } from 'lucide-react';
import { profileData } from '@/data/profile';

export const metadata: Metadata = {
  title: 'Direct Communication & Contact',
  description:
    'Secure communication channel to reach Param for architectural consulting, engineering inquiries, and collaborations.',
};

export default function ContactPage() {
  return (
    <div className="space-y-12 pb-16">
      <PagePlaceholder
        title="Direct Communication & Contact"
        subtitle="Initiate technical inquiries, discuss architectural consulting, or explore collaboration opportunities."
        domain="Cross-domain"
        categoryLabel="Contact Channel"
        phaseNote="Phase 1 routing foundation active. Centralized contact details and placeholders configured in src/data/profile.ts."
        highlights={[
          "Direct asynchronous email channel",
          "Verified social & developer profile links",
          "Advisory consultation scheduling readiness",
          "Encrypted communication protocol support",
        ]}
      />

      {/* Contact Cards */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8 md:p-10 shadow-sm space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Connect Directly
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Primary endpoints for engineering and advisory inquiries
              </p>
            </div>
            <Badge variant="cyan" size="sm">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-700" />
              Verified Communication
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email Channel */}
            <div className="rounded-xl border border-slate-200/70 p-6 bg-slate-50/50 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Mail className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-slate-900 text-sm">Email Channel</h3>
              <p className="text-xs text-slate-600">
                Preferred for formal inquiries, architecture reviews, and project proposals.
              </p>
              <div className="pt-2">
                <Button
                  href={`mailto:${profileData.email}`}
                  isExternal
                  variant="outline"
                  size="sm"
                  className="max-w-full"
                >
                  <span className="truncate">{profileData.email}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1 shrink-0" />
                </Button>
              </div>
            </div>

            {/* Location & Availability */}
            <div className="rounded-xl border border-slate-200/70 p-6 bg-slate-50/50 space-y-3">
              <div className="w-9 h-9 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-slate-900 text-sm">Location & Timezone</h3>
              <p className="text-xs text-slate-600">
                {profileData.location}
              </p>
              <p className="text-xs text-slate-500 pt-2 font-mono">
                Availability: Global / Asynchronous Friendly
              </p>
            </div>
          </div>

          {/* Social Endpoints */}
          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Developer & Professional Profiles
            </h3>
            <div className="flex flex-wrap gap-2.5">
              {profileData.socialLinks.map((s) => (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-lg text-slate-700 hover:border-blue-400 hover:text-blue-600 transition-colors"
                >
                  <span>{s.label}</span>
                  {s.handlePlaceholder && (
                    <span className="text-[11px] font-mono text-slate-400">
                      ({s.handlePlaceholder})
                    </span>
                  )}
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
