import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PLATFORM_SOLUTIONS } from '../data/platformSolutions';

/*
 * SovereignControlPlaneSection — Compact Executive Tiles Linking to Dedicated Explainability Page
 * 
 * Sits directly below the Hero on the homepage.
 * Features 3 real platform solutions:
 * 1. Governed Coding Gateway for Claude Code and Cursor
 * 2. Enterprise Runtime Guardrails
 * 3. Govern and Audit of Agents, Workflows & Connected Applications
 * 
 * - Compact, sleek, and breathable (no large bloated tiles)
 * - Clicking any tile navigates to the dedicated Solution Explainability Page (no popups)
 * - Strictly monochrome black, slate, and grey palette.
 */
export default function SovereignControlPlaneSection({ onSelectSolution }) {
  return (
    <section className="w-full bg-white text-slate-900 border-t border-slate-200 py-14 sm:py-20 relative overflow-hidden">
      
      {/* Background Subtle Blueprint Grid Accent */}
      <div className="absolute inset-0 bg-grid-blueprint opacity-60 pointer-events-none" />

      {/* Full-Width Expansive Container (Spans 100% Screen Width) */}
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 relative z-10">
        
        {/* Horizontal Header Block: Architectural 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start pb-8 sm:pb-10 border-b border-slate-200 mb-8 sm:mb-10">
          
          {/* Left: Refined Headline */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 tracking-[-0.03em] leading-[1.12]">
              An independent Enterprise Control Plane.
            </h2>
          </div>

          {/* Right: Architectural Column with Clean Vertical Divider */}
          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-slate-200 space-y-2.5">
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              Hyperscalers govern agents, workflows, skills, and connected tools inside their own cloud. Model vendors govern their own models.
            </p>
            <p className="text-base text-slate-900 font-semibold leading-relaxed">
              NXπ sits above all of them: <span className="text-slate-900 font-bold">self-hosted</span>, <span className="text-slate-900 font-bold">provider-neutral</span>, and open by protocol.
            </p>
          </div>

        </div>

        {/* 3 Compact Solution Tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6">
          {PLATFORM_SOLUTIONS.map((solution) => (
              <div
              key={solution.id}
              onClick={() => onSelectSolution(solution.id)}
              className="group p-6 sm:p-8 lg:min-h-[520px] rounded-2xl bg-slate-100/70 hover:bg-slate-100 border border-slate-200/90 hover:border-slate-300/90 transition-colors flex flex-col justify-between cursor-pointer w-full"
            >
              <div className="space-y-4">
                
                {/* Title */}
                <h3 className="text-xl sm:text-[1.4rem] font-black text-slate-900 leading-snug tracking-tight group-hover:text-black transition-colors">
                  {solution.title}
                </h3>

                {/* Elaborated Pillar Explanation */}
                <p className="text-[13px] sm:text-sm text-slate-700 leading-relaxed font-normal">
                  {solution.shortDesc}
                </p>

                {/* Pillar Capabilities Breakdown */}
                {solution.tileCapabilities && (
                  <div className="pt-3.5 border-t border-slate-200/80 space-y-2.5">
                    {solution.tileCapabilities.map((cap) => (
                      <div
                        key={cap.label}
                        className="rounded-lg bg-white/95 border border-slate-200/90 px-3.5 py-2.5 flex flex-col gap-1"
                      >
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-900">
                          {cap.label}
                        </span>
                        <span className="text-xs text-slate-600 leading-snug font-normal">
                          {cap.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

              </div>

              {/* Action Trigger (Centered 'Explore' button, no arrow) */}
              <div className="pt-5 mt-6 border-t border-slate-200/80">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSolution(solution.id);
                  }}
                  className="w-full text-center py-3 px-4 rounded-lg text-sm font-bold text-slate-900 group-hover:text-white group-hover:bg-slate-900 border border-slate-300 group-hover:border-slate-900 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <span>Explore</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
