import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Lock, 
  ShieldCheck, 
  AlertTriangle, 
  Layers, 
  Terminal, 
  CheckCircle2, 
  Check, 
  Copy,
  ChevronRight,
  Shield,
  FileCheck
} from 'lucide-react';
import { PLATFORM_SOLUTIONS } from '../data/platformSolutions';

/*
 * SolutionExplainabilityPage — Dedicated Enterprise Explainability Page
 * 
 * Opened when a user clicks "Explain Solution & Architecture" on any of the 3 homepage tiles.
 * Provides deep architectural and governance explainability:
 * - 01. Governed Coding Gateway for Claude Code and Cursor
 * - 02. Enterprise Runtime Guardrails
 * - 03. Govern and Audit of Agents, Workflows & Connected Applications
 * 
 * Strict monochrome executive aesthetic (black, slate, and grey).
 */
export default function SolutionExplainabilityPage({ 
  initialSolutionId = 'coding-gateway', 
  onBackHome, 
  onBriefingClick,
  onExploreArchitecture 
}) {
  const [selectedId, setSelectedId] = useState(initialSolutionId);
  const [copied, setCopied] = useState(false);

  // Sync state if prop changes
  useEffect(() => {
    if (initialSolutionId) {
      setSelectedId(initialSolutionId);
    }
  }, [initialSolutionId]);

  // Scroll to top when solution changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [selectedId]);

  const activeSolution = PLATFORM_SOLUTIONS.find(s => s.id === selectedId) || PLATFORM_SOLUTIONS[0];

  const handleCopy = () => {
    if (activeSolution.terminalSnippet) {
      navigator.clipboard.writeText(activeSolution.terminalSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const currentIndex = PLATFORM_SOLUTIONS.findIndex(s => s.id === selectedId);
  const nextSolution = PLATFORM_SOLUTIONS[(currentIndex + 1) % PLATFORM_SOLUTIONS.length];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      
      {/* ═══════════════════════════════════════════════════════════
          TOP STICKY SUB-HEADER WITH SOLUTION SWITCHER
          ═══════════════════════════════════════════════════════════ */}
      <header className="sticky top-20 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md py-3.5 shadow-xs">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 flex flex-wrap items-center justify-between gap-4">
          
          {/* Back to Home Button */}
          <button
            onClick={onBackHome}
            className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl border border-slate-300 hover:border-slate-400 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>← Back to Platform Solutions</span>
          </button>

          {/* Quick Solution Switcher Tabs */}
          <nav className="flex items-center gap-2 overflow-x-auto py-1">
            {PLATFORM_SOLUTIONS.map((sol) => (
              <button
                key={sol.id}
                onClick={() => {
                  setSelectedId(sol.id);
                  window.location.hash = `solution-${sol.id}`;
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap ${
                  sol.id === selectedId
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {sol.navLabel}
              </button>
            ))}
          </nav>

          {/* CXO Briefing CTA */}
          <button
            onClick={onBriefingClick}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold text-white bg-slate-900 hover:bg-black transition shadow-xs cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Schedule Briefing</span>
          </button>

        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════
          MAIN HERO BLOCK: TITLE, BADGES, AND META
          ═══════════════════════════════════════════════════════════ */}
      <section className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 pt-12 sm:pt-16 pb-12 border-b border-slate-200 bg-slate-50/50">
        <div className="max-w-5xl space-y-5">
          
          {/* Solution Index and Category */}
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-slate-900 text-white font-mono text-xs font-bold">
              {activeSolution.index}
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
              {activeSolution.badge} • Deep Architectural Explainability
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.12]">
            {activeSolution.title}
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-3xl">
            {activeSolution.subtitle}
          </p>

          {/* Key Metric Pill Bar */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 flex items-center gap-2 shadow-2xs">
              <span className="text-slate-400 font-normal">Standard:</span>
              <span>{activeSolution.stat}</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 flex items-center gap-2 shadow-2xs">
              <span className="text-slate-400 font-normal">Focus:</span>
              <span>{activeSolution.statLabel}</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 flex items-center gap-2 shadow-2xs">
              <span className="text-slate-400 font-normal">Deployment:</span>
              <span>Self-Hosted Sovereign Enclave</span>
            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          EXPLAINABILITY CONTENT: 5 CORE STRUCTURAL SECTIONS
          ═══════════════════════════════════════════════════════════ */}
      <main className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 py-12 sm:py-16">
        <div className="max-w-5xl space-y-14">
          
          {/* 1. THE PROBLEM (High-Visibility Executive Alert Box) */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              <AlertTriangle className="w-4 h-4 text-slate-900" />
              <span>1. The Problem: Enterprise Risk & Blindspot</span>
            </div>
            
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-100 border-2 border-slate-300 space-y-3">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                Uncontrolled Model Egress & Decentralized API Key Sprawl
              </h3>
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal">
                {activeSolution.problem}
              </p>
            </div>
          </section>

          {/* 2. THE PLATFORM SOLUTION */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              <Layers className="w-4 h-4 text-slate-900" />
              <span>2. The Platform Solution: How NXπ Enforces Order</span>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                An Independent Control Plane Between Tools & Providers
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                {activeSolution.solution}
              </p>
            </div>
          </section>

          {/* 3. GOVERNANCE THAT MAKES IT SAFE */}
          <section className="space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              <ShieldCheck className="w-4 h-4 text-slate-900" />
              <span>3. Governance That Makes It Safe</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeSolution.governance.map((item, idx) => (
                <div 
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-400 transition-all space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                    <h4 className="text-sm sm:text-base font-bold text-slate-900">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal pl-6.5">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. SYSTEMS IT REACHES */}
          <section className="space-y-4">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
              4. Systems & Protocols It Reaches
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Seamless proxy and gateway protocol compatibility without requiring code refactoring or proprietary vendor lock-in:
              </p>
              <div className="flex flex-wrap gap-2.5">
                {activeSolution.systems.map((sys, idx) => (
                  <span 
                    key={idx}
                    className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-mono text-xs font-bold shadow-2xs"
                  >
                    {sys}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 5. CONFIGURATION & TERMINAL BLUEPRINT */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                <Terminal className="w-4 h-4 text-slate-900" />
                <span>5. Configuration & Terminal Endpoint Setup</span>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-mono font-semibold text-slate-700 transition cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-slate-900" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Blueprint'}</span>
              </button>
            </div>

            <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl">
              <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                  <span className="ml-2 text-slate-300 font-semibold">{activeSolution.codeSnippetTitle}</span>
                </div>
                <span>bash / yaml</span>
              </div>
              <pre className="p-6 font-mono text-xs sm:text-[13px] text-slate-200 overflow-x-auto leading-relaxed">
                <code>{activeSolution.terminalSnippet}</code>
              </pre>
            </div>
          </section>

          {/* 6. REGULATORY COMPLIANCE MAPPING */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
              <FileCheck className="w-4 h-4 text-slate-900" />
              <span>6. Regulatory Compliance & CISO Mapping</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeSolution.complianceFrameworks.map((framework, idx) => (
                <div 
                  key={idx}
                  className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3 text-xs sm:text-sm font-mono text-slate-800"
                >
                  <Shield className="w-4 h-4 text-slate-900 shrink-0" />
                  <span className="font-semibold">{framework}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ═══════════════════════════════════════════════════════════
              7. BOTTOM ACTIONS & NEXT SOLUTION NAVIGATION
              ═══════════════════════════════════════════════════════════ */}
          <div className="pt-10 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
            
            {/* Next Solution Jumper */}
            <button
              onClick={() => {
                setSelectedId(nextSolution.id);
                window.location.hash = `solution-${nextSolution.id}`;
              }}
              className="w-full sm:w-auto p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left transition-all cursor-pointer group"
            >
              <div className="text-[10px] font-mono text-slate-500 uppercase">
                Next Solution ({nextSolution.index}/03)
              </div>
              <div className="text-sm font-bold text-slate-900 flex items-center gap-2 group-hover:text-black">
                <span>{nextSolution.title}</span>
                <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* CXO Briefing and Architecture Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => onExploreArchitecture(activeSolution.targetSection)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 transition cursor-pointer text-center"
              >
                Inspect 6 Architectural Moats
              </button>
              
              <button
                onClick={onBriefingClick}
                className="w-full sm:w-auto px-7 py-3 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-black transition cursor-pointer text-center flex items-center justify-center gap-2 shadow-sm"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Schedule CXO Briefing</span>
              </button>
            </div>

          </div>

        </div>
      </main>

    </div>
  );
}
