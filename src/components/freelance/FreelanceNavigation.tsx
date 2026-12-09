'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Overview', href: '/freelance' },
  { label: 'Services', href: '/freelance/services' },
  { label: 'Process', href: '/freelance/process' },
  { label: 'Start a Project', href: '/freelance/start-project' },
] as const;

export function FreelanceNavigation() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/freelance') return pathname === '/freelance';
    return pathname.startsWith(href);
  };

  return (
    <header className="w-full border-b border-[#202033]/10 bg-[#F8F7F4]/90 backdrop-blur-md sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Home link positioned safely right of FloatingLamp */}
        <div className="pl-16 sm:pl-20 flex items-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#707184] hover:text-[#171A2B] transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            <span className="hidden sm:inline">Portfolio</span>
          </Link>
        </div>

        {/* Center/Right: Freelance Sub-Navigation */}
        <nav
          aria-label="Freelance Navigation"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const isCta = item.href === '/freelance/start-project';

            if (isCta) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`ml-1 sm:ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.14em] transition-all shrink-0 ${
                    active
                      ? 'bg-[#5367E8] text-white shadow-sm'
                      : 'bg-[#171A2B] text-white hover:bg-[#5367E8]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors shrink-0 ${
                  active
                    ? 'bg-[#E9E3FA] text-[#171A2B] font-semibold'
                    : 'text-[#707184] hover:text-[#171A2B] hover:bg-[#EEEFFA]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
