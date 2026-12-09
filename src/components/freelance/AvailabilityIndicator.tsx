import React from 'react';
import { FREELANCE_AVAILABILITY } from '@/data/freelance';

interface AvailabilityIndicatorProps {
  className?: string;
}

export function AvailabilityIndicator({ className = '' }: AvailabilityIndicatorProps) {
  if (!FREELANCE_AVAILABILITY.available) {
    return null;
  }

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-[#5367E8]/25 shadow-xs ${className}`}
    >
      <span className="w-2 h-2 rounded-full bg-[#5367E8]" aria-hidden="true" />
      <span className="text-[11px] font-mono font-medium uppercase tracking-[0.2em] text-[#202033]">
        {FREELANCE_AVAILABILITY.label}
      </span>
    </div>
  );
}
