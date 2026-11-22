import React from 'react';
import { TrendingDown, AlertTriangle, ShieldCheck, ArrowRight, XCircle, CheckCircle2, Flame, Lock } from 'lucide-react';

export default function EntropyCrisisSection({ onBriefingClick }) {
  return (
    <section id="ai-race" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/80 border border-slate-300 text-slate-800 text-xs font-mono uppercase mb-3 font-bold">
            <span>THE CXO STRATEGIC DILEMMA</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Three Paths in the Enterprise AI Race
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
            Every Fortune 500 board faces the same question: <span className="font-semibold text-slate-900">How do we capture AI value without gambling our enterprise data?</span>
          </p>
        </div>

        {/* 3 Paths Visual Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          
          {/* Path 1: Paralysis */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between hover:border-slate-300 transition">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-slate-500 uppercase">PATH 01</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 text-slate-700">
                  DEFENSIVE PARALYSIS
                </span>
              </div>

              <div className="w-12 h-12 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center mb-4">
                <Lock className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">Block AI Out of Fear</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-6">
                CISO and Legal freeze AI pilots to protect company data. Innovation halts while teams wait for governance frameworks.
              </p>

              {/* Visual Impact Box */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2 mb-6">
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <XCircle className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>Competitors capture market velocity</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <XCircle className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>Employees secretly use personal AI</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <XCircle className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span>Board questions slow innovation</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between font-mono text-xs text-slate-500">
              <span>BUSINESS RESULT:</span>
              <span className="font-bold text-slate-800">Market Share Loss</span>
            </div>
          </div>

          {/* Path 2: Reckless Chaos */}
          <div className="p-6 rounded-2xl bg-rose-50/50 border border-rose-200 shadow-sm flex flex-col justify-between hover:border-rose-300 transition">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono font-bold text-rose-700 uppercase">PATH 02</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-100 text-rose-800">
                  UNCHECKED CHAOS
                </span>
              </div>

              <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center mb-4">
                <Flame className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">Deploy AI Without Guardrails</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-6">
                Departments freely adopt fragmented public LLMs. Proprietary source code and customer data are pumped into cloud APIs.
              </p>

              {/* Visual Impact Box */}
              <div className="p-4 rounded-xl bg-white border border-rose-200 space-y-2 mb-6">
                <div className="flex items-center gap-2 text-xs text-rose-900">
                  <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                  <span>Crown-jewel IP leaks to public models</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-rose-900">
                  <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                  <span>€35M+ statutory fines under EU AI Act</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-rose-900">
                  <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                  <span>Personal fiduciary liability for CXOs</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-rose-200 flex items-center justify-between font-mono text-xs text-rose-700">
              <span>BUSINESS RESULT:</span>
              <span className="font-bold text-rose-800">Catastrophic Leakage</span>
            </div>
          </div>

          {/* Path 3: Governed Velocity (NXPI) */}
          <div className="p-6 rounded-2xl bg-white border-2 border-emerald-600 shadow-md flex flex-col justify-between relative ring-4 ring-emerald-600/10">
            {/* Top highlight badge */}
            <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-emerald-700 text-white font-mono text-[10px] font-bold uppercase tracking-wider">
              THE CXO STRATEGIC WINNER
            </div>

            <div>
              <div className="flex items-center justify-between mb-4 mt-1">
                <span className="text-xs font-mono font-bold text-emerald-800 uppercase">PATH 03</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  GOVERNED VELOCITY
                </span>
              </div>

              <div className="w-12 h-12 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center mb-4 shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-2">The Negentrophi / NXPI Standard</h3>
              <p className="text-xs text-slate-600 leading-relaxed mb-6">
                Deploy state-of-the-art AI inside sovereign air-gapped enclaves with pre-approved guardrails and cryptographic auditability.
              </p>

              {/* Visual Impact Box */}
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2 mb-6">
                <div className="flex items-center gap-2 text-xs text-emerald-950 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>4x faster deployment across all BUs</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-950 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>100% data sovereignty & zero egress</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-950 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>Full statutory regulatory immunity</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-emerald-200 flex items-center justify-between font-mono text-xs text-emerald-800">
              <span>BUSINESS RESULT:</span>
              <span className="font-bold text-emerald-900">Market Leadership</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
