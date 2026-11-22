import React from 'react';
import { ShieldCheck, Award, Lock, FileCheck, Scale, CheckCircle2, UserCheck, Check, ArrowRight } from 'lucide-react';

const CXO_ROLES = [
  {
    role: 'For the Chief Information Officer (CIO)',
    title: 'Deploy AI 4x Faster Without Infrastructure Fragmentation',
    benefit: 'Consolidate shadow AI experiments into a single corporate gateway. Eliminate unpredictable cloud API bills and prevent vendor lock-in.',
    quote: '"NXPI removed the friction between innovation and security. We deployed generative AI to 8,000 employees in 6 weeks without risking enterprise data."'
  },
  {
    role: 'For the Chief Information Security Officer (CISO)',
    title: 'Enforce Absolute Zero-Trust & Zero Data Egress',
    benefit: 'Prevent confidential IP exfiltration, prompt injection attacks, and unvetted model phone-homes with hardware-enforced air-gapped isolation.',
    quote: '"With NXPI, we have mathematical certainty that not a single byte of trade secret leaves our private data centers."'
  },
  {
    role: 'For the Chief Legal Officer & General Counsel (CLO)',
    title: 'Complete Statutory Immunity Under Global AI Regulations',
    benefit: 'Automated cryptographic audit dossiers for every inference. Guaranteed compliance with EU AI Act Article 14 and GDPR Chapter V.',
    quote: '"When regulators ask how our automated credit underwriting reached a decision, NXPI provides a tamper-proof cryptographic audit trail in seconds."'
  },
  {
    role: 'For the Chief Executive Officer & Board (CEO)',
    title: 'Win the AI Race Without Risking Your Company Valuation',
    benefit: 'Capture market share through rapid AI adoption while insulating the board from existential copyright, data privacy, and compliance liabilities.',
    quote: '"Negentrophi turned AI from an uncontrolled corporate risk into our most defensible sovereign strategic advantage."'
  }
];

const COMPLIANCE_BADGES = [
  { name: 'EU AI Act', level: 'High-Risk Systems Conformity (Article 14)' },
  { name: 'SOC 2 Type II', level: 'Security, Confidentiality & Availability' },
  { name: 'ISO/IEC 27001', level: 'Information Security Management' },
  { name: 'FedRAMP High', level: 'Federal Risk Authorization Ready' },
  { name: 'HIPAA & HITECH', level: 'Protected Health Information Sealed' },
  { name: 'NIST AI RMF 1.0', level: 'AI Risk Management Framework' },
];

export default function ExecutiveTrust({ onBriefingClick }) {
  return (
    <section id="trust" className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-mono uppercase mb-3 font-bold">
            <Scale className="w-3.5 h-3.5 text-emerald-700" />
            <span>BOARDROOM FIDUCIARY TRUST</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Designed for CXOs with Decades of Trust to Protect
          </h2>
          <p className="text-slate-600 text-base sm:text-lg mt-3 leading-relaxed">
            A single unvetted technology breach can destroy decades of corporate trust. NXPI brings mathematical proof and institutional rigor to your AI roadmap.
          </p>
        </div>

        {/* CXO Persona Alignment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {CXO_ROLES.map((cxo, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-slate-50/70 border border-slate-200 shadow-xs flex flex-col justify-between hover:border-slate-300 transition"
            >
              <div>
                <div className="inline-block px-3 py-1 rounded-md bg-white border border-slate-200 font-mono text-xs text-emerald-800 font-bold mb-3 shadow-2xs">
                  {cxo.role}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{cxo.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-6">{cxo.benefit}</p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 italic text-xs text-slate-700 font-medium shadow-2xs">
                {cxo.quote}
              </div>
            </div>
          ))}
        </div>

        {/* Institutional Compliance Seals */}
        <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 text-center">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-6">
            Institutional Compliance & Security Attestations
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {COMPLIANCE_BADGES.map((b, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl bg-white border border-slate-200 flex flex-col items-center justify-center text-center space-y-1.5 shadow-2xs"
              >
                <Award className="w-5 h-5 text-emerald-700" />
                <div className="text-xs font-bold text-slate-900 font-mono">{b.name}</div>
                <div className="text-[10px] text-slate-500 leading-tight">{b.level}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-600 font-medium">
            <span>Audit-ready SOC 2 Type II reports and EU AI Act conformity dossiers available under mutual NDA.</span>
            <button
              onClick={onBriefingClick}
              className="text-emerald-800 hover:text-emerald-950 font-bold flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>Request Compliance Pack</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
