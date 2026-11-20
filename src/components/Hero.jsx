import React from 'react';
import HeroGlobeCanvas from './HeroGlobeCanvas';
import { ShieldCheck, Lock, Activity, ChevronRight, Award, FileText, CheckCircle2, Server, Eye } from 'lucide-react';

export default function Hero({ onBriefingClick }) {
  return (
    <section className="relative pt-12 pb-24 overflow-hidden bg-radial-glow">
      {/* Background Grid Pattern & Ambient Gradients */}
      <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-40" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[300px] bg-cyan-500/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Executive Headline & Positioning */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono mb-6 shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-semibold tracking-wide uppercase">
              NEGENTROPHI: ORDER FROM AI CHAOS
            </span>
            <span className="text-emerald-500/60">•</span>
            <span className="text-slate-300">FOR FORTUNE 500 CXOs</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
            Enterprise AI Is In Chaos.{' '}
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-300 to-blue-400">
              NXPI Restores Sovereign Order.
            </span>
          </h1>

          {/* Subtitle addressing CXO anxieties */}
          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed font-normal max-w-3xl mx-auto">
            Negentrophi empowers the C-Suite with <span className="text-white font-medium">NXPI</span> — the enterprise-grade sovereign control plane that unifies fragmented AI models into an <span className="text-emerald-400 font-medium">air-gapped, cryptographically audited, and residency-guaranteed</span> fortress.
          </p>

          {/* Trust Actions */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onBriefingClick}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 via-emerald-300 to-cyan-300 hover:from-emerald-300 hover:to-cyan-200 transition-all shadow-xl shadow-emerald-950/50 flex items-center justify-center gap-2.5 group active:scale-95"
            >
              <Lock className="w-4 h-4 text-slate-950" />
              <span>Schedule Confidential CXO Briefing</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#simulator"
              className="w-full sm:w-auto px-7 py-4 rounded-xl font-semibold text-sm text-slate-200 hover:text-white bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 transition-all flex items-center justify-center gap-2 backdrop-blur-sm"
            >
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>Launch Sovereign AI Simulator</span>
            </a>
          </div>

          {/* Quick Assurance Badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              100% Air-Gap Verified
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Cryptographic Token Audit
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              EU AI Act & FedRAMP Ready
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Zero Training on Enterprise IP
            </span>
          </div>
        </div>

        {/* Centerpiece Hero Canvas Animation (The Earth & Billions of Enterprise AI Nodes) */}
        <div className="w-full max-w-5xl mx-auto mt-6">
          <HeroGlobeCanvas onBriefingClick={onBriefingClick} />
        </div>

        {/* CXO Trust & Critical Enterprise Metrics Bar */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="p-4 rounded-xl bg-surface/60 border border-slate-800/90 backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight text-emerald-400">
              0.00 <span className="text-xs text-slate-400 font-normal">BYTES</span>
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Data Egress Leakage</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Absolute air-gap perimeter containment</p>
          </div>

          <div className="p-4 rounded-xl bg-surface/60 border border-slate-800/90 backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight text-cyan-400">
              100% <span className="text-xs text-slate-400 font-normal">IMMUTABLE</span>
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Audit Traceability</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Every prompt, weight, and inference hashed</p>
          </div>

          <div className="p-4 rounded-xl bg-surface/60 border border-slate-800/90 backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight text-emerald-400">
              &lt; 0.5<span className="text-xs text-slate-400 font-normal">ms</span>
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Policy Firewall Latency</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Real-time cryptographic guardrails</p>
          </div>

          <div className="p-4 rounded-xl bg-surface/60 border border-slate-800/90 backdrop-blur-sm">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight text-blue-400">
              Global <span className="text-xs text-slate-400 font-normal">BOUNDARIES</span>
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1">Sovereign Data Residency</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Enforced across US, EU, Swiss, and APAC</p>
          </div>
        </div>
      </div>
    </section>
  );
}
