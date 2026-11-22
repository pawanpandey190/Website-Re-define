import React from 'react';
import HeroBackgroundCanvas from './HeroBackgroundCanvas';
import { ShieldCheck, Lock, ChevronRight, Activity, Zap, Scale, CheckCircle2, ArrowRight } from 'lucide-react';

export default function Hero({ onBriefingClick }) {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-12 pb-24 overflow-hidden bg-[#050811] text-white">
      {/* 
        Background 10-Second Cinematic Storyboard Animation:
        0-2s: Complexity (Thin disconnected floating lines)
        2-4s: Connections (Network connects, fine orange light travels)
        4-7s: Transformation (Aligns into architectural grid)
        7-10s: Order (Interconnected structure with subtle orange core glow)
      */}
      <HeroBackgroundCanvas />

      {/* Foreground Executive Business Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Brand Tag Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-emerald-400 text-xs font-mono mb-6 shadow-xl backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-bold tracking-wider uppercase text-slate-200">
            NEGENTROPHI: ORDER IN AI CHAOS
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-emerald-400 font-semibold">SOVEREIGN ENTERPRISE CONTROL PLANE</span>
        </div>

        {/* Main Headline - Business Value Focused */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.10] mb-6 max-w-5xl mx-auto">
          Win The Enterprise AI Race.{' '}
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-orange-400">
            Without Risking Your Crown Jewels.
          </span>
        </h1>

        {/* Business Dilemma Subtitle */}
        <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-normal mb-10">
          To stay competitive, your enterprise must deploy AI at scale. But your data is your most valuable asset. <strong className="text-white">NXPI by Negentrophi</strong> provides the sovereign governance control plane that gives CXOs both: <span className="text-emerald-400 font-medium">maximum innovation speed and ironclad data sovereignty</span>.
        </p>

        {/* 3 Core Business Values Cards in Hero */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto text-left mb-10">
          {/* Value 1: Competitive Velocity */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/90 hover:border-emerald-500/50 transition-all duration-300 shadow-2xl backdrop-blur-md group">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <div className="text-[11px] font-mono font-bold text-emerald-400 uppercase tracking-wider">BUSINESS VALUE 01</div>
            <h3 className="text-lg font-bold text-white mt-1 mb-2">Competitive Velocity</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Deploy generative AI across business units 4x faster by removing IT security, legal, and compliance review bottlenecks.
            </p>
          </div>

          {/* Value 2: Zero Data Compromise */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/90 hover:border-orange-500/50 transition-all duration-300 shadow-2xl backdrop-blur-md group">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 border border-orange-500/30 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Lock className="w-5 h-5" />
            </div>
            <div className="text-[11px] font-mono font-bold text-orange-400 uppercase tracking-wider">BUSINESS VALUE 02</div>
            <h3 className="text-lg font-bold text-white mt-1 mb-2">Zero Data Compromise</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              100% on-premise air-gap isolation. Your proprietary IP, trade secrets, and customer data never train external public models.
            </p>
          </div>

          {/* Value 3: Boardroom Defensibility */}
          <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800/90 hover:border-teal-500/50 transition-all duration-300 shadow-2xl backdrop-blur-md group">
            <div className="w-10 h-10 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/30 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Scale className="w-5 h-5" />
            </div>
            <div className="text-[11px] font-mono font-bold text-teal-400 uppercase tracking-wider">BUSINESS VALUE 03</div>
            <h3 className="text-lg font-bold text-white mt-1 mb-2">Boardroom Defensibility</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Cryptographic SHA-256 audit trail guarantees 100% statutory compliance with EU AI Act, SEC, and SOC 2 Type II examinations.
            </p>
          </div>
        </div>

        {/* Executive Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <button
            onClick={onBriefingClick}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 transition-all shadow-xl shadow-emerald-950/40 flex items-center justify-center gap-2.5 group active:scale-95"
          >
            <Lock className="w-4 h-4 text-slate-950" />
            <span>Schedule 20-Min CXO Briefing</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#use-cases"
            className="w-full sm:w-auto px-7 py-4 rounded-xl font-semibold text-sm text-slate-200 hover:text-white bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 transition-all flex items-center justify-center gap-2 backdrop-blur-md"
          >
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>Explore Enterprise Business Cases</span>
          </a>
        </div>

        {/* Subtle Live Storyboard Status Pill */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-950/80 border border-slate-800/90 text-[11px] font-mono text-slate-400 backdrop-blur-md mb-10 shadow-lg">
          <div className="flex items-center gap-1.5 text-orange-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            <span>BACKGROUND STORYBOARD:</span>
          </div>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="text-slate-300 hidden sm:inline">
            Complexity (0-2s) → Connections (2-4s) → Architectural Grid (4-7s) → Sovereign Order (7-10s)
          </span>
          <span className="text-orange-400 font-bold">10.0s CYCLE</span>
        </div>

        {/* Executive KPI Metrics Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono tracking-tight">
              4.2x <span className="text-xs text-slate-500 font-normal">FASTER</span>
            </div>
            <div className="text-xs font-bold text-slate-200 mt-0.5">Deployment Velocity</div>
            <p className="text-[11px] text-slate-400">From 11 months down to 6 weeks</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight">
              0.00 <span className="text-xs text-slate-500 font-normal">BYTES</span>
            </div>
            <div className="text-xs font-bold text-slate-200 mt-0.5">Data Egress Exposure</div>
            <p className="text-[11px] text-slate-400">Zero IP exfiltration guarantee</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400 font-mono tracking-tight">
              100% <span className="text-xs text-slate-500 font-normal">AUDITABLE</span>
            </div>
            <div className="text-xs font-bold text-slate-200 mt-0.5">Regulatory Readiness</div>
            <p className="text-[11px] text-slate-400">EU AI Act & SEC compliant receipts</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-extrabold text-orange-400 font-mono tracking-tight">
              35% <span className="text-xs text-slate-500 font-normal">SAVINGS</span>
            </div>
            <div className="text-xs font-bold text-slate-200 mt-0.5">Shadow IT Cost Reduction</div>
            <p className="text-[11px] text-slate-400">Consolidated sovereign gateway</p>
          </div>
        </div>

      </div>
    </section>
  );
}
