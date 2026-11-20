import React, { useState } from 'react';
import { AlertOctagon, Flame, FileWarning, Globe2, ShieldX, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

const ENTROPY_RISKS = [
  {
    id: 'shadow-ai',
    title: 'Shadow AI & Departmental Fragmentation',
    icon: Flame,
    color: 'from-amber-500/20 to-rose-500/20 text-rose-400 border-rose-500/30',
    cxoConcern: 'CIO & CISO Vulnerability',
    summary: 'Every department (FinOps, Engineering, Legal, Marketing) is quietly adopting disparate public LLM endpoints and autonomous agents without central oversight.',
    metrics: '82% of enterprise AI interactions are unmonitored by IT security',
    impact: 'Loss of intellectual property, unvetted API contracts, and unmanaged attack surfaces.',
    nxpiRemedy: 'NXPI Unified AI Gateway intercepts all enterprise inference pipelines into a single sovereign control plane with zero latency overhead.'
  },
  {
    id: 'residency',
    title: 'Data Sovereignty & Cross-Border Violations',
    icon: Globe2,
    color: 'from-blue-500/20 to-purple-500/20 text-blue-400 border-blue-500/30',
    cxoConcern: 'Chief Legal Officer & Risk Exposure',
    summary: 'Cloud AI vendors routinely bounce enterprise prompt payloads and embeddings across continental data centers for load balancing, violating national sovereignty laws.',
    metrics: 'Up to €35M or 7% global turnover fines under EU AI Act & GDPR',
    impact: 'Catastrophic statutory penalties, revocation of operating licenses, and board fiduciary liability.',
    nxpiRemedy: 'Hardware-enforced Geo-Fencing guarantees model weights and training datasets never cross declared geographic borders.'
  },
  {
    id: 'audit-deficit',
    title: 'The Black Box Audit & Traceability Void',
    icon: FileWarning,
    color: 'from-amber-500/20 to-yellow-500/20 text-amber-400 border-amber-500/30',
    cxoConcern: 'Chief Risk Officer & Compliance Audit',
    summary: 'When an AI system approves an unauthorized financial trade or hallucinates clinical patient guidance, current systems cannot mathematically prove how or why it occurred.',
    metrics: '0% cryptographic proof in 94% of legacy enterprise LLM integrations',
    impact: 'Uninsurable liabilities, failed SOC2 / FedRAMP compliance, and indefensible court depositions.',
    nxpiRemedy: 'Immutable Token-Level Provenance stamps every prompt, weight version, and model response with a tamper-proof cryptographic ledger hash.'
  },
  {
    id: 'cloud-egress',
    title: 'Public Cloud Egress & Model Exploitation',
    icon: ShieldX,
    color: 'from-red-500/20 to-rose-600/20 text-rose-500 border-rose-500/30',
    cxoConcern: 'CEO & Board of Directors',
    summary: 'Transmitting company secrets, R&D formulas, and customer PII to external proprietary AI companies permanently exposes critical trade secrets to third-party retention.',
    metrics: '43% of surveyed enterprises reported sensitive code leaks to external LLMs',
    impact: 'Permanent dilution of competitive moat and corporate espionage exposure.',
    nxpiRemedy: 'Military-Grade Air-Gap Architecture runs state-of-the-art open weights in totally isolated on-premise enclaves with zero external internet routing.'
  }
];

export default function EntropyCrisisSection() {
  const [activeTab, setActiveTab] = useState(ENTROPY_RISKS[0]);

  return (
    <section id="entropy-crisis" className="py-24 bg-[#050811] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono uppercase mb-4">
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>The Enterprise AI Entropy Crisis</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Enterprise Leaders Are Losing Sleep Over AI Chaos
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mt-4 leading-relaxed">
            In physics, <span className="text-slate-200 font-semibold">entropy</span> is the measure of disorder in an unconstrained system. In the modern enterprise, unconstrained AI deployment creates regulatory catastrophe, forensic blindness, and data exfiltration.
          </p>
        </div>

        {/* 4 Risk Pillars Interactive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Risk Selector Tabs */}
          <div className="lg:col-span-5 space-y-3">
            {ENTROPY_RISKS.map((risk) => {
              const Icon = risk.icon;
              const isSelected = activeTab.id === risk.id;

              return (
                <button
                  key={risk.id}
                  onClick={() => setActiveTab(risk)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${
                    isSelected
                      ? 'bg-slate-900/90 border-rose-500/50 shadow-xl shadow-rose-950/20'
                      : 'bg-surface/40 border-slate-800/80 hover:bg-slate-900/40 hover:border-slate-700'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg border bg-gradient-to-br ${risk.color} mt-0.5`}>
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-rose-400/90 uppercase font-semibold">
                        {risk.cxoConcern}
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/20 text-rose-300">
                          ACTIVE THREAT
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-white mt-1">{risk.title}</div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-1">{risk.summary}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep Enterprise Diagnostic & NXPI Solution Card */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-surface-raised/70 border border-slate-700/80 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              {/* Subtle top indicator */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800 font-mono text-xs">
                <div className="flex items-center gap-2 text-rose-400">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                  <span>CRITICAL VULNERABILITY AUDIT #{activeTab.id.toUpperCase()}</span>
                </div>
                <span className="text-slate-400">AUDIT IMPACT LEVEL: TIER-1</span>
              </div>

              {/* Threat Detail */}
              <h3 className="text-2xl font-bold text-white mb-3">{activeTab.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6">{activeTab.summary}</p>

              {/* Threat Stat Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-slate-400 text-xs font-mono uppercase">Statutory & Metric Threat</span>
                  <div className="text-sm font-bold text-rose-400 mt-1">{activeTab.metrics}</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-slate-400 text-xs font-mono uppercase">Direct Board Impact</span>
                  <div className="text-sm font-semibold text-slate-200 mt-1">{activeTab.impact}</div>
                </div>
              </div>

              {/* The Negentrophi Order Intervention */}
              <div className="p-5 rounded-xl bg-emerald-950/40 border border-emerald-500/40 relative">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase font-bold mb-2">
                  <ShieldCheck className="w-4 h-4" />
                  <span>The Negentrophi Resolution: NXPI Sovereign Control</span>
                </div>
                <p className="text-slate-200 text-sm leading-relaxed">
                  {activeTab.nxpiRemedy}
                </p>

                <div className="mt-4 pt-3 border-t border-emerald-500/20 flex items-center justify-between text-xs text-emerald-300 font-mono">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    Guaranteed Zero-Trust Compliance
                  </span>
                  <span className="text-slate-400">Latency impact: &lt; 0.5ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
