import React from 'react';
import { PROCESS_STAGES } from '@/data/freelance';

interface ProcessTimelineProps {
  detailed?: boolean;
}

export function ProcessTimeline({ detailed = false }: ProcessTimelineProps) {
  return (
    <div className="divide-y divide-[#202033]/12 border-y border-[#202033]/12">
      {PROCESS_STAGES.map((stage) => (
        <div
          key={stage.number}
          className="py-8 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
        >
          <div className="lg:col-span-4 flex items-baseline gap-5">
            <span className="font-serif italic text-4xl sm:text-5xl font-light text-[#5367E8]">
              {stage.number}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#202033]">
              {stage.title}
            </h3>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <p className="text-base sm:text-lg text-[#202033]/85 leading-relaxed">
              {stage.summary}
            </p>

            {detailed && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white border border-[#202033]/10 space-y-1">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#5367E8]">
                    What Happens
                  </span>
                  <p className="text-xs sm:text-sm text-[#707184] leading-relaxed">
                    {stage.whatHappens}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-[#202033]/10 space-y-1">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#5367E8]">
                    Information Needed
                  </span>
                  <p className="text-xs sm:text-sm text-[#707184] leading-relaxed">
                    {stage.infoNeeded}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-[#202033]/10 space-y-1">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#9A8AE8]">
                    What to Expect
                  </span>
                  <p className="text-xs sm:text-sm text-[#707184] leading-relaxed">
                    {stage.whatToExpect}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white border border-[#202033]/10 space-y-1">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#9A8AE8]">
                    What Happens Next
                  </span>
                  <p className="text-xs sm:text-sm text-[#707184] leading-relaxed">
                    {stage.whatHappensNext}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
