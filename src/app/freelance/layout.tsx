import React from 'react';
import { FreelanceNavigation } from '@/components/freelance/FreelanceNavigation';

export default function FreelanceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="freelance-studio min-h-screen bg-[#F8F7F4] text-[#202033] selection:bg-[#DDE5FF] selection:text-[#171A2B]"
      style={
        {
          '--fl-bg': '#F8F7F4',
          '--fl-bg-alt': '#EEEFFA',
          '--fl-navy': '#171A2B',
          '--fl-cobalt': '#5367E8',
          '--fl-lavender': '#9A8AE8',
          '--fl-muted-blue': '#DDE5FF',
          '--fl-soft-lavender': '#E9E3FA',
          '--fl-ink': '#202033',
          '--fl-muted': '#707184',
        } as React.CSSProperties
      }
    >
      <FreelanceNavigation />
      {children}
    </div>
  );
}
