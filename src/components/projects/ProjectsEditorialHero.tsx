'use client';

import React from 'react';
import { MasterSubpageHero } from '@/components/ui/MasterSubpageHero';

export function ProjectsEditorialHero() {
  return (
    <MasterSubpageHero
      prefix="MY"
      title="PROJECTS"
      subtitle="SELECTED WORKS & TECHNICAL DEPLOYMENTS"
      backHref="/"
      backLabel="HOME"
      showScrollCue
    />
  );
}
