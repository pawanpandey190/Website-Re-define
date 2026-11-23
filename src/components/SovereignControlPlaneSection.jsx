import React from 'react';
import { 
  Shield, Database, RefreshCw, Lock, ArrowRight, 
  ExternalLink, Layers, ShieldCheck, Zap, Scale,
  CheckCircle2, Terminal, ChevronRight, Cpu
} from 'lucide-react';

/*
 * SovereignControlPlaneSection — Palantir-Style Monumental Homepage Section
 * 
 * Sits directly below the full-height Hero on the homepage.
 * Big, bold, authoritative editorial typography inspired by Palantir's homepage.
 * 
 * If the user wants to go into detail, clicking any pillar or the primary CTA
 * opens the dedicated detail page.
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
      title: '10-Stage Deterministic Governed Run',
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
    <section className="w-full bg-white text-slate-900 border-t border-slate-200 py-24 sm:py-36 relative overflow-hidden">
      
      {/* Background Subtle Blueprint Grid Accent */}
      <div className="absolute inset-0 bg-grid-blueprint opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 relative z-10">
        
        {/* Monospace Palantir Header Index */}
        <div className="flex items-center gap-3 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-8">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse" />
          <span>01 // THE SOVEREIGN AI CONTROL PLANE</span>
        </div>

        {/* Monumental Headline */}
        <div className="max-w-5xl mb-16 sm:mb-20">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-slate-900 tracking-[-0.035em] leading-[1.02]">
            An independent control plane. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900">
              Not another agent builder.
            </span>
          </h2>

          <p className="mt-8 text-xl sm:text-2xl lg:text-3xl text-slate-700 font-normal leading-relaxed max-w-4xl">
            Hyperscalers govern agents inside their own cloud. Model vendors govern their own models. 
            <strong className="text-slate-900 font-bold block mt-3">
              NXπ sits above all of them: self-hosted, provider-neutral, and open by protocol.
            </strong>
          </p>
        </div>

        {/* 3 Monumental Palantir-Style Feature Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 mb-16 sm:mb-20">
          {pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="group p-8 sm:p-10 rounded-3xl bg-slate-50/80 border-2 border-slate-200 hover:border-emerald-500 hover:bg-white transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl"
            >
              <div className="space-y-6">
                
                {/* Index & Stat Badge */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-emerald-700 transition-colors">
                    {pillar.index}
                  </span>
                  <div className="text-right">
                    <span className="block text-xl font-mono font-black text-slate-900 group-hover:text-emerald-700 transition-colors">
                      {pillar.stat}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                      {pillar.statLabel}
                    </span>
                  </div>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm font-semibold text-emerald-800">
                    {pillar.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-base text-slate-600 leading-relaxed font-normal">
                  {pillar.description}
                </p>
              </div>

              {/* Action Button: Opens Detail Page */}
              <div className="pt-8 mt-6 border-t border-slate-200">
                <button
                  onClick={() => onExploreDetails(pillar.targetSection)}
                  className="w-full inline-flex items-center justify-between py-3 px-4 rounded-xl text-sm font-bold text-slate-900 group-hover:text-emerald-700 group-hover:bg-emerald-50/70 border border-transparent group-hover:border-emerald-200 transition-all"
                >
                  <span>{pillar.actionText}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Live Engineering Proof Banner */}
        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 mb-16 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold uppercase">
                <Terminal className="w-3.5 h-3.5" />
                <span>VERIFIABLE ENGINEERING AUDIT</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                562 API routes. 0 handler permission checks. 40,000+ tests.
              </h3>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Centralised policy enforcement at the gateway ensures zero authorization bypass bugs. Documented in 164 Architecture Decision Records (ADRs).
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0">
              <button
                onClick={() => onExploreDetails('detail-engineering')}
                className="w-full sm:w-auto px-7 py-4 rounded-xl font-bold text-sm text-slate-900 bg-white hover:bg-slate-100 transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>Read Technical Audit</span>
                <ChevronRight className="w-4 h-4 text-slate-900" />
              </button>
              
              <button
                onClick={onBriefingClick}
                className="w-full sm:w-auto px-7 py-4 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-md flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                <span>Schedule CXO Briefing</span>
              </button>
            </div>
          </div>
        </div>

        {/* Palantir-Style Monumental Primary CTAs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6 pt-8 border-t border-slate-200">
          <div>
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
              READY FOR AUDIT & EVALUATION
            </span>
            <p className="text-base text-slate-700 font-semibold">
              Explore the complete 10-stage lifecycle, 6 defensibility moats, and regulated industry blueprints.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => onExploreDetails('detail-control-plane')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Explore Full Architecture & Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onBriefingClick}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all flex items-center justify-center gap-2"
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
