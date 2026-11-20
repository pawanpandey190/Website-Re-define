import React from 'react';
import { ShieldCheck, Award, Lock, FileCheck, Scale, CheckCircle2, UserCheck, Check } from 'lucide-react';

const CXO_ROLES = [
  {
    role: 'Chief Information Officer (CIO)',
    title: 'Eliminate AI Infrastructure Fragmentation & Skyrocketing API Invoices',
    benefit: 'Consolidate shadow AI experiments into a single, unified corporate control plane. Guarantee compute cost predictability and achieve complete independence from proprietary API lock-in.',
    quote: '"Before Negentrophi, our engineers were silently connecting internal databases to four different public LLMs. NXPI unified everything into one sovereign, air-gapped gateway."'
  },
  {
    role: 'Chief Information Security Officer (CISO)',
    title: 'Enforce Absolute Zero-Trust AI Perimeters & Zero Data Egress',
    benefit: 'Prevent confidential IP exfiltration, prompt injection attacks, and unvetted model phone-homes with hardware-enforced air-gapped execution and real-time redaction.',
    quote: '"NXPI gave us our sleep back. We have mathematical certainty that not a single byte of trade secret leaves our private data centers."'
  },
  {
    role: 'Chief Legal & Compliance Officer (CLO / GC)',
    title: 'Guaranteed Statutory Immunity Under the EU AI Act & Sovereign Regulations',
    benefit: 'Automatically generate courtroom-ready, cryptographically signed audit dossiers for every inference. Guarantee data residency compliance across international boundaries.',
    quote: '"When regulators ask how our automated credit underwriting engine reached a decision, NXPI provides a tamper-proof cryptographic audit trail in seconds."'
  },
  {
    role: 'Chief Executive Officer & Board (CEO)',
    title: 'Accelerate Enterprise AI Adoption Without Betting the Company’s Valuation',
    benefit: 'Enable enterprise teams to build bold, transformative AI workflows at full velocity while insulating the board from existential copyright, privacy, and regulatory liabilities.',
    quote: '"Negentrophi turned AI from an uncontrolled corporate risk into our most defensible sovereign strategic advantage."'
  }
];

const COMPLIANCE_BADGES = [
  { name: 'EU AI Act', level: 'High-Risk Systems Conformity (Article 14)' },
  { name: 'SOC 2 Type II', level: 'Security, Confidentiality & Availability' },
  { name: 'ISO/IEC 27001', level: 'Information Security Management' },
  { name: 'FedRAMP High', level: 'Federal Risk Authorization Ready' },
  { name: 'HIPAA & HITECH', level: 'Protected Health Information Sealed' },
  { name: 'NIST AI RMF', level: 'AI Risk Management Framework 1.0' },
];

export default function ExecutiveTrust({ onBriefingClick }) {
  return (
    <section id="trust" className="py-24 bg-[#050811] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase mb-4">
            <Scale className="w-3.5 h-3.5" />
            <span>Fiduciary Responsibility & Governance</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Built for CXOs with Decades of Reputational Capital at Stake
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mt-4 leading-relaxed">
            Enterprise leaders over 40 understand that a single unvetted technology breach can destroy decades of corporate trust. NXPI is designed with institutional rigor, mathematical proof, and uncompromising governance.
          </p>
        </div>

        {/* CXO Persona Alignment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {CXO_ROLES.map((cxo, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-surface/70 border border-slate-800/90 hover:border-slate-700 transition shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="inline-block px-3 py-1 rounded-md bg-slate-900 border border-slate-800 font-mono text-xs text-emerald-400 font-semibold mb-3">
                  {cxo.role}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{cxo.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">{cxo.benefit}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 italic text-xs text-slate-400 font-mono">
                {cxo.quote}
              </div>
            </div>
          ))}
        </div>

        {/* Institutional Compliance Seals */}
        <div className="p-8 rounded-2xl bg-surface-raised/60 border border-slate-800/90 text-center">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-6">
            Institutional Compliance & Security Attestations
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {COMPLIANCE_BADGES.map((b, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 flex flex-col items-center justify-center text-center space-y-1.5"
              >
                <Award className="w-5 h-5 text-emerald-400" />
                <div className="text-xs font-bold text-white font-mono">{b.name}</div>
                <div className="text-[10px] text-slate-400 leading-tight">{b.level}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <span>Audit-ready SOC 2 Type II reports and EU AI Act conformity documentation available under NDA.</span>
            <button
              onClick={onBriefingClick}
              className="text-emerald-400 hover:text-emerald-300 font-bold whitespace-nowrap"
            >
              Request Compliance Pack →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
