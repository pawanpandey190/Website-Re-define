import React from 'react';
import { Shield, Lock, Terminal, Globe, ArrowUpRight } from 'lucide-react';

export default function Footer({ onBriefingClick }) {
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs">
      {/* Top Pre-Footer Call to Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-200">
        <div className="p-8 sm:p-12 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="space-y-3 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-mono uppercase font-bold">
              <Shield className="w-3.5 h-3.5 text-emerald-700" />
              <span>Sovereignty Over Your AI Destiny</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Bring Order to Your Enterprise AI Chaos Today
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Join Global 2000 CIOs, CISOs, and Chief Risk Officers who have replaced chaotic, unmonitored AI sprawl with NXPI sovereign cryptographic governance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={onBriefingClick}
              className="px-7 py-3.5 rounded-xl font-bold text-xs font-mono text-white bg-slate-900 hover:bg-slate-800 transition shadow-md text-center whitespace-nowrap"
            >
              Request CXO Architecture Briefing
            </button>
            <a
              href="#simulator"
              className="px-6 py-3.5 rounded-xl font-semibold text-xs text-slate-800 hover:text-slate-950 bg-white border border-slate-300 text-center transition shadow-sm"
            >
              Interactive Simulator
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
              <span className="text-slate-900 font-bold">Negentropy</span> (/nɛɡˈɛntrəpi/): The physical phenomenon of bringing order out of chaos. Negentrophi engineers NXPI—the sovereign governance, air-gap, and cryptographic auditability control plane for the enterprise AI universe.
            </p>

            <div className="font-mono text-[11px] text-slate-500 font-semibold">
              OPERATING ENCLAVES: ZURICH • FRANKFURT • NEW YORK • TOKYO • SINGAPORE
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Platform & Tech
            </div>
            <ul className="space-y-2 text-xs">
              <li><a href="#pillars" className="hover:text-emerald-700 transition">Cryptographic Governance</a></li>
              <li><a href="#pillars" className="hover:text-emerald-700 transition">Air-Gapped LLM Engine</a></li>
              <li><a href="#pillars" className="hover:text-emerald-700 transition">Data Residency Geofencing</a></li>
              <li><a href="#pillars" className="hover:text-emerald-700 transition">SHA-256 Audit Trail</a></li>
              <li><a href="#architecture" className="hover:text-emerald-700 transition">Hardware Enclaves (SGX/SEV)</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Sovereignty & Trust
            </div>
            <ul className="space-y-2 text-xs">
              <li><a href="#trust" className="hover:text-emerald-700 transition">EU AI Act Conformity</a></li>
              <li><a href="#trust" className="hover:text-emerald-700 transition">FedRAMP High Readiness</a></li>
              <li><a href="#trust" className="hover:text-emerald-700 transition">Swiss Banking Cloud Specs</a></li>
              <li><a href="#trust" className="hover:text-emerald-700 transition">SOC 2 Type II Certification</a></li>
              <li><a href="#trust" className="hover:text-emerald-700 transition">Zero Egress Guarantee</a></li>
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
              <li><a href="#simulator" className="hover:text-emerald-700 transition">Launch Live Simulator</a></li>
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
