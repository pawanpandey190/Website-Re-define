import React from 'react';
import HeroSystemVisualizer from './HeroSystemVisualizer';
import { ShieldCheck, Lock, Activity, ChevronRight, CheckCircle2, Zap, Scale, ArrowRight, ShieldAlert } from 'lucide-react';

export default function Hero({ onBriefingClick }) {
  return (
    <section className="relative pt-10 pb-20 overflow-hidden bg-executive-glow bg-dot-matrix">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header: Business Framing */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-mono mb-5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="font-bold tracking-wide uppercase">
              NEGENTROPHI: ORDER IN AI CHAOS
            </span>
            <span className="text-emerald-400">•</span>
            <span className="text-slate-600 font-semibold">THE SOVEREIGN AI CONTROL PLANE</span>
          </div>

          {/* Main Title - Business Outcome Focused */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-5">
            Win The Enterprise AI Race.{' '}
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900">
              Without Risking Your Crown Jewels.
            </span>
          </h1>

          {/* Business Core Dilemma & Solution */}
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl mx-auto">
            To stay competitive, your enterprise must deploy AI at scale. But your data is your most valuable asset. <strong className="text-slate-900">NXPI by Negentrophi</strong> provides the governance control plane that gives CXOs both: <span className="text-emerald-800 font-semibold underline decoration-emerald-500/40 underline-offset-4">maximum innovation speed and ironclad data sovereignty</span>.
          </p>

          {/* 3 Core Business Values Cards in Hero */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 max-w-4xl mx-auto text-left">
            {/* Value 1: Competitive Velocity */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-emerald-500 transition-all">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-3">
                <Zap className="w-4 h-4" />
              </div>
              <div className="text-xs font-mono font-bold text-emerald-700 uppercase">BUSINESS VALUE 01</div>
              <h3 className="text-sm font-bold text-slate-900 mt-0.5 mb-1">Competitive Velocity</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Deploy generative AI across business units 4x faster by removing IT security and legal bottlenecks.
              </p>
            </div>

            {/* Value 2: Zero Data Compromise */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-emerald-500 transition-all">
              <div className="w-8 h-8 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center mb-3">
                <Lock className="w-4 h-4" />
              </div>
              <div className="text-xs font-mono font-bold text-slate-500 uppercase">BUSINESS VALUE 02</div>
              <h3 className="text-sm font-bold text-slate-900 mt-0.5 mb-1">Zero Data Compromise</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                100% on-premise air-gap isolation. Your proprietary IP and customer data never train public models.
              </p>
            </div>

            {/* Value 3: Boardroom Defensibility */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-emerald-500 transition-all">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mb-3">
                <Scale className="w-4 h-4" />
              </div>
              <div className="text-xs font-mono font-bold text-emerald-700 uppercase">BUSINESS VALUE 03</div>
              <h3 className="text-sm font-bold text-slate-900 mt-0.5 mb-1">Boardroom Defensibility</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Cryptographic audit trail ensures 100% statutory compliance with EU AI Act, SEC, and SOC 2.
              </p>
            </div>
          </div>

          {/* Executive Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onBriefingClick}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-md flex items-center justify-center gap-2 group active:scale-95"
            >
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>Schedule 20-Min CXO Briefing</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#use-cases"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm text-slate-800 hover:text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center justify-center gap-2 shadow-xs"
            >
              <Activity className="w-4 h-4 text-emerald-700" />
              <span>Explore Enterprise Business Cases</span>
            </a>
          </div>
        </div>

        {/* Centerpiece Hero Interactive Business Simulator */}
        <div className="w-full max-w-5xl mx-auto">
          <HeroSystemVisualizer onBriefingClick={onBriefingClick} />
        </div>

        {/* Executive KPI Bar */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono tracking-tight">
              4.2x <span className="text-xs text-slate-500 font-normal">FASTER</span>
            </div>
            <div className="text-xs font-bold text-slate-900 mt-0.5">Deployment Velocity</div>
            <p className="text-[11px] text-slate-500">From 11 months down to 6 weeks</p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
              0.00 <span className="text-xs text-slate-500 font-normal">BYTES</span>
            </div>
            <div className="text-xs font-bold text-slate-900 mt-0.5">Data Egress Exposure</div>
            <p className="text-[11px] text-slate-500">Zero IP exfiltration guarantee</p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-700 font-mono tracking-tight">
              100% <span className="text-xs text-slate-500 font-normal">AUDITABLE</span>
            </div>
            <div className="text-xs font-bold text-slate-900 mt-0.5">Regulatory Readiness</div>
            <p className="text-[11px] text-slate-500">EU AI Act & SEC compliant receipts</p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
              35% <span className="text-xs text-slate-500 font-normal">SAVINGS</span>
            </div>
            <div className="text-xs font-bold text-slate-900 mt-0.5">Shadow IT Cost Reduction</div>
            <p className="text-[11px] text-slate-500">Consolidated sovereign gateway</p>
          </div>
        </div>

      </div>
    </section>
  );
}
