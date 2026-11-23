import React from 'react';
import { Shield, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';

/*
 * Executive Footer
 * Contains the comprehensive site map and navigation links
 * migrated from the top navbar, organized into clear architectural columns.
 */
export default function Footer({ onBriefingClick, onNavigateSection }) {
  const handleNav = (e, sectionId) => {
    e.preventDefault();
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs">
      
      {/* Top Pre-Footer Call to Action (Bright Executive Theme) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-slate-200">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-white via-emerald-50/40 to-slate-50 text-slate-900 border border-slate-200 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="space-y-2 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 border border-emerald-300 text-emerald-800 text-xs font-mono uppercase font-bold">
              <Shield className="w-3.5 h-3.5" />
              <span>Sovereignty Over Your AI Destiny</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Win the Enterprise AI Race with Sovereign Order
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Join Global 2000 CIOs, CISOs, and General Counsels who deploy generative AI at 4x velocity without ever compromising enterprise data.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={onBriefingClick}
              className="px-7 py-3.5 rounded-xl font-bold text-xs font-mono text-white bg-emerald-600 hover:bg-emerald-700 transition shadow-sm text-center whitespace-nowrap active:scale-95 cursor-pointer"
            >
              Schedule CXO Briefing
            </button>
            <button
              onClick={(e) => handleNav(e, 'detail-governed-run')}
              className="px-6 py-3.5 rounded-xl font-semibold text-xs text-slate-800 hover:text-slate-950 bg-white border border-slate-300 text-center transition shadow-xs hover:bg-slate-50 cursor-pointer"
            >
              Walk Through a Governed Run
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Site Map (Containing all Navbar Destinations) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-14">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shadow-xs">
                <div className="w-4 h-4 rounded-sm border border-emerald-600 rotate-45 transform bg-emerald-600/20" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-slate-900 font-sans tracking-tight">
                  Negentrophi
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                  NXπ
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              <span className="text-slate-900 font-bold">Negentropy</span> (/nɛɡˈɛntrəpi/): The physical creation of order out of chaos. Negentrophi engineers NXπ—the independent, self-hosted control plane for governed enterprise AI agents.
            </p>

            <div className="font-mono text-[11px] text-slate-500 font-semibold space-y-1">
              <div>OPERATING ENCLAVES:</div>
              <div className="text-slate-700">ZURICH • FRANKFURT • NEW YORK • TOKYO • SINGAPORE</div>
            </div>
          </div>

          {/* Col 1: Platform & Architecture (from Navbar) */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Platform
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-control-plane')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  What NXπ Is
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-governed-run')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  10-Stage Governed Run
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-architecture')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  6 Architectural Moats
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-engineering')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  Engineering Facts
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Regulated Industries (from Navbar) */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Industries
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  Banking & Capital Markets
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  Healthcare & Life Sciences
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  Insurance & Actuarial
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  Sovereign & Public Sector
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  Telecom & Critical Infra
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Role Perspectives (from Navbar) */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Perspectives
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  CISOs & Architects
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  Enterprise Buyers
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  Platform Developers
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="hover:text-emerald-700 transition cursor-pointer text-left">
                  General Counsel & EU AI Act
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Executive Briefings */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Engagement
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onBriefingClick} className="hover:text-emerald-700 transition text-left cursor-pointer font-semibold text-slate-900">
                  Schedule CXO Briefing
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="hover:text-emerald-700 transition text-left cursor-pointer">
                  Request CISO Threat Model
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="hover:text-emerald-700 transition text-left cursor-pointer">
                  Legal Counsel Dossier
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="hover:text-emerald-700 transition text-left cursor-pointer">
                  Bare-Metal Enclave Specs
                </button>
              </li>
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
