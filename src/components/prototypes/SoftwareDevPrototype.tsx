'use client';

import React, { useState } from 'react';

/**
 * Interactive Figma-Inspired Software Development Prototype
 *
 * Design Architecture:
 * - Editorial Typography Showcase with Figma artboard precision
 * - Primary vs Secondary typographic hierarchy
 * - Rich yet restrained micro-interactions (hover, click-select, category navigation)
 * - Accessible keyboard navigation (Tab, Enter, Space, aria-pressed)
 * - Mobile touch-optimized state handling with zero horizontal overflow
 * - Pure typography without cards, pills, logos, icons, or descriptive paragraphs
 */

interface TechItemProps {
  name: string;
  variant?: 'primary' | 'secondary' | 'database';
  isMono?: boolean;
  selectedTech: string | null;
  onSelect: (name: string) => void;
  className?: string;
}

function TechButton({
  name,
  variant = 'secondary',
  isMono = false,
  selectedTech,
  onSelect,
  className = '',
}: TechItemProps) {
  const isSelected = selectedTech === name;

  const fontClass = isMono ? 'font-mono' : 'font-sans';

  let sizeWeightClass = '';
  if (variant === 'primary') {
    sizeWeightClass = 'font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl';
  } else if (variant === 'database') {
    sizeWeightClass = isMono
      ? 'font-black text-3xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl tracking-[0.06em]'
      : 'font-extrabold text-3xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl';
  } else {
    sizeWeightClass = isMono
      ? 'font-black text-2xl sm:text-3xl md:text-4xl tracking-tight'
      : 'font-semibold text-xl sm:text-2xl md:text-3xl lg:text-4xl text-neutral-700';
  }

  return (
    <button
      type="button"
      role="button"
      aria-pressed={isSelected}
      tabIndex={0}
      onClick={() => onSelect(name)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(name);
        }
      }}
      className={`group relative inline-flex items-baseline text-left transition-all duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E60FF] focus-visible:ring-offset-4 rounded-sm ${className}`}
    >
      <span
        className={`${fontClass} ${sizeWeightClass} tracking-tight leading-none transition-colors duration-200 ${
          isSelected
            ? 'text-[#1E60FF]'
            : 'text-[#111111] group-hover:text-[#1E60FF]'
        }`}
      >
        {name}
      </span>

      {/* Figma-Style Underline / Selection Bar */}
      <span
        className={`absolute -bottom-1.5 left-0 right-0 h-[2.5px] bg-[#1E60FF] transition-all duration-200 ${
          isSelected
            ? 'opacity-100 scale-x-100'
            : 'opacity-0 scale-x-0 group-hover:opacity-60 group-hover:scale-x-100'
        } origin-left`}
        aria-hidden="true"
      />

      {/* Subtle Active Indicator Dot */}
      {isSelected && (
        <span
          className="absolute -top-1.5 -right-2 w-1.5 h-1.5 rounded-full bg-[#1E60FF] animate-pulse"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

export function SoftwareDevPrototype() {
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('frontend');

  const handleTechClick = (name: string) => {
    setSelectedTech((prev) => (prev === name ? null : name));
  };

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(`category-${categoryId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Helper to identify which category a technology belongs to
  const getCategoryName = (tech: string | null) => {
    if (!tech) return '';
    const frontend = ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Figma'];
    const backend = ['Node.js', 'Python', 'Express.js', 'C#', 'C++'];
    const db = ['MongoDB', 'SQL', 'REST APIs'];
    if (frontend.includes(tech)) return '01 / Frontend Development';
    if (backend.includes(tech)) return '02 / Backend Development';
    if (db.includes(tech)) return '03 / Database & APIs';
    return '';
  };

  return (
    <section className="relative w-full bg-white text-[#111111] py-12 sm:py-20 md:py-28 selection:bg-neutral-200 selection:text-black">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 space-y-16 sm:space-y-24 md:space-y-32">

        {/* ================= 1. FIGMA-INSPIRED HEADER & ARTBOARD NAV ================= */}
        <header className="space-y-6 border-b border-neutral-200/90 pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#1E60FF]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#1E60FF]">
                  01 / DISCIPLINE
                </span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#111111] uppercase">
                SOFTWARE DEVELOPMENT<span className="text-[#1E60FF]">.</span>
              </h2>
            </div>

            {/* Interactive Category Navigation Jumpers */}
            <nav aria-label="Category Quick Navigation" className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => scrollToCategory('frontend')}
                className={`px-3 py-1.5 transition-all duration-200 rounded border ${
                  activeCategory === 'frontend'
                    ? 'text-[#1E60FF] border-[#1E60FF]/50 bg-blue-50/50 font-bold'
                    : 'text-neutral-500 border-neutral-200/80 hover:text-[#111111] hover:border-neutral-300'
                }`}
              >
                01 FRONTEND
              </button>
              <button
                type="button"
                onClick={() => scrollToCategory('backend')}
                className={`px-3 py-1.5 transition-all duration-200 rounded border ${
                  activeCategory === 'backend'
                    ? 'text-[#1E60FF] border-[#1E60FF]/50 bg-blue-50/50 font-bold'
                    : 'text-neutral-500 border-neutral-200/80 hover:text-[#111111] hover:border-neutral-300'
                }`}
              >
                02 BACKEND
              </button>
              <button
                type="button"
                onClick={() => scrollToCategory('database')}
                className={`px-3 py-1.5 transition-all duration-200 rounded border ${
                  activeCategory === 'database'
                    ? 'text-[#1E60FF] border-[#1E60FF]/50 bg-blue-50/50 font-bold'
                    : 'text-neutral-500 border-neutral-200/80 hover:text-[#111111] hover:border-neutral-300'
                }`}
              >
                03 DATABASE &amp; APIS
              </button>
            </nav>
          </div>

          {/* Interactive State Bar (Figma Canvas Status) */}
          <div className="flex items-center justify-between text-xs font-mono pt-2 text-neutral-400">
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${selectedTech ? 'bg-[#1E60FF]' : 'bg-neutral-300'}`} />
              {selectedTech ? (
                <span>
                  ACTIVE: <strong className="text-[#1E60FF] font-semibold">{selectedTech}</strong>{' '}
                  <span className="text-neutral-400">({getCategoryName(selectedTech)})</span>
                </span>
              ) : (
                <span>SELECT ANY TECHNOLOGY NAME TO INSPECT</span>
              )}
            </div>

            {selectedTech && (
              <button
                type="button"
                onClick={() => setSelectedTech(null)}
                className="text-xs text-neutral-400 hover:text-[#1E60FF] transition-colors underline uppercase tracking-wider"
              >
                Reset
              </button>
            )}
          </div>
        </header>

        {/* ================= 2. CATEGORY 01: FRONTEND DEVELOPMENT ================= */}
        {/* Composition: Dominant primary display row + baseline supporting constellation */}
        <div id="category-frontend" className="scroll-mt-28 space-y-8 sm:space-y-10">
          {/* Understated Category Label */}
          <div className="flex items-center justify-between border-b border-neutral-200/80 pb-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#1E60FF]">01</span>
              <span className="h-[1px] w-6 bg-neutral-200" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">
                Frontend Development
              </h3>
            </div>
            <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider hidden sm:inline">
              Primary: React · Next.js
            </span>
          </div>

          {/* Primary Technologies: React & Next.js in Monumental Scale */}
          <div className="flex flex-wrap items-baseline gap-x-8 sm:gap-x-12 gap-y-4">
            <TechButton
              name="React"
              variant="primary"
              selectedTech={selectedTech}
              onSelect={handleTechClick}
            />
            <span className="text-4xl sm:text-5xl md:text-6xl font-light text-neutral-300 select-none">/</span>
            <TechButton
              name="Next.js"
              variant="primary"
              selectedTech={selectedTech}
              onSelect={handleTechClick}
            />
          </div>

          {/* Secondary Technologies: TypeScript, JavaScript, Figma in balanced medium tier */}
          <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-10 gap-y-3 pt-2">
            <TechButton
              name="TypeScript"
              selectedTech={selectedTech}
              onSelect={handleTechClick}
            />
            <span className="text-lg font-light text-neutral-300 select-none">/</span>
            <TechButton
              name="JavaScript"
              selectedTech={selectedTech}
              onSelect={handleTechClick}
            />
            <span className="text-lg font-light text-neutral-300 select-none">/</span>
            <TechButton
              name="Figma"
              selectedTech={selectedTech}
              onSelect={handleTechClick}
            />
          </div>
        </div>

        {/* Subtle Section Divider */}
        <div className="w-full h-[1px] bg-neutral-200/60" />

        {/* ================= 3. CATEGORY 02: BACKEND DEVELOPMENT ================= */}
        {/* Composition: Powerhouse display row + indented stepped secondary tier */}
        <div id="category-backend" className="scroll-mt-28 space-y-8 sm:space-y-10">
          {/* Understated Category Label */}
          <div className="flex items-center justify-between border-b border-neutral-200/80 pb-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#1E60FF]">02</span>
              <span className="h-[1px] w-6 bg-neutral-200" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">
                Backend Development
              </h3>
            </div>
            <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider hidden sm:inline">
              Primary: Node.js · Python
            </span>
          </div>

          {/* Primary Technologies: Node.js & Python */}
          <div className="flex flex-wrap items-baseline gap-x-8 sm:gap-x-12 gap-y-4">
            <TechButton
              name="Node.js"
              variant="primary"
              selectedTech={selectedTech}
              onSelect={handleTechClick}
            />
            <span className="text-4xl sm:text-5xl md:text-6xl font-light text-neutral-300 select-none">/</span>
            <TechButton
              name="Python"
              variant="primary"
              selectedTech={selectedTech}
              onSelect={handleTechClick}
            />
          </div>

          {/* Secondary Technologies: Express.js, C#, C++ (Asymmetric Indented Stepped Tier) */}
          <div className="pl-5 sm:pl-8 border-l-2 border-[#1E60FF]/25 py-1">
            <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-10 gap-y-3">
              <TechButton
                name="Express.js"
                selectedTech={selectedTech}
                onSelect={handleTechClick}
              />
              <span className="text-lg font-light text-neutral-300 select-none">/</span>
              <TechButton
                name="C#"
                isMono
                selectedTech={selectedTech}
                onSelect={handleTechClick}
              />
              <span className="text-lg font-light text-neutral-300 select-none">/</span>
              <TechButton
                name="C++"
                isMono
                selectedTech={selectedTech}
                onSelect={handleTechClick}
              />
            </div>
          </div>
        </div>

        {/* Subtle Section Divider */}
        <div className="w-full h-[1px] bg-neutral-200/60" />

        {/* ================= 4. CATEGORY 03: DATABASE & APIS ================= */}
        {/* Composition: 3-column architectural spread with contrasting typographic textures */}
        <div id="category-database" className="scroll-mt-28 space-y-8 sm:space-y-10">
          {/* Understated Category Label */}
          <div className="flex items-center justify-between border-b border-neutral-200/80 pb-3">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-[#1E60FF]">03</span>
              <span className="h-[1px] w-6 bg-neutral-200" />
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-neutral-500">
                Database &amp; APIs
              </h3>
            </div>
            <span className="font-mono text-[11px] text-neutral-400 uppercase tracking-wider hidden sm:inline">
              Architecture &amp; Contracts
            </span>
          </div>

          {/* Rhythmic Spread: MongoDB, SQL, REST APIs on clean lines */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 lg:gap-12 pt-2 items-baseline">
            {/* MongoDB - Display sans */}
            <div>
              <TechButton
                name="MongoDB"
                variant="database"
                className="whitespace-nowrap"
                selectedTech={selectedTech}
                onSelect={handleTechClick}
              />
            </div>

            {/* SQL - Monumental Monospace */}
            <div className="sm:text-center">
              <TechButton
                name="SQL"
                variant="database"
                isMono
                className="whitespace-nowrap"
                selectedTech={selectedTech}
                onSelect={handleTechClick}
              />
            </div>

            {/* REST APIs - Tracked Sans */}
            <div className="sm:text-right">
              <TechButton
                name="REST APIs"
                variant="database"
                className="whitespace-nowrap"
                selectedTech={selectedTech}
                onSelect={handleTechClick}
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
