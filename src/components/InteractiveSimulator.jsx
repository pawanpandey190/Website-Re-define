import React, { useState } from 'react';
import { Terminal, Shield, CheckCircle, AlertTriangle, Play, RefreshCcw, Lock, ArrowRight } from 'lucide-react';

const SCENARIOS = [
  {
    id: 'financial-pre-earnings',
    title: 'FinOps: Pre-Earnings Analysis Prompt',
    department: 'Corporate Finance & Investor Relations',
    promptSnippet: '"Analyze confidential Q4 EBITDA and draft pre-earnings talking points for the Board..."',
    riskChaos: 'Prompt payload sent directly to public commercial LLM API with zero data masking or logging.',
    chaosOutcome: {
      status: 'VIOLATION & LEAK',
      color: 'text-rose-700',
      borderColor: 'border-rose-300',
      bg: 'bg-rose-50',
      details: [
        'Proprietary earnings figures stored in public AI vendor training corpus',
        'SEC Regulation FD selective disclosure violation risk',
        'Zero cryptographic audit record available for general counsel'
      ]
    },
    nxpiOrderOutcome: {
      status: 'GOVERNED & AIR-GAPPED',
      color: 'text-emerald-800',
      borderColor: 'border-emerald-300',
      bg: 'bg-emerald-50',
      details: [
        'NXPI Policy Engine redacted confidential figures into ephemeral synthetic tokens',
        'Payload processed strictly on isolated Air-Gapped Financial LLM Enclave',
        'SHA-256 Merkle tree audit hash #NX-FIN-9942 generated and sealed in ledger'
      ]
    }
  },
  {
    id: 'cross-border-health',
    title: 'Healthcare: Cross-Border Patient Diagnosis',
    department: 'Clinical R&D & Life Sciences',
    promptSnippet: '"Cross-reference genomic variant records for Frankfurt Patient #DE-89241 with US clinical trials..."',
    riskChaos: 'European genomic dataset routed across US-based cloud inference cluster.',
    chaosOutcome: {
      status: 'CROSS-BORDER ILLEGALITY',
      color: 'text-rose-700',
      borderColor: 'border-rose-300',
      bg: 'bg-rose-50',
      details: [
        'GDPR Chapter V & EU AI Act cross-border transfer breach',
        'Unencrypted patient metadata exposed to intermediate CDN hops',
        'Audit trail missing sovereign hardware verification tag'
      ]
    },
    nxpiOrderOutcome: {
      status: 'SOVEREIGN RESIDENCY ENFORCED',
      color: 'text-emerald-800',
      borderColor: 'border-emerald-300',
      bg: 'bg-emerald-50',
      details: [
        'NXPI Geo-Fencing detected EU sovereign boundary constraint',
        'Prevented US egress; redirected inference to Frankfurt Sovereign Hardware Vault',
        'Zero patient data exited German federal jurisdiction'
      ]
    }
  },
  {
    id: 'source-code-synthesis',
    title: 'Engineering: Core Banking Algorithm Code Gen',
    department: 'Software Engineering & Core Infra',
    promptSnippet: '"Refactor proprietary Swift payment routing algorithm and API signing credentials..."',
    riskChaos: 'Developer pasted core settlement source code into unsanctioned browser-based AI tool.',
    chaosOutcome: {
      status: 'CRITICAL IP EXFILTRATION',
      color: 'text-rose-700',
      borderColor: 'border-rose-300',
      bg: 'bg-rose-50',
      details: [
        'Core cryptographic signing key exposed in cleartext prompt',
        'Shadow AI usage completely invisible to CISO SOC team',
        'No rollback or forensic traceability when bug was committed'
      ]
    },
    nxpiOrderOutcome: {
      status: 'HARDWARE AIR-GAP SECURED',
      color: 'text-emerald-800',
      borderColor: 'border-emerald-300',
      bg: 'bg-emerald-50',
      details: [
        'NXPI Secret Shield stripped API credentials and alerted CISO dashboard',
        'Code generation executed on localized Air-Gapped Code LLM (DeepSeek / Llama Sovereign)',
        'Signed provenance certificate attached to git commit hash'
      ]
    }
  }
];

