import React from 'react';
import { ShieldCheck, FileKey, Globe, Radio, Check, Lock, Cpu } from 'lucide-react';

const PILLARS = [
  {
    number: '01',
    title: 'Cryptographic AI Governance',
    subtitle: 'Real-time Policy Enforcement & Intent Firewalls',
    icon: ShieldCheck,
    description: 'Enforce mathematical guardrails before any token is generated. Prevent prompt injection, confidential IP leakage, and toxic hallucinations automatically at the hardware boundary.',
    features: [
      'Zero-Latency Policy Firewall (<0.5ms evaluation)',
      'Deterministic Role-Based AI Permissions (RBAC)',
      'Autonomous PII, Secret, & Intellectual Property Redaction',
      'Dynamic Intent & Bias Verification Engine'
    ],
    technicalSpec: 'Inline cryptographic proxy between enterprise applications and sovereign inference workers.'
  },
  {
    number: '02',
    title: 'Forensic Audit & Deep Traceability',
    subtitle: 'Immutable Token Provenance & Courtroom-Ready Logs',
    icon: FileKey,
    description: 'Every prompt input, system instruction, model weight checksum, and generated token is cryptographically signed and stored in a tamper-proof write-once ledger.',
    features: [
      'SHA-256 Merkle-Tree Token Provenance',
      'One-Click EU AI Act & SEC Compliance Dossier Export',
      'Deterministic Inference Replay (Re-create exact decisions)',
      'Hardware-Attested Model Weight Integrity Verification'
    ],
    technicalSpec: 'Non-repudiable audit receipts suitable for federal regulators, statutory audits, and depositions.'
  },
  {
    number: '03',
    title: 'Data Sovereignty & Geo-Residency',
    subtitle: 'Zero Cross-Border Spill Guarantee',
    icon: Globe,
    description: 'Guarantee that proprietary enterprise data and model computations never exit designated national jurisdictions or private corporate enclaves.',
    features: [
      'Strict Continental Geofencing (EU, Swiss, US, APAC)',
      'VPC & Bare-Metal Cloud Boundary Locks',
      'Automated Cross-Border Ingress/Egress Kill Switches',
      'Zero Training Agreement Enforced at Protocol Level'
    ],
    technicalSpec: 'Complies with GDPR Chapter V, Swiss Banking Cloud regulations, and national sovereignty mandates.'
  },
  {
    number: '04',
    title: 'Air-Gapped Sovereign Intelligence',
    subtitle: 'Disconnected, Zero-Egress Isolated Execution',
    icon: Radio,
    description: 'Deploy state-of-the-art frontier open-source LLMs inside physically disconnected, air-gapped on-premise clusters or sovereign cloud citadels without any external internet connection.',
    features: [
      'Physical & Network Air-Gap Compatibility',
      'Zero Outbound Telemetry or Diagnostic Phone-Home',
      'Autonomous Offline Model Updates via Cryptographic Media',
      'Hardware Enclave (SGX / SEV) Execution Protection'
    ],
    technicalSpec: 'Engineered specifically for defense agencies, tier-1 financial institutions, and critical healthcare.'
  }
];

export default function PillarsSection({ onBriefingClick }) {
  return (
    <section id="pillars" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-mono uppercase mb-4 font-bold">
            <Cpu className="w-3.5 h-3.5 text-emerald-700" />
            <span>The Negentrophi Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            The Four Pillars of NXPI Sovereign Order
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            NXPI transforms chaotic, vulnerable AI adoption into an impenetrable corporate advantage through four mathematically provable layers of governance.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <div
                key={pillar.number}
                className="p-8 rounded-2xl bg-white border border-slate-200 hover:border-emerald-600 transition-all duration-300 shadow-sm hover:shadow-lg group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-emerald-400 shadow-md">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-mono text-emerald-700 font-bold uppercase tracking-wider">
                          PILLAR {pillar.number}
                        </span>
                        <div className="text-xs text-slate-500 font-mono font-medium">{pillar.subtitle}</div>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-emerald-800 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {pillar.description}
                  </p>

                  <div className="space-y-2.5 mb-6">
                    {pillar.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                        <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 text-[11px] font-mono text-slate-500 flex items-center justify-between">
                  <span className="line-clamp-1">{pillar.technicalSpec}</span>
                  <span className="text-emerald-700 ml-2 font-bold whitespace-nowrap">ENTERPRISE VERIFIED</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bare-Metal Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <div className="text-lg font-bold">Need Air-Gapped deployment on private bare-metal clusters?</div>
            <div className="text-sm text-slate-400">Our enterprise systems engineers assist deployment on on-premise clusters within 48 hours.</div>
          </div>

          <button
            onClick={onBriefingClick}
            className="px-6 py-3 rounded-xl text-xs font-bold font-mono text-slate-900 bg-emerald-400 hover:bg-emerald-300 transition shadow-md whitespace-nowrap"
          >
            Request Bare-Metal Specs
          </button>
        </div>
      </div>
    </section>
  );
}
