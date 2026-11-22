import React, { useState } from 'react';
import { Building2, Stethoscope, Shield, Landmark, ArrowRight, CheckCircle2, AlertTriangle, Lock, FileCheck2 } from 'lucide-react';

const USE_CASES = [
  {
    id: 'banking',
    title: 'Investment Banking & M&A',
    icon: Landmark,
    scenario: 'M&A Deal Memo & Pre-Earnings Synthesis',
    chaosRisk: 'Valuation models and deal memos sent to public AI clouds; immediate SEC Regulation FD violation and market leak.',
    nxpiFix: 'Air-gapped execution on isolated local GPU enclave with ephemeral PII redaction and cryptographic ledger sealing.',
    kpi: '$450M Deal Value Protected',
    badge: 'WALL STREET TESTED'
  },
  {
    id: 'pharma',
    title: 'Pharma & Clinical Life Sciences',
    icon: Stethoscope,
    scenario: 'Genomic Sequence Analysis & Drug Patents',
    chaosRisk: 'Patient genomic sequences cross continental borders; €35M statutory penalty under EU AI Act and GDPR Chapter V.',
    nxpiFix: 'Hardware geofence pins data to Frankfurt sovereign vault; zero outbound network packets permitted.',
    kpi: '100% Sovereign Data Residency',
    badge: 'EU AI ACT CONFORMANT'
  },
  {
    id: 'defense',
    title: 'Defense & Critical Infrastructure',
    icon: Shield,
    scenario: 'Autonomous Systems & Vulnerability Analysis',
    chaosRisk: 'Commercial LLM retains diagnostic telemetry and architectural blueprints in proprietary vendor database.',
    nxpiFix: 'Physical and network air-gap; models execute in self-contained offline enclave with zero diagnostic phone-home.',
    kpi: '0.00 Bytes External Egress',
    badge: 'AIR-GAP CERTIFIED'
  },
  {
    id: 'enterprise',
    title: 'Global 2000 Corporate Treasury',
    icon: Building2,
    scenario: 'Algorithmic Credit Decisions & Wire Clearance',
    chaosRisk: 'Black-box model drift hallucinates loan approvals without mathematical audit trail; failed regulatory examination.',
    nxpiFix: 'Deterministic inference replay with SHA-256 Merkle provenance receipts generated for federal bank auditors.',
    kpi: 'Instant Regulatory Audit Sign-off',
    badge: 'SEC / SOC2 TYPE II'
  }
];

export default function InteractiveSimulator({ onBriefingClick }) {
  const [selectedCase, setSelectedCase] = useState(USE_CASES[0]);

  return (
    <section id="use-cases" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/80 border border-slate-300 text-slate-800 text-xs font-mono uppercase mb-3 font-bold">
            <span>ENTERPRISE BUSINESS VALUE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Proven Business Value Across Regulated Industries
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
            See how leading CXOs replace high-stakes AI exposure with governed market leadership.
          </p>
        </div>

        {/* Industry Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {USE_CASES.map((uc) => {
            const Icon = uc.icon;
            const isSelected = selectedCase.id === uc.id;
            return (
              <button
                key={uc.id}
                onClick={() => setSelectedCase(uc)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3 ${
                  isSelected
                    ? 'bg-white border-emerald-600 shadow-sm ring-1 ring-emerald-600/30'
                    : 'bg-white/80 border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className={`p-2 rounded-xl ${isSelected ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 truncate">{uc.title}</div>
                  <div className="text-[10px] text-slate-500 font-mono truncate">{uc.badge}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Visual Comparison Card */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          {/* Header */}
          <div className="px-6 py-4 bg-slate-100/70 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-500">WORKLOAD:</span>
              <span className="font-bold text-slate-900">{selectedCase.scenario}</span>
            </div>
            <div className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-300">
              {selectedCase.kpi}
            </div>
          </div>

          {/* Body: Side-by-Side Visual Comparison */}
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: The Cost of Chaos */}
            <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-rose-800 font-mono text-xs font-bold uppercase mb-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <span>The Risk of AI Chaos:</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed mb-4">
                  {selectedCase.chaosRisk}
                </p>
              </div>

              <div className="pt-3 border-t border-rose-200 flex items-center justify-between text-[11px] font-mono text-rose-800 font-semibold">
                <span>STATUTORY EXPOSURE:</span>
                <span className="text-rose-700 font-bold">CRITICAL LIABILITY</span>
              </div>
            </div>

            {/* Right: The NXPI Resolution */}
            <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-emerald-800 font-mono text-xs font-bold uppercase mb-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>The NXPI Sovereign Resolution:</span>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed mb-4">
                  {selectedCase.nxpiFix}
                </p>
              </div>

              <div className="pt-3 border-t border-emerald-200 flex items-center justify-between text-[11px] font-mono text-emerald-800 font-semibold">
                <span>GOVERNANCE STATUS:</span>
                <span className="text-emerald-900 font-bold">100% IMMUTABLE</span>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
            <span>Want a customized threat & compliance model for your industry?</span>
            <button
              onClick={onBriefingClick}
              className="text-emerald-800 hover:text-emerald-950 font-bold flex items-center gap-1.5 transition"
            >
              <span>Schedule 20-Min Industry Briefing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
