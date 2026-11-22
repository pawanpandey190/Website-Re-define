import React from 'react';
import HeroBackgroundCanvas from './HeroBackgroundCanvas';
import { Lock, ChevronRight, Activity, ShieldCheck, Zap, Scale } from 'lucide-react';

export default function Hero({ onBriefingClick }) {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center py-20 overflow-hidden bg-[#f8fafc] text-slate-900 border-b border-slate-200">
      {/* 
        Sovereign Governance Background Animation (Bright Theme):
        - Blueprint Grid & Concentric Geofence Boundary Rings (EU, US, Swiss Residency)
        - 0-2s: Complexity (Disconnected floating lines)
        - 2-4s: Connections (Network connects, fine orange light travels)
        - 4-7s: Transformation (Aligns into sovereign architectural grid)
        - 7-10s: Sovereign Order (Interconnected citadel with warm orange core glow)
      */}
      <HeroBackgroundCanvas />

      {/* Foreground Minimal, High-Impact Executive Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Brand Governance Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200 text-emerald-800 text-xs font-mono mb-6 backdrop-blur-md shadow-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          <span className="font-bold tracking-wider uppercase text-slate-800">
            NEGENTROPHI
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-emerald-700 font-semibold">SOVEREIGN AI CONTROL PLANE</span>
        </div>

        {/* Clean, Powerful Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-6 max-w-4xl mx-auto">
          Win The Enterprise AI Race.{' '}
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 via-teal-700 to-slate-900">
            Without Risking Your Data.
          </span>
        </h1>

        {/* Concise Business Subheading */}
        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal mb-8">
          NXPI by Negentrophi delivers sovereign governance, air-gap isolation, and cryptographic auditability for the Global 2000.
        </p>

        {/* Executive Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            onClick={onBriefingClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md shadow-emerald-900/10 flex items-center justify-center gap-2 group active:scale-95"
          >
            <Lock className="w-4 h-4 text-emerald-100" />
            <span>Schedule CXO Briefing</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#ai-race"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm text-slate-800 hover:text-slate-950 bg-white/90 hover:bg-white border border-slate-300 transition-all flex items-center justify-center gap-2 shadow-xs backdrop-blur-md"
          >
            <Activity className="w-4 h-4 text-emerald-700" />
            <span>Explore Architecture</span>
          </a>
        </div>

        {/* Minimal 3-Point Value Strip */}
        <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-600 font-mono font-medium">
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-emerald-700" />
            <strong className="text-slate-900">4.2x</strong> Faster Velocity
          </span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
            <strong className="text-slate-900">0.00 Bytes</strong> Data Egress
          </span>
          <span className="text-slate-300">•</span>
          <span className="flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5 text-teal-700" />
            <strong className="text-slate-900">100%</strong> Audit Readiness
          </span>
        </div>

      </div>
    </section>
  );
}
