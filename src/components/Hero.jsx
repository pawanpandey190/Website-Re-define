import React from 'react';
import HeroSystemVisualizer from './HeroSystemVisualizer';
import { ShieldCheck, Lock, Activity, ChevronRight, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

export default function Hero({ onBriefingClick }) {
  return (
    <section className="relative pt-10 pb-20 overflow-hidden bg-executive-glow bg-dot-matrix">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Executive Headline & Positioning */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-mono mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="font-bold tracking-wide uppercase">
              NEGENTROPHI: ORDER IN ENTERPRISE AI CHAOS
            </span>
            <span className="text-emerald-400">•</span>
            <span className="text-slate-600 font-semibold">SOVEREIGN CONTROL PLANE</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.14] mb-6">
            Enterprise AI Is In Chaos.{' '}
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900">
              NXPI Restores Sovereign Order.
            </span>
          </h1>

          {/* Subtitle addressing CXO fiduciary duty */}
          <p className="text-lg sm:text-xl text-slate-700 leading-relaxed font-normal max-w-3xl mx-auto">
            Negentrophi empowers C-Suite leadership with <span className="text-slate-950 font-bold">NXPI</span> — the sovereign enterprise control plane that unifies fragmented LLM deployments into an <span className="text-emerald-800 font-semibold underline decoration-emerald-500/40 underline-offset-4">air-gapped, cryptographically audited, and residency-guaranteed</span> fortress.
          </p>

          {/* Trust Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onBriefingClick}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 flex items-center justify-center gap-2.5 group active:scale-95"
            >
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>Schedule Confidential CXO Briefing</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#simulator"
              className="w-full sm:w-auto px-7 py-4 rounded-xl font-semibold text-sm text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <Activity className="w-4 h-4 text-emerald-700" />
              <span>Launch Sovereign AI Simulator</span>
            </a>
          </div>

          {/* Quick Assurance Badges */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-600 font-mono">
            <span className="flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              100% Air-Gap Isolation
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              SHA-256 Merkle Provenance
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              EU AI Act & FedRAMP Ready
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              Zero Training on Customer IP
            </span>
          </div>
        </div>

        {/* Centerpiece Hero Systems Visualizer */}
        <div className="w-full max-w-5xl mx-auto">
          <HeroSystemVisualizer onBriefingClick={onBriefingClick} />
        </div>

        {/* Institutional Metrics Bar */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono tracking-tight">
              0.00 <span className="text-xs text-slate-500 font-normal">BYTES</span>
            </div>
            <div className="text-xs font-bold text-slate-900 mt-1">Data Egress Leakage</div>
            <p className="text-[11px] text-slate-500 mt-0.5">Absolute air-gap perimeter containment</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
              100% <span className="text-xs text-slate-500 font-normal">IMMUTABLE</span>
            </div>
            <div className="text-xs font-bold text-slate-900 mt-1">Audit Traceability</div>
            <p className="text-[11px] text-slate-500 mt-0.5">Every prompt, weight, and token hashed</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono tracking-tight">
              &lt; 0.5<span className="text-xs text-slate-500 font-normal">ms</span>
            </div>
            <div className="text-xs font-bold text-slate-900 mt-1">Policy Firewall Latency</div>
            <p className="text-[11px] text-slate-500 mt-0.5">Real-time cryptographic guardrails</p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
              Global <span className="text-xs text-slate-500 font-normal">FENCES</span>
            </div>
            <div className="text-xs font-bold text-slate-900 mt-1">Sovereign Data Residency</div>
            <p className="text-[11px] text-slate-500 mt-0.5">Enforced across US, EU, Swiss, and APAC</p>
          </div>
        </div>
      </div>
    </section>
  );
}
