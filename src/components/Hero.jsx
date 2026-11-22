import React from 'react';
import HeroBackgroundCanvas from './HeroBackgroundCanvas';
import { Lock, ChevronRight, Activity, ArrowRight, ShieldCheck, Zap, Scale } from 'lucide-react';

export default function Hero({ onBriefingClick }) {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center py-20 overflow-hidden bg-[#050811] text-white">
      {/* 
        Full-Screen 10-Second Cinematic Storyboard Animation:
        0-2s: Complexity (Thin disconnected floating lines)
        2-4s: Connections (Network connects, fine orange light travels)
        4-7s: Transformation (Aligns into architectural grid)
        7-10s: Order (Interconnected geometric structure with subtle orange core glow)
      */}
      <HeroBackgroundCanvas />

      {/* Foreground Minimal, High-Impact Executive Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Brand Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-emerald-400 text-xs font-mono mb-6 backdrop-blur-md shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-bold tracking-wider uppercase text-slate-200">
            NEGENTROPHI
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-orange-400 font-semibold">ORDER IN AI CHAOS</span>
        </div>

        {/* Clean, Powerful Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.12] mb-6 max-w-4xl mx-auto">
          Win The Enterprise AI Race.{' '}
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-orange-400">
            Without Risking Your Data.
          </span>
        </h1>

        {/* Single Concise Business Subheading */}
        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto font-normal mb-8">
          NXPI by Negentrophi delivers sovereign governance, air-gap isolation, and cryptographic auditability for the Global 2000.
        </p>

        {/* Concise Executive Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <button
            onClick={onBriefingClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 transition-all shadow-xl shadow-emerald-950/40 flex items-center justify-center gap-2 group active:scale-95"
          >
            <Lock className="w-4 h-4 text-slate-950" />
            <span>Schedule CXO Briefing</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <a
            href="#ai-race"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm text-slate-200 hover:text-white bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/80 transition-all flex items-center justify-center gap-2 backdrop-blur-md"
          >
            <Activity className="w-4 h-4 text-emerald-400" />
            <span>Explore Architecture</span>
          </a>
        </div>

        {/* Minimal 3-Point Value Strip */}
        <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <strong className="text-slate-200">4.2x</strong> Faster Velocity
          </span>
          <span className="text-slate-700">•</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />
            <strong className="text-slate-200">0.00 Bytes</strong> Data Egress
          </span>
          <span className="text-slate-700">•</span>
          <span className="flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5 text-teal-400" />
            <strong className="text-slate-200">100%</strong> Audit Readiness
          </span>
        </div>

      </div>
    </section>
  );
}
