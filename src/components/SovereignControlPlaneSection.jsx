import React from 'react';
import { ArrowRight } from 'lucide-react';
import { PLATFORM_SOLUTIONS } from '../data/platformSolutions';

/**
 * SovereignControlPlaneSection — Clean Vercel/Stripe-inspired hairline architectural layout.
 * Zero nested boxes: pure white canvas partitioned by crisp 1px hairlines.
 */
export default function SovereignControlPlaneSection({ onSelectSolution }) {
  return (
    <section className="w-full bg-white text-slate-900 border-t border-slate-200 py-14 sm:py-20 relative overflow-hidden">
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 relative z-10">
        {/* Horizontal Header Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start pb-10 mb-0">
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 tracking-[-0.03em] leading-[1.12]">
              An independent Enterprise Control Plane.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-slate-200 space-y-2.5">
            <p className="text-base text-slate-600 leading-relaxed font-normal">
              Hyperscalers govern agents, workflows, skills, and connected tools inside their own cloud. Model vendors govern their own models.
            </p>
            <p className="text-base text-slate-900 font-semibold leading-relaxed">
              NXπ sits above all of them: <span className="font-bold">self-hosted</span>, <span className="font-bold">provider-neutral</span>, and open by protocol.
            </p>
          </div>
        </div>

        {/* 3-Column 1px Hairline Grid (No heavy outer slabs, no inner nested boxes) */}
        <div className="border-y border-slate-200 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          {PLATFORM_SOLUTIONS.map((solution) => (
            <div
              key={solution.id}
              onClick={() => onSelectSolution(solution.id)}
              className="group bg-white hover:bg-slate-50/70 transition-colors p-6 sm:p-8 flex flex-col justify-between cursor-pointer"
            >
              <div>
                {/* Title */}
                <h3 className="text-xl sm:text-[1.4rem] font-black text-slate-900 leading-snug tracking-tight mb-3 group-hover:text-black">
                  {solution.title}
                </h3>

                {/* Elaborated Pillar Explanation */}
                <p className="text-sm text-slate-600 leading-relaxed font-normal mb-6">
                  {solution.shortDesc}
                </p>

                {/* Open Hairline-Divided Capability Rows */}
                {solution.tileCapabilities && (
                  <div className="border-t border-slate-200 divide-y divide-slate-200">
                    {solution.tileCapabilities.map((cap) => (
                      <div key={cap.label} className="py-3.5 flex flex-col gap-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-900">
                          {cap.label}
                        </span>
                        <span className="text-xs text-slate-600 leading-relaxed font-normal">
                          {cap.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Minimal Integrated Hairline Action Footer */}
              <div className="pt-5 mt-6 border-t border-slate-200">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSolution(solution.id);
                  }}
                  className="w-full inline-flex items-center justify-between text-sm font-bold text-slate-900 group-hover:text-black cursor-pointer"
                >
                  <span>Explore {solution.title}</span>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-black group-hover:translate-x-1 transition-all" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
