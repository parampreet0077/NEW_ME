import React from 'react';
import type { Metadata } from 'next';
import { MasterSubpageHero } from '@/components/ui/MasterSubpageHero';
import { DemoOne3DMonogram } from '@/components/graphics/DemoOne3DMonogram';

export const metadata: Metadata = {
  title: 'Graphics — Parampreet Singh',
  description:
    'Interactive graphic design demos and 3D visual experiments by Parampreet Singh.',
};

export default function GraphicsPage() {
  return (
    <div
      className="w-full min-h-screen text-[#111111]"
      style={{
        background:
          'radial-gradient(760px 420px at 84% 25%, rgba(220, 235, 255, 0.45), transparent 72%), radial-gradient(680px 360px at 16% 74%, rgba(234, 231, 255, 0.5), transparent 72%), linear-gradient(180deg, #F8FAFF 0%, #F4F2FF 60%, #EAE7FF 100%)',
      }}
    >
      {/* Master Subpage Hero */}
      <MasterSubpageHero
        prefix="CREATIVE"
        title="GRAPHICS"
        subtitle="INTERACTIVE VISUALS & 3D DESIGN DEMOS"
        backHref="/"
        backLabel="HOME"
        showScrollCue
      />

      {/* Demo One Showcase Area — Full Width like Welcome Section */}
      <section className="w-full">
        <DemoOne3DMonogram />
      </section>
    </div>
  );
}
