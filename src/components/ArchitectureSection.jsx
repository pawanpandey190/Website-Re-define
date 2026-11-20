import React, { useState } from 'react';
import { Layers, Shield, Cpu, Database, HardDrive, ArrowRight, CheckCircle2, Lock, Zap } from 'lucide-react';

const ARCH_LAYERS = [
  {
    step: '01',
    name: 'Enterprise Ingestion & Client Layer',
    badge: 'UNIFIED CONTROL',
    description: 'Every internal AI interaction—from internal chatbots and developer IDE copilots to autonomous workflow agents—routes through the NXPI unified intake adapter.',
    details: [
      'Universal Model-Agnostic SDK & REST/gRPC Gateway',
      'Integration with Okta, Azure AD, Ping, and CyberArk',
      'Instant departmental cost & quota governance'
    ]
  },
  {
    step: '02',
    name: 'NXPI Cryptographic Policy Firewall',
    badge: 'REAL-TIME INSPECTION',
    description: 'Before reaching any LLM, payloads are inspected in sub-millisecond hardware enclaves for confidential IP, credentials, prompt injections, and compliance violations.',
    details: [
      'Sub-0.5ms in-memory cryptographic regex & vector classification',
      'Automated synthetic entity substitution & token masking',
      'Enforced policy guardrails by user role & classification tier'
    ]
  },
  {
    step: '03',
    name: 'Air-Gapped & Sovereign Execution Engine',
    badge: 'ZERO EXTERNAL EGRESS',
    description: 'Inference occurs exclusively within sovereign corporate borders. Choose between completely isolated on-premise GPU enclaves or customer-controlled VPC bare-metal.',
    details: [
      'Physically air-gapped clusters with zero public internet connectivity',
      'Support for DeepSeek, Llama 3, Mistral, and custom fine-tunes',
      'Hardware-attested confidential computing (Intel SGX / AMD SEV)'
    ]
  },
  {
    step: '04',
    name: 'Immutable Provenance & Forensic Audit Ledger',
    badge: 'LEGAL NON-REPUDIATION',
    description: 'Every token, prompt, model weight hash, and temperature parameter is anchored to a tamper-proof cryptographic ledger for automated regulatory reporting.',
    details: [
      'SHA-256 Merkle-tree verification chain',
      'Automated EU AI Act conformity assessment generation',
      'Replay engine for legal depositions and regulatory audits'
    ]
  }
];

export default function ArchitectureSection({ onBriefingClick }) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="architecture" className="py-24 bg-surface relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Enterprise System Blueprint</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            The Sovereign AI Architecture Topology
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mt-4 leading-relaxed">
            Engineered from silicon to software to eliminate every vector of AI entropy, vendor lock-in, and compliance vulnerability.
          </p>
        </div>

        {/* 4-Layer Architecture Pipeline Display */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-12">
          {ARCH_LAYERS.map((layer, idx) => {
            const isCurrent = activeStep === idx;
            return (
              <div
                key={layer.step}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border flex flex-col justify-between relative ${
                  isCurrent
                    ? 'bg-slate-900 border-emerald-500/70 shadow-xl shadow-emerald-950/30'
                    : 'bg-surface-raised/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-emerald-400">LAYER {layer.step}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {layer.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{layer.name}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{layer.description}</p>
                </div>

                <div className="space-y-2 pt-3 border-t border-slate-800/80">
                  {layer.details.map((d, i) => (
                    <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Comprehensive Technical Stack Callout */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800/90 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 font-bold uppercase">
              <Zap className="w-4 h-4" />
              <span>Full Hardware & Foundation Model Agility</span>
            </div>
            <h4 className="text-xl font-bold text-white">
              Zero Vendor Lock-In. Seamlessly Switch Between Open & Private Weights.
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              NXPI decouples your business logic from any single AI vendor. Deploy Llama 3, DeepSeek-R1, Mistral, Qwen, or your fine-tuned internal models on NVIDIA H100s, AMD Instinct, or private sovereign clusters with 100% API parity.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={onBriefingClick}
              className="px-6 py-3.5 rounded-xl text-xs font-semibold font-mono text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition shadow-lg shadow-emerald-950/40 text-center whitespace-nowrap"
            >
              Request Full Security Whitepaper
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
