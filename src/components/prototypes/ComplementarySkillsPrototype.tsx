'use client';

import React, { useState } from 'react';

/**
 * Isolated Prototype: Complementary Skills (02 AI, 03 Design, 04 Cybersecurity)
 *
 * Design Architecture:
 * - Handcrafted, Figma-inspired editorial layout tailored for each discipline.
 * - 02 AI & Automation: Interlocking architectural columns establishing the relationship between
 *   model intelligence (Python + OpenAI) and workflow pipelines (n8n + Automated Pipelines).
 * - 03 Design & Creative Tools: Refined editorial layout cleanly separating UI engineering from
 *   graphic composition with curated typography.
 * - 04 Cybersecurity: Structured technical register with clean monospace geometry and precise hairline
 *   rules — zero hacker clichés, zero terminal backgrounds, zero neon green.
 * - Pure typography without cards, pills, logos, icons, or fake rating bars.
 */

interface SkillButtonProps {
  name: string;
  variant?: 'hero' | 'primary' | 'secondary' | 'mono';
  selectedSkill: string | null;
  onSelect: (name: string) => void;
  className?: string;
}

function SkillButton({
  name,
  variant = 'secondary',
  selectedSkill,
  onSelect,
  className = '',
}: SkillButtonProps) {
  const isSelected = selectedSkill === name;

  let fontClass = 'font-sans';
  let sizeWeightClass = '';

  switch (variant) {
    case 'hero':
      sizeWeightClass = 'font-black text-4xl sm:text-5xl md:text-6xl tracking-tight';
      break;
    case 'primary':
      sizeWeightClass = 'font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight';
      break;
    case 'mono':
      fontClass = 'font-mono';
      sizeWeightClass = 'font-bold text-2xl sm:text-3xl md:text-4xl tracking-tight';
      break;
    case 'secondary':
    default:
      sizeWeightClass = 'font-semibold text-xl sm:text-2xl md:text-3xl tracking-tight text-neutral-700';
      break;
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
        className={`${fontClass} ${sizeWeightClass} leading-tight transition-colors duration-200 ${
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

      {/* Subtle Active Indicator Node */}
      {isSelected && (
        <span
          className="absolute -top-1.5 -right-2 w-1.5 h-1.5 rounded-full bg-[#1E60FF] animate-pulse"
          aria-hidden="true"
        />
      )}
    </button>
  );
}

export function ComplementarySkillsPrototype() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('ai');

  const handleSkillClick = (name: string) => {
    setSelectedSkill((prev) => (prev === name ? null : name));
  };

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(`category-${categoryId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getCategoryAttribution = (skill: string | null) => {
    if (!skill) return '';
    const aiSkills = ['Python', 'OpenAI', 'LLM Integration', 'API Integration', 'n8n', 'Automated Pipelines', 'Webhook Routing'];
    const designSkills = ['Figma', 'Wireframing', 'Adobe Photoshop', 'Adobe Illustrator'];
    const cyberSkills = ['Kali Linux', 'Nmap', 'Wireshark', 'Burp Suite', 'Linux', 'Web Security', 'Network Security', 'Security Analysis'];

    if (aiSkills.includes(skill)) return '02 / AI & Automation';
    if (designSkills.includes(skill)) return '03 / Design & Creative Tools';
    if (cyberSkills.includes(skill)) return '04 / Cybersecurity';
    return '';
  };

  return (
    <section className="relative w-full bg-white text-[#111111] py-12 sm:py-20 md:py-28 selection:bg-neutral-200 selection:text-black">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 space-y-20 sm:space-y-28 md:space-y-36">

        {/* ================= 1. REFINED EDITORIAL HEADER & NAVIGATION ================= */}
        <header className="space-y-6 border-b border-neutral-200/90 pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#1E60FF]" />
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#1E60FF]">
                  02 · 03 · 04 / COMPLEMENTARY DISCIPLINES
                </span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#111111] uppercase">
                COMPLEMENTARY EXPERTISE<span className="text-[#1E60FF]">.</span>
              </h2>
            </div>

            {/* Interactive Category Jumpers */}
            <nav aria-label="Discipline Navigation" className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <button
                type="button"
                onClick={() => scrollToCategory('ai')}
                className={`px-3 py-1.5 transition-all duration-200 rounded border ${
                  activeCategory === 'ai'
                    ? 'text-[#1E60FF] border-[#1E60FF]/50 bg-blue-50/50 font-bold'
                    : 'text-neutral-500 border-neutral-200/80 hover:text-[#111111] hover:border-neutral-300'
                }`}
              >
                02 AI &amp; AUTOMATION
              </button>
              <button
                type="button"
                onClick={() => scrollToCategory('design')}
                className={`px-3 py-1.5 transition-all duration-200 rounded border ${
                  activeCategory === 'design'
                    ? 'text-[#1E60FF] border-[#1E60FF]/50 bg-blue-50/50 font-bold'
                    : 'text-neutral-500 border-neutral-200/80 hover:text-[#111111] hover:border-neutral-300'
                }`}
              >
                03 DESIGN &amp; CREATIVE
              </button>
              <button
                type="button"
                onClick={() => scrollToCategory('cyber')}
                className={`px-3 py-1.5 transition-all duration-200 rounded border ${
                  activeCategory === 'cyber'
                    ? 'text-[#1E60FF] border-[#1E60FF]/50 bg-blue-50/50 font-bold'
                    : 'text-neutral-500 border-neutral-200/80 hover:text-[#111111] hover:border-neutral-300'
                }`}
              >
                04 CYBERSECURITY
              </button>
            </nav>
          </div>

          {/* Interactive State Bar */}
          <div className="flex items-center justify-between text-xs font-mono pt-2 text-neutral-400">
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${selectedSkill ? 'bg-[#1E60FF]' : 'bg-neutral-300'}`} />
              {selectedSkill ? (
                <span>
                  ACTIVE: <strong className="text-[#1E60FF] font-semibold">{selectedSkill}</strong>{' '}
                  <span className="text-neutral-400">({getCategoryAttribution(selectedSkill)})</span>
                </span>
              ) : (
                <span>SELECT ANY SKILL NAME TO INSPECT</span>
              )}
            </div>

            {selectedSkill && (
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="text-xs text-neutral-400 hover:text-[#1E60FF] transition-colors underline uppercase tracking-wider"
              >
                Reset
              </button>
            )}
          </div>
        </header>

        {/* ================= 2. CATEGORY 02: AI & AUTOMATION ================= */}
        {/* Composition: Two Interlocking Architectural Columns (Intelligence & Pipeline Execution) */}
        <div id="category-ai" className="scroll-mt-28 space-y-10 sm:space-y-12">
          {/* Category Header */}
          <div className="border-b border-neutral-200/80 pb-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#1E60FF]">02</span>
                <span className="h-[1px] w-6 bg-neutral-200" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#111111]">
                  AI &amp; Automation
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 px-2 py-0.5 rounded bg-neutral-100 border border-neutral-200/60 self-start sm:self-auto">
                COMPLEMENTARY
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed max-w-3xl">
              Complementary capabilities applied to orchestrate autonomous workflows, connect model APIs, and streamline data pipelines.
            </p>
          </div>

          {/* Interlocking 2-Column Architectural Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            {/* Column 1: AI Integration & Intelligent Applications (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-baseline justify-between border-b border-neutral-100 pb-2">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  AI Integration &amp; Intelligent Applications
                </h4>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider hidden sm:inline">
                  Foundation Models
                </span>
              </div>

              {/* Prominent Hero Skills: Python & OpenAI */}
              <div className="flex flex-wrap items-baseline gap-x-8 sm:gap-x-10 gap-y-3 pt-1">
                <SkillButton
                  name="Python"
                  variant="hero"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
                <span className="text-3xl sm:text-4xl font-light text-neutral-300 select-none">/</span>
                <SkillButton
                  name="OpenAI"
                  variant="hero"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
              </div>

              {/* Connected Supporting Skills: LLM Integration & API Integration */}
              <div className="flex flex-wrap items-center gap-x-6 sm:gap-x-8 gap-y-2 pt-2">
                <SkillButton
                  name="LLM Integration"
                  variant="secondary"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
                <span className="text-lg font-light text-neutral-300 select-none">/</span>
                <SkillButton
                  name="API Integration"
                  variant="secondary"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
              </div>
            </div>

            {/* Column 2: Workflow Automation (5 cols) */}
            <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-neutral-200/80 lg:pl-10">
              <div className="flex items-baseline justify-between border-b border-neutral-100 pb-2">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  Workflow Automation
                </h4>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider hidden sm:inline">
                  Orchestration
                </span>
              </div>

              {/* Prominent Hero Skill: n8n */}
              <div className="pt-1">
                <SkillButton
                  name="n8n"
                  variant="hero"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
              </div>

              {/* Supporting Pipeline Skills */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2">
                <SkillButton
                  name="Automated Pipelines"
                  variant="secondary"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
                <span className="text-lg font-light text-neutral-300 select-none">/</span>
                <SkillButton
                  name="Webhook Routing"
                  variant="secondary"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Hairline Section Divider */}
        <div className="w-full h-[1px] bg-neutral-200/70" />

        {/* ================= 3. CATEGORY 03: DESIGN & CREATIVE TOOLS ================= */}
        {/* Composition: Editorial Asymmetric Spread cleanly separating UI from Graphic Craft */}
        <div id="category-design" className="scroll-mt-28 space-y-10 sm:space-y-12">
          {/* Category Header */}
          <div className="border-b border-neutral-200/80 pb-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#1E60FF]">03</span>
                <span className="h-[1px] w-6 bg-neutral-200" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#111111]">
                  Design &amp; Creative Tools
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 px-2 py-0.5 rounded bg-neutral-100 border border-neutral-200/60 self-start sm:self-auto">
                COMPLEMENTARY
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed max-w-3xl">
              Applied design skills that facilitate crafting intuitive user interfaces and polished visual assets.
            </p>
          </div>

          {/* Side-by-Side Editorial Discipline Panels */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 lg:gap-16">
            {/* 03.1 Frontend UI Design */}
            <div className="space-y-5">
              <div className="border-b border-neutral-100 pb-2 flex items-baseline justify-between">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  03.1 / Frontend UI Design
                </h4>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
                  <SkillButton
                    name="Figma"
                    variant="primary"
                    selectedSkill={selectedSkill}
                    onSelect={handleSkillClick}
                  />
                  <span className="text-2xl font-light text-neutral-300 select-none">/</span>
                  <SkillButton
                    name="Wireframing"
                    variant="secondary"
                    selectedSkill={selectedSkill}
                    onSelect={handleSkillClick}
                  />
                </div>
              </div>

              <p className="text-xs font-mono text-neutral-400 pt-2 border-t border-neutral-100/70 italic">
                Wireframing, component systems, and responsive UI layouts.
              </p>
            </div>

            {/* 03.2 Graphic Design */}
            <div className="space-y-5 md:border-l md:border-neutral-200/80 md:pl-10 lg:pl-12">
              <div className="border-b border-neutral-100 pb-2 flex items-baseline justify-between">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  03.2 / Graphic Design
                </h4>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline gap-x-6 sm:gap-x-8 gap-y-3">
                  <SkillButton
                    name="Figma"
                    variant="primary"
                    selectedSkill={selectedSkill}
                    onSelect={handleSkillClick}
                  />
                  <span className="text-2xl font-light text-neutral-300 select-none">/</span>
                  <SkillButton
                    name="Adobe Photoshop"
                    variant="primary"
                    selectedSkill={selectedSkill}
                    onSelect={handleSkillClick}
                  />
                </div>

                <div className="pt-1">
                  <SkillButton
                    name="Adobe Illustrator"
                    variant="secondary"
                    selectedSkill={selectedSkill}
                    onSelect={handleSkillClick}
                  />
                </div>
              </div>

              <p className="text-xs font-mono text-neutral-400 pt-2 border-t border-neutral-100/70 italic">
                Visual assets, vector composition, and creative design.
              </p>
            </div>
          </div>
        </div>

        {/* Subtle Hairline Section Divider */}
        <div className="w-full h-[1px] bg-neutral-200/70" />

        {/* ================= 4. CATEGORY 04: CYBERSECURITY ================= */}
        {/* Composition: Technical Register & Structured Architecture (No hacker clichés or terminal gimmicks) */}
        <div id="category-cyber" className="scroll-mt-28 space-y-10 sm:space-y-12">
          {/* Category Header */}
          <div className="border-b border-neutral-200/80 pb-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#1E60FF]">04</span>
                <span className="h-[1px] w-6 bg-neutral-200" />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#111111]">
                  Cybersecurity
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 px-2 py-0.5 rounded bg-neutral-100 border border-neutral-200/60 self-start sm:self-auto">
                PRACTICAL INTEREST
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#666666] leading-relaxed max-w-3xl">
              Practical technical interest and methodology focused on foundational application security and network analysis.
            </p>
          </div>

          {/* Technical Register: Precise Two-Tier Architecture */}
          <div className="space-y-8 sm:space-y-10">
            {/* 04.1 Security Analysis & Tools (Monospace Geometric Register) */}
            <div className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-neutral-100 pb-2">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  04.1 / Security Analysis &amp; Tools
                </h4>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider hidden sm:inline">
                  Environment &amp; Tooling
                </span>
              </div>

              {/* Technical Monospace Row with Clean Architectural Alignment */}
              <div className="flex flex-wrap items-baseline gap-x-6 sm:gap-x-10 gap-y-3 pt-1">
                <SkillButton
                  name="Kali Linux"
                  variant="mono"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
                <span className="text-xl font-light text-neutral-300 select-none">/</span>
                <SkillButton
                  name="Nmap"
                  variant="mono"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
                <span className="text-xl font-light text-neutral-300 select-none">/</span>
                <SkillButton
                  name="Wireshark"
                  variant="mono"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
                <span className="text-xl font-light text-neutral-300 select-none">/</span>
                <SkillButton
                  name="Burp Suite"
                  variant="mono"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
                <span className="text-xl font-light text-neutral-300 select-none">/</span>
                <SkillButton
                  name="Linux"
                  variant="mono"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
              </div>
            </div>

            {/* 04.2 Core Disciplines (Structured Sans Geometric Foundation) */}
            <div className="space-y-4 pt-2 border-t border-neutral-100">
              <div className="flex items-baseline justify-between border-b border-neutral-100 pb-2">
                <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                  04.2 / Core Disciplines
                </h4>
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider hidden sm:inline">
                  Analytical Methodology
                </span>
              </div>

              {/* High-Contrast Structured Methodology */}
              <div className="flex flex-wrap items-baseline gap-x-8 sm:gap-x-12 gap-y-3 pt-1">
                <SkillButton
                  name="Web Security"
                  variant="primary"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
                <span className="text-2xl font-light text-neutral-300 select-none">/</span>
                <SkillButton
                  name="Network Security"
                  variant="primary"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
                <span className="text-2xl font-light text-neutral-300 select-none">/</span>
                <SkillButton
                  name="Security Analysis"
                  variant="primary"
                  selectedSkill={selectedSkill}
                  onSelect={handleSkillClick}
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