export default function InteractiveSimulator({ onBriefingClick }) {
  const [selectedScenario, setSelectedScenario] = useState(SCENARIOS[0]);
  const [activeMode, setActiveMode] = useState('nxpi');

  return (
    <section id="simulator" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/80 border border-slate-300 text-slate-800 text-xs font-mono uppercase mb-4 font-bold">
            <Terminal className="w-3.5 h-3.5 text-slate-700" />
            <span>Interactive CXO Governance Console</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Witness Negentropy: Simulate Enterprise Scenarios
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            Compare the systemic liabilities of unmonitored AI chaos against the guaranteed certainty of NXPI sovereign governance.
          </p>
        </div>

        {/* Scenario Selection Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              onClick={() => setSelectedScenario(sc)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono transition-all border ${
                selectedScenario.id === sc.id
                  ? 'bg-white border-emerald-600 shadow-sm text-slate-900 font-bold ring-1 ring-emerald-600/30'
                  : 'bg-white/80 border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-white'
              }`}
            >
              {sc.title}
            </button>
          ))}
        </div>

        {/* Live Simulator Shell */}
        <div className="max-w-5xl mx-auto rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
          {/* Top Console Bar */}
          <div className="px-6 py-4 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-slate-500 font-semibold">SIMULATOR://TARGET_WORKLOAD:</span>
              <span className="text-slate-900 font-bold">{selectedScenario.department}</span>
            </div>

            {/* Mode Switch Buttons */}
            <div className="flex items-center gap-2 bg-slate-200/80 p-1 rounded-xl">
              <button
                onClick={() => setActiveMode('chaos')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition flex items-center gap-1.5 ${
                  activeMode === 'chaos'
                    ? 'bg-rose-600 text-white font-bold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Simulate AI Chaos</span>
              </button>

              <button
                onClick={() => setActiveMode('nxpi')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition flex items-center gap-1.5 ${
                  activeMode === 'nxpi'
                    ? 'bg-emerald-700 text-white font-bold shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Engage NXPI Sovereign Order</span>
              </button>
            </div>
          </div>

          {/* Console Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Input Prompt Inspector */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 font-mono">
              <div className="text-[11px] text-slate-500 uppercase tracking-wider mb-1 flex items-center justify-between font-semibold">
                <span>INTERCEPTED ENTERPRISE PAYLOAD</span>
                <span className="text-emerald-700">STATUS: AUDITED</span>
              </div>
              <div className="text-sm text-slate-800 font-mono bg-white p-3 rounded-lg border border-slate-200 mt-2">
                {selectedScenario.promptSnippet}
              </div>
            </div>

            {/* Results Display */}
            <div>
              {activeMode === 'chaos' ? (
                /* Chaos State */
                <div className="p-6 rounded-xl bg-rose-50 border border-rose-300 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-rose-800 font-mono font-bold text-sm">
                      <AlertTriangle className="w-5 h-5 text-rose-600" />
                      <span>ENTROPY OUTCOME: {selectedScenario.chaosOutcome.status}</span>
                    </div>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-200 text-rose-800 font-bold">
                      REGULATORY EXPOSURE: CRITICAL
                    </span>
                  </div>

                  <p className="text-sm text-slate-800">
                    {selectedScenario.riskChaos}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-rose-200">
                    <div className="text-xs font-mono text-rose-800 uppercase font-bold">
                      Board & Statutory Liability Report:
                    </div>
                    {selectedScenario.chaosOutcome.details.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-800 font-mono">
                        <span className="text-rose-600 font-bold">✕</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                /* NXPI Sovereign Order State */
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-300 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-emerald-800 font-mono font-bold text-sm">
                      <Shield className="w-5 h-5 text-emerald-700" />
                      <span>NEGENTROPY OUTCOME: {selectedScenario.nxpiOrderOutcome.status}</span>
                    </div>
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-200 text-emerald-900 font-bold">
                      100% AUDIT VERIFIED
                    </span>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-emerald-200">
                    <div className="text-xs font-mono text-emerald-800 uppercase font-bold">
                      NXPI Sovereign Action Verification:
                    </div>
                    {selectedScenario.nxpiOrderOutcome.details.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-800 font-mono">
                        <CheckCircle className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 p-3 rounded-lg bg-white border border-slate-200 text-[11px] font-mono text-slate-600 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5 text-emerald-700" />
                      <span>IMMUTABLE RECEIPT: 0x9f8c...4821a</span>
                    </div>
                    <span className="text-emerald-800 font-bold">MERKLE ROOT ATTESTED</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Callout */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
              <span>Test custom workloads with your enterprise LLM prompts.</span>
              <button
                onClick={onBriefingClick}
                className="text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1.5 transition"
              >
                <span>Request Custom Enterprise Benchmark</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
