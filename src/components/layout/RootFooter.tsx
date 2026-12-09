import React from 'react';
import Link from 'next/link';
import { navigationData } from '@/data/navigation';
import { profileData } from '@/data/profile';
import { SITE_METADATA } from '@/lib/constants';
import { ArrowUpRight, ShieldCheck, Terminal, Cpu } from 'lucide-react';

export function RootFooter() {
  const domainIcons = [
    { label: "Full Stack", icon: Terminal, href: "/projects" },
    { label: "AI Engineering", icon: Cpu, href: "/ai-lab" },
    { label: "Cybersecurity", icon: ShieldCheck, href: "/certificates" },
  ];

  return (
    <footer className="w-full border-t border-slate-200/80 bg-slate-50/70 text-slate-600 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Brand Info & Vision */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span className="font-bold text-slate-900 tracking-tight text-lg">
                {profileData.portfolioTitle}
              </span>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              {profileData.professionalIntroduction}
            </p>

            {/* Domains Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {domainIcons.map((d) => {
                const IconComponent = d.icon;
                return (
                  <Link
                    key={d.label}
                    href={d.href}
                    className="inline-flex items-center gap-1.5 text-xs font-medium bg-white border border-slate-200 rounded-full px-3 py-1 text-slate-700 hover:border-blue-400 hover:text-blue-600 transition-colors"
                  >
                    <IconComponent className="w-3.5 h-3.5 text-blue-600" />
                    <span>{d.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Architecture Index
            </p>
            <ul className="space-y-2 text-sm">
              {navigationData.footerNav.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Profiles & Secondary Routes */}
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Profiles & Resources
            </p>
            <ul className="space-y-2 text-sm">
              {profileData.socialLinks.map((s) => (
                <li key={s.platform}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-blue-600 transition-colors"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-400" />
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/resume"
                  className="text-slate-600 hover:text-blue-600 transition-colors"
                >
                  Curriculum Vitae (Resume)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 {SITE_METADATA.author}. All architectural rights reserved.</p>
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
            <span>Phase 1 Architecture Foundation Verified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
