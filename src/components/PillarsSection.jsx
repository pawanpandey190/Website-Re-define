import React, { useState } from 'react';
import { ShieldCheck, FileCheck, Globe, Radio, Check, Lock, Cpu, ArrowRight, Zap, Database } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Unified Enterprise Ingress',
    badge: 'INTERCEPT & SECURE',
    tagline: 'Single door for all enterprise AI traffic',
    description: 'Every internal AI interaction—from developer copilots to executive analytics—routes through a single pre-approved sovereign gateway. PII is redacted in sub-0.5ms.',
    businessBenefit: 'Eliminates shadow AI across all business units overnight.',
    visualMetric: '< 0.5ms Inspection'
  },
  {
    step: '02',
    title: 'Air-Gapped Sovereign Compute',
    badge: 'ZERO EXTERNAL EGRESS',
    tagline: 'Execution inside private corporate enclaves',
    description: 'Open-weights (DeepSeek, Llama 3, Mistral) and custom fine-tunes execute exclusively on your private bare-metal or sovereign cloud. Zero diagnostic phone-home.',
    businessBenefit: 'Your proprietary IP never trains public competitor models.',
    visualMetric: '0.00 Bytes Cloud Leaks'
  },
  {
    step: '03',
    title: 'Cryptographic Audit Stamp',
    badge: 'LEGAL NON-REPUDIATION',
    tagline: 'Tamper-proof receipts for every token',
    description: 'Every prompt input, model weight checksum, and generated response is anchored to an immutable SHA-256 Merkle tree. Instant compliance dossiers for regulators.',
    businessBenefit: 'Complete statutory immunity under EU AI Act & SEC rules.',
    visualMetric: '100% Audit Ready'
  }
];

export default function PillarsSection({ onBriefingClick }) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-mono uppercase mb-3 font-bold">
            <Cpu className="w-3.5 h-3.5 text-emerald-700" />
            <span>THE GOVERNANCE ARCHITECTURE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How NXPI Delivers Governed Velocity in 3 Steps
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
            A simple, explainable blueprint that gives CISOs total security and business leaders maximum speed.
          </p>
        </div>

        {/* 3 Step Visual Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {STEPS.map((s, idx) => {
            const isSelected = activeStep === idx;
            return (
              <div
                key={s.step}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-emerald-600 shadow-md ring-2 ring-emerald-600/20'
                    : 'bg-slate-50/70 border-slate-200 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-emerald-800">STEP {s.step}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200/80 text-slate-800 font-bold">
                      {s.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-1">{s.title}</h3>
                  <div className="text-xs font-semibold text-emerald-700 mb-3">{s.tagline}</div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-6">{s.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-200 space-y-2">
                  <div className="p-3 rounded-xl bg-white border border-slate-100 shadow-xs">
                    <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">BUSINESS BENEFIT</div>
                    <div className="text-xs font-bold text-slate-900 mt-0.5">{s.businessBenefit}</div>
                  </div>
                  
                  <div className="flex items-center justify-between text-[11px] font-mono text-emerald-800 pt-1">
                    <span>Performance Metric:</span>
                    <span className="font-bold">{s.visualMetric}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Architecture Diagram Bar */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl text-center lg:text-left">
            <div className="text-xs font-mono text-emerald-400 font-bold uppercase flex items-center justify-center lg:justify-start gap-1.5">
              <Zap className="w-4 h-4" />
              <span>Zero-Vendor Lock-In</span>
            </div>
            <h4 className="text-xl font-bold">Deploy on NVIDIA, AMD, or Private On-Premise Clusters</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              NXPI decouples your business from proprietary cloud providers. Switch between DeepSeek-R1, Llama 3, and internal fine-tunes without rewriting any code.
            </p>
          </div>

          <button
            onClick={onBriefingClick}
            className="px-6 py-3.5 rounded-xl text-xs font-bold font-mono text-slate-900 bg-emerald-400 hover:bg-emerald-300 transition shadow-md whitespace-nowrap"
          >
            Request Bare-Metal Specs
          </button>
        </div>

      </div>
    </section>
  );
}
