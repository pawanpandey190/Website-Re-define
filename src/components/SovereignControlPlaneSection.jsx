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
    <section className="w-full bg-white text-slate-900 border-t border-slate-200 py-16 sm:py-24 relative overflow-hidden">
      
      {/* Background Subtle Blueprint Grid Accent */}
      <div className="absolute inset-0 bg-grid-blueprint opacity-60 pointer-events-none" />

      {/* Full-Width Expansive Container (Spans 100% Screen Width) */}
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 relative z-10">
        
        {/* Horizontal Header Block: Architectural 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-12 sm:pb-16 border-b border-slate-200 mb-12 sm:mb-14">
          
          {/* Left: Refined Headline */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 tracking-[-0.03em] leading-[1.12]">
              An independent control plane.{' '}
              <span className="text-slate-500 font-extrabold block sm:inline">
                Not another agent builder.
              </span>
            </h2>
          </div>

          {/* Right: Architectural Column with Clean Vertical Divider */}
          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-slate-200 space-y-3">
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Hyperscalers govern agents inside their own cloud. Model vendors govern their own models.
            </p>
            <p className="text-base sm:text-lg text-slate-900 font-semibold leading-relaxed">
              NXπ sits above all of them: <span className="text-slate-900 font-bold">self-hosted</span>, <span className="text-slate-900 font-bold">provider-neutral</span>, and open by protocol.
            </p>
          </div>

        </div>

        {/* 3 Compact, Refined Solution Tiles (Not bloated / big) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-10">
          {PLATFORM_SOLUTIONS.map((solution) => (
            <div
              key={solution.index}
              onClick={() => onSelectSolution(solution.id)}
              className="group p-7 sm:p-8 rounded-2xl bg-slate-50/80 border-2 border-slate-200 hover:border-slate-900 hover:bg-white transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl cursor-pointer w-full"
            >
              <div className="space-y-5">
                
                {/* Index & Badge */}
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
                  <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-slate-900 transition-colors">
                    {solution.index}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 shadow-2xs">
                    {solution.badge}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug tracking-tight group-hover:text-black transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">
                    {solution.subtitle}
                  </p>
                </div>

                {/* Compact Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {solution.shortDesc}
                </p>

                {/* Metric Strip */}
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-slate-900">
                    {solution.stat}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    {solution.statLabel}
                  </span>
                </div>

              </div>

              {/* Action Trigger */}
              <div className="pt-5 mt-5 border-t border-slate-200">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSolution(solution.id);
                  }}
                  className="w-full inline-flex items-center justify-between py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-bold text-slate-900 group-hover:text-white group-hover:bg-slate-900 border border-slate-200 group-hover:border-slate-900 transition-all cursor-pointer"
                >
                  <span>Explain solution & architecture</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
