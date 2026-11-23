import React from 'react';
import { 
  Shield, Lock, ArrowRight, ArrowUp, CheckCircle2, 
  Terminal, Globe2, Cpu, Scale, FileText, ExternalLink 
} from 'lucide-react';

/*
 * World-Class Executive Footer (Bright Executive Theme - 100% High Contrast)
 * 
 * Engineered for 35+ / 40+ Enterprise Decision Makers:
 * - High readability, crisp Inter typography
 * - Complete site map migrated from navbar
 * - Operational enclave status indicators
 * - Regulatory compliance badges
 * - Smooth "Back to top" navigation
 */
export default function Footer({ onBriefingClick, onNavigateSection }) {
  const handleNav = (e, sectionId) => {
    e.preventDefault();
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#f8fafc] border-t-2 border-slate-200 text-slate-700 text-xs font-sans">
      
      {/* ═══════════════════════════════════════════════════════════
          PRE-FOOTER EXECUTIVE SHOWCASE CARD (100% Bright Theme)
          ═══════════════════════════════════════════════════════════ */}
      <div className="max-w-[94rem] mx-auto px-6 sm:px-10 lg:px-14 pt-16 sm:pt-20 pb-12">
        <div className="p-8 sm:p-14 lg:p-16 rounded-3xl bg-white border-2 border-slate-200 shadow-lg relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          
          {/* Subtle Ambient Blueprint Grid Accent */}
          <div className="absolute inset-0 bg-grid-blueprint opacity-40 pointer-events-none" />

          {/* Left Text Block */}
          <div className="space-y-4 max-w-3xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-mono font-bold uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5 text-emerald-700" />
              <span>THE SOVEREIGN AGENTOPS STANDARD</span>
            </div>

            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.08]">
              Ready to govern your entire <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900">
                enterprise AI workforce?
              </span>
            </h3>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl">
              Schedule a 90-minute architecture briefing on your stack, or deploy a self-hosted sandbox instance under customer-held cryptographic keys.
            </p>
          </div>

          {/* Right Action CTAs */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3.5 w-full lg:w-auto relative z-10 shrink-0">
            <button
              onClick={onBriefingClick}
              className="px-8 py-4 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md shadow-emerald-900/10 flex items-center justify-center gap-2.5 active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <Lock className="w-4 h-4 text-emerald-100" />
              <span>Schedule CXO Briefing</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={(e) => handleNav(e, 'detail-governed-run')}
              className="px-7 py-4 rounded-xl font-bold text-sm text-slate-800 hover:text-slate-950 bg-slate-50 hover:bg-white border-2 border-slate-200 hover:border-slate-300 transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Inspect 10-Stage Run</span>
            </button>
          </div>

        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          OPERATIONAL INTEGRITY TICKER (Monospace Enclave Health)
          ═══════════════════════════════════════════════════════════ */}
      <div className="max-w-[94rem] mx-auto px-6 sm:px-10 lg:px-14 pb-12">
        <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4 font-mono text-[11px]">
          
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span className="font-bold text-slate-900">SYSTEM STATUS: ALL ENCLAVES OPERATIONAL</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-slate-500">
            <span>DATA EGRESS: <strong className="text-emerald-700">0.00 BYTES</strong></span>
            <span>API ROUTES UNDER GATE: <strong className="text-slate-900">562</strong></span>
            <span>HANDLER PERMISSION CHECKS: <strong className="text-emerald-700">0</strong></span>
            <span>KEYS: <strong className="text-slate-900">CUSTOMER-HELD EXCLUSIVE</strong></span>
          </div>

          <div className="text-emerald-800 font-bold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
            AIR-GAP ASSURED
          </div>

        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          MAIN ARCHITECTURAL SITE MAP (5 Columns)
          ═══════════════════════════════════════════════════════════ */}
      <div className="max-w-[94rem] mx-auto px-6 sm:px-10 lg:px-14 py-12 border-t border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-14">
          
          {/* Col 1 & 2: Brand, Identity & Operating Enclaves (Spans 4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Brand Logo & Name */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border-2 border-emerald-600 flex items-center justify-center shadow-xs">
                <div className="relative w-5 h-5">
                  <div className="absolute inset-0 rounded-sm border border-emerald-600 rotate-45 transform"></div>
                  <div className="absolute inset-1 rounded-sm border border-teal-500 rotate-12 transform"></div>
                  <div className="absolute inset-2 bg-emerald-600 rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-xl text-slate-900 font-sans tracking-tight">
                    Negentrophi
                  </span>
                  <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                    NXπ
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase font-semibold block">
                  The Sovereign AI Control Plane
                </span>
              </div>
            </div>

            {/* Negentropy Definition */}
            <p className="text-xs text-slate-600 leading-relaxed max-w-sm font-normal">
              <strong className="text-slate-900 font-semibold">Negentropy</strong> (/nɛɡˈɛntrəpi/): The physical creation of order out of chaos. Negentrophi engineers NXπ—the independent, self-hosted control plane for governed enterprise AI agents.
            </p>

            {/* Global Enclave Infrastructure */}
            <div className="space-y-2 pt-2">
              <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Globe2 className="w-3.5 h-3.5 text-slate-500" />
                <span>OPERATING JURISDICTIONS & CLUSTERS:</span>
              </div>
              <div className="p-3.5 rounded-xl bg-white border border-slate-200 font-mono text-[11px] text-slate-700 leading-relaxed">
                Zurich (CH) • Frankfurt (DE) • New York (US) • Tokyo (JP) • Singapore (SG) • On-Premise Air-Gap
              </div>
            </div>

          </div>

          {/* Col 3: Platform Architecture (Spans 2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-200">
              <Cpu className="w-3.5 h-3.5 text-emerald-700" />
              <span>Platform</span>
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-control-plane')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  What NXπ Is
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-governed-run')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  10-Stage Governed Run
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-architecture')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  6 Architectural Moats
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-engineering')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Verified Engineering Facts
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-control-plane')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Model Independence (11 / 63)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Regulated Industries (Spans 2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-200">
              <Scale className="w-3.5 h-3.5 text-emerald-700" />
              <span>Industries</span>
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Banking & Capital Markets
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Healthcare & Life Sciences
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Insurance & Actuarial
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Sovereign & Public Sector
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Telecom & Critical Infra
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Executive Perspectives (Spans 2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-200">
              <FileText className="w-3.5 h-3.5 text-emerald-700" />
              <span>Perspectives</span>
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  CISOs & Security Architects
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Enterprise Buyers & CXOs
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  AI Platform Developers
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  General Counsel & Legal
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  EU AI Act Art. 14 Dossier
                </button>
              </li>
            </ul>
          </div>

          {/* Col 6: Enterprise Engagement & Briefing (Spans 2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-200">
              <Lock className="w-3.5 h-3.5 text-emerald-700" />
              <span>Engagement</span>
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={onBriefingClick} className="font-bold text-emerald-800 hover:text-emerald-950 transition cursor-pointer text-left block">
                  Schedule CXO Briefing →
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Request CISO Threat Model
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Legal Counsel Dossier
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Bare-Metal Cluster Specs
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-briefing')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Book Sandbox Evaluation
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* ═══════════════════════════════════════════════════════════
            BOTTOM JURISDICTIONAL, COMPLIANCE & RETURN ROW
            ═══════════════════════════════════════════════════════════ */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-[11px] font-mono text-slate-500">
          
          {/* Copyright */}
          <div>
            © {new Date().getFullYear()} Negentrophi Inc. All rights reserved. <br className="sm:hidden" />
            <span className="text-slate-700 font-semibold">NXπ™ is a registered trademark of Negentrophi.</span>
          </div>

          {/* Compliance Assurance Badges */}
          <div className="flex flex-wrap items-center gap-4 text-[10px]">
            <span className="flex items-center gap-1 text-slate-700 font-semibold">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              EU AI ACT ART. 14
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-700 font-semibold">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              FINRA / SEC REG FD
            </span>
            <span>•</span>
            <span className="flex items-center gap-1 text-slate-700 font-semibold">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              POSTGRESQL RLS
            </span>
            <span>•</span>
            <span className="text-emerald-800 font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
              WORM HMAC LEDGER
            </span>
          </div>

          {/* Smooth Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-emerald-700 bg-white hover:bg-slate-100 px-3.5 py-1.5 rounded-xl border border-slate-200 transition shadow-xs cursor-pointer group"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>

      </div>

    </footer>
  );
}
