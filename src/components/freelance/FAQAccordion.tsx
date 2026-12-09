'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import type { ServiceFAQ } from '@/data/freelance';

interface FAQAccordionProps {
  items: readonly ServiceFAQ[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="divide-y divide-[#202033]/12 border-y border-[#202033]/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-5 sm:py-6">
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-6 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5367E8] rounded-sm"
            >
              <span className="text-base sm:text-lg font-semibold text-[#202033] group-hover:text-[#5367E8] transition-colors">
                {item.question}
              </span>
              <span
                className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                  isOpen
                    ? 'border-[#5367E8] bg-[#5367E8] text-white'
                    : 'border-[#202033]/15 text-[#707184] group-hover:border-[#5367E8] group-hover:text-[#5367E8]'
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <div className="mt-3 pr-10 text-sm sm:text-base text-[#707184] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
