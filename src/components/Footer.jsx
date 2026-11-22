import React from 'react';
import { Shield, Lock, Terminal, Globe, ArrowRight } from 'lucide-react';

export default function Footer({ onBriefingClick }) {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs">
      {/* Top Pre-Footer Call to Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-200">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono uppercase font-bold">
              <Shield className="w-3.5 h-3.5" />
              <span>Sovereignty Over Your AI Destiny</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Win the Enterprise AI Race with Sovereign Order
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Join Global 2000 CIOs, CISOs, and General Counsels who deploy generative AI at 4x speed without ever compromising enterprise data.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={onBriefingClick}
              className="px-7 py-3.5 rounded-xl font-bold text-xs font-mono text-slate-900 bg-emerald-400 hover:bg-emerald-300 transition shadow-md text-center whitespace-nowrap"
            >
              Schedule CXO Briefing
            </button>
            <a
              href="#data-residency"
              className="px-6 py-3.5 rounded-xl font-semibold text-xs text-white hover:text-slate-200 bg-slate-800 border border-slate-700 text-center transition shadow-xs"
            >
              Explore 5 Platform Pillars
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center shadow-md">
                <div className="w-4 h-4 rounded-sm border border-emerald-400 rotate-45 transform bg-emerald-400/20" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-slate-900 font-sans tracking-tight">
                  Negentrophi
                </span>
                <span className="px-1.5 py-0.5 text-[9px] font-mono font-bold uppercase rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                  NXPI
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              <span className="text-slate-900 font-bold">Negentropy</span> (/nɛɡˈɛntrəpi/): The physical creation of order out of chaos. Negentrophi engineers NXPI—the sovereign governance, air-gap, and cryptographic auditability control plane for the enterprise AI universe.
            </p>

            <div className="font-mono text-[11px] text-slate-500 font-semibold">
              OPERATING ENCLAVES: ZURICH • FRANKFURT • NEW YORK • TOKYO • SINGAPORE
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Platform Pillars
            </div>
            <ul className="space-y-2 text-xs">
              <li><a href="#data-residency" className="hover:text-emerald-700 transition">01. Data Residency</a></li>
              <li><a href="#sovereignty" className="hover:text-emerald-700 transition">02. AI Sovereignty</a></li>
              <li><a href="#air-gap" className="hover:text-emerald-700 transition">03. Air-Gap Architecture</a></li>
              <li><a href="#governance" className="hover:text-emerald-700 transition">04. Policy Firewall & Redaction</a></li>
              <li><a href="#auditability" className="hover:text-emerald-700 transition">05. Cryptographic Audit Ledger</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Sovereignty & Trust
            </div>
            <ul className="space-y-2 text-xs">
              <li><a href="#auditability" className="hover:text-emerald-700 transition">EU AI Act Conformity</a></li>
              <li><a href="#air-gap" className="hover:text-emerald-700 transition">FedRAMP High Readiness</a></li>
              <li><a href="#data-residency" className="hover:text-emerald-700 transition">Swiss Banking Cloud Specs</a></li>
              <li><a href="#governance" className="hover:text-emerald-700 transition">SOC 2 Type II Certification</a></li>
              <li><a href="#air-gap" className="hover:text-emerald-700 transition">Zero Egress Guarantee</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Executive Briefings
            </div>
            <ul className="space-y-2 text-xs">
              <li><button onClick={onBriefingClick} className="hover:text-emerald-700 transition text-left">Schedule CIO Briefing</button></li>
              <li><button onClick={onBriefingClick} className="hover:text-emerald-700 transition text-left">Request CISO Threat Model</button></li>
              <li><button onClick={onBriefingClick} className="hover:text-emerald-700 transition text-left">Legal Counsel Dossier</button></li>
              <li><button onClick={onBriefingClick} className="hover:text-emerald-700 transition text-left">Bare-Metal Enclave Specs</button></li>
              <li><a href="#use-cases" className="hover:text-emerald-700 transition">View Industry Use Cases</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500">
          <div>
            © {new Date().getFullYear()} Negentrophi Inc. All rights reserved. NXPI™ is a trademark of Negentrophi.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-slate-800 cursor-pointer">Security Policy</span>
            <span className="hover:text-slate-800 cursor-pointer">Confidentiality</span>
            <span className="hover:text-slate-800 cursor-pointer">Responsible Disclosure</span>
            <span className="text-emerald-800 font-bold">100% AIR-GAP ASSURED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
