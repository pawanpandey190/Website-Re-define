import React from 'react';
import { 
  Shield, Database, RefreshCw, Lock, ArrowRight, 
  Layers, ShieldCheck, Zap, Scale,
  CheckCircle2, Terminal, ChevronRight, Cpu
} from 'lucide-react';

/*
 * SovereignControlPlaneSection — Palantir-Style Refined Homepage Section
 * 
 * Sits directly below the Hero on the homepage.
 * Features:
 * - Clean horizontal layout: Left headline + Right description (reduced font size, side-by-side)
 * - Expansive, wide tiles for the 3 core pillars
 * - Direct navigation to deep dive detail page
 */
export default function SovereignControlPlaneSection({ onExploreDetails, onBriefingClick }) {
  const pillars = [
    {
      index: '01',
      title: 'Self-Hosted Sovereign Enclave',
      subtitle: 'Your infrastructure, your keys, your models.',
      description: 'Deploy on your existing Azure estate or Docker bare-metal hosts with customer-held keys. Federate your corporate Okta/Entra IdP. Absolute zero model data egress.',
      stat: '0.00 Bytes',
      statLabel: 'Data Egress',
      targetSection: 'detail-control-plane',
      actionText: 'Explore control plane architecture'
    },
    {
      index: '02',
      title: '10-Stage Governed Run',
      subtitle: 'Identity, policy, approval, eval & HMAC chain.',
      description: 'Every prompt, tool execution, and agent-to-agent hop passes through centralized request-path policy. High-consequence decisions park for cryptographic dual approval.',
      stat: '10 Stages',
      statLabel: 'Chain of Custody',
      targetSection: 'detail-governed-run',
      actionText: 'Walk through 10-stage lifecycle'
    },
    {
      index: '03',
      title: '6 Built-in Defensibility Moats',
      subtitle: 'Engineered in kernel, not bolted on in an analytics dashboard.',
      description: 'Centralized policy gates, PostgreSQL Row-Level Security, strict separation of duties, and bit-for-bit replayable audit trails ready for regulatory cross-examination.',
      stat: '562 Routes',
      statLabel: '0 Handler Checks',
      targetSection: 'detail-architecture',
      actionText: 'Inspect architectural moats'
    }
  ];

  return (
    <section className="w-full bg-white text-slate-900 border-t border-slate-200 py-16 sm:py-24 relative overflow-hidden">
      
      {/* Background Subtle Blueprint Grid Accent */}
      <div className="absolute inset-0 bg-grid-blueprint opacity-60 pointer-events-none" />

      {/* Expansive Wide Container (Increased Width for Tiles) */}
      <div className="max-w-[94rem] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        
        {/* Horizontal Header Block: Architectural 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-12 sm:pb-16 border-b border-slate-200 mb-12 sm:mb-16">
          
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
              NXπ sits above all of them: <span className="text-emerald-700 font-bold">self-hosted</span>, <span className="text-emerald-700 font-bold">provider-neutral</span>, and open by protocol.
            </p>
          </div>

        </div>

        {/* 3 Expansive Wide Tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-14 sm:mb-18">
          {pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="group p-8 sm:p-10 rounded-3xl bg-slate-50/80 border-2 border-slate-200 hover:border-emerald-500 hover:bg-white transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl w-full"
            >
              <div className="space-y-6">
                
                {/* Index & Stat Badge */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-emerald-700 transition-colors">
                    {pillar.index}
                  </span>
                  <div className="text-right">
                    <span className="block text-2xl font-mono font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {pillar.stat}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      {pillar.statLabel}
                    </span>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-2xl lg:text-[1.65rem] font-extrabold text-slate-900 leading-snug tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-800">
                    {pillar.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {pillar.description}
                </p>
              </div>

              {/* Action Button: Opens Detail Page */}
              <div className="pt-6 mt-6 border-t border-slate-200">
                <button
                  onClick={() => onExploreDetails(pillar.targetSection)}
                  className="w-full inline-flex items-center justify-between py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-700 group-hover:bg-emerald-50/70 border border-transparent group-hover:border-emerald-200 transition-all cursor-pointer"
                >
                  <span>{pillar.actionText}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Live Engineering Proof Banner */}
        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 mb-14 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase">
                <Terminal className="w-3.5 h-3.5" />
                <span>VERIFIABLE ENGINEERING AUDIT</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
                562 API routes. 0 handler permission checks. 40,000+ tests.
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Centralised policy enforcement at the gateway ensures zero authorization bypass bugs. Documented in 164 Architecture Decision Records (ADRs).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <button
                onClick={() => onExploreDetails('detail-engineering')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-slate-900 bg-white hover:bg-slate-100 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Read Technical Audit</span>
                <ChevronRight className="w-4 h-4 text-slate-900" />
              </button>
              
              <button
                onClick={onBriefingClick}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>Schedule CXO Briefing</span>
              </button>
            </div>
          </div>
        </div>

        {/* Primary Action Row */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6 pt-6 border-t border-slate-200">
          <div>
            <span className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
              READY FOR AUDIT & EVALUATION
            </span>
            <p className="text-sm sm:text-base text-slate-700 font-semibold">
              Explore the complete 10-stage lifecycle, 6 defensibility moats, and regulated industry blueprints.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => onExploreDetails('detail-control-plane')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Full Architecture & Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onBriefingClick}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Book 90-Min Briefing</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
