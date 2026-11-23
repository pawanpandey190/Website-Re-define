import React, { useState, useEffect } from 'react';
import HeroBackgroundCanvas from './HeroBackgroundCanvas';
import { Lock, ChevronRight, Activity, ShieldCheck, Zap, Scale, Sparkles } from 'lucide-react';

export default function Hero({ onBriefingClick }) {
  // Verbs that come one by one while "every AI system in your enterprise" remains constant
  const verbs = [
    {
      word: 'Govern',
      gradient: 'from-emerald-700 via-emerald-600 to-teal-700',
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-300',
      tag: '01. GOVERN',
      description: 'Hardware-enforced inline policy firewall'
    },
    {
      word: 'Orchestrate',
      gradient: 'from-blue-700 via-blue-600 to-indigo-700',
      badgeBg: 'bg-blue-50 text-blue-800 border-blue-300',
      tag: '02. ORCHESTRATE',
      description: 'Air-gapped model independence & compute'
    },
    {
      word: 'Audit',
      gradient: 'from-teal-700 via-emerald-700 to-slate-900',
      badgeBg: 'bg-teal-50 text-teal-800 border-teal-300',
      tag: '03. AUDIT',
      description: 'Deterministic SHA-256 Merkle ledger'
    }
  ];

  const [currentVerbIndex, setCurrentVerbIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Automatic one-by-one rotation of Govern -> Orchestrate -> Audit
  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentVerbIndex((prev) => (prev + 1) % verbs.length);
        setIsAnimating(false);
      }, 350); // 350ms smooth transition
    }, 2800); // 2.8s per word

    return () => clearInterval(timer);
  }, [verbs.length]);

  const activeVerb = verbs[currentVerbIndex];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center py-20 sm:py-28 overflow-hidden bg-[#f8fafc] text-slate-900 border-b border-slate-200">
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
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200 text-emerald-800 text-xs font-mono mb-8 backdrop-blur-md shadow-xs">
          <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
          <span className="font-bold tracking-wider uppercase text-slate-800">
            NEGENTROPHI
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-emerald-700 font-semibold">SOVEREIGN AI CONTROL PLANE</span>
        </div>

        {/* 3-Action Interactive Status Pills (Govern • Orchestrate • Audit) */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-6 font-mono text-xs">
          {verbs.map((item, idx) => {
            const isActive = currentVerbIndex === idx;
            return (
              <button
                key={item.word}
                onClick={() => {
                  setIsAnimating(true);
                  setTimeout(() => {
                    setCurrentVerbIndex(idx);
                    setIsAnimating(false);
                  }, 200);
                }}
                className={`px-3 sm:px-4 py-1.5 rounded-xl border text-[11px] sm:text-xs font-bold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? `${item.badgeBg} shadow-sm ring-2 ring-emerald-500/20 scale-105`
                    : 'bg-white/80 border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-white'
                }`}
              >
                <span>{item.tag}</span>
              </button>
            );
          })}
        </div>

        {/* Main Dynamic Headline */}
        {/* "Every AI system in your enterprise" is CONSTANT. "Govern", "Orchestrate", and "Audit" come one by one. */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-6 max-w-4xl mx-auto select-none">
          {/* Dynamic rotating verb (comes one by one) */}
          <span className="inline-block relative overflow-hidden align-baseline">
            <span
              className={`inline-block transition-all duration-300 ease-out transform ${
                isAnimating
                  ? '-translate-y-6 opacity-0 scale-95'
                  : 'translate-y-0 opacity-100 scale-100'
              } text-transparent bg-clip-text bg-gradient-to-r ${activeVerb.gradient}`}
            >
              {activeVerb.word}
            </span>
          </span>{' '}
          {/* Constant part: remains static and unmoving */}
          <span className="text-slate-900">
            every AI system in your enterprise.
          </span>
        </h1>

        {/* Concise Business Subheading */}
        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto font-normal mb-10">
          NXPI by Negentrophi delivers sovereign governance guardrails, air-gap orchestration, and cryptographic auditability for Global 2000 leaders.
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
            href="#section-1"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-semibold text-sm text-slate-800 hover:text-slate-950 bg-white/90 hover:bg-white border border-slate-300 transition-all flex items-center justify-center gap-2 shadow-xs backdrop-blur-md"
          >
            <Activity className="w-4 h-4 text-emerald-700" />
            <span>Explore 4 Platform Pillars</span>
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