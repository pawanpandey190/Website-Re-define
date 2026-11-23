import React from 'react';
import { 
  Shield, Lock, ArrowRight, ArrowUp, CheckCircle2, 
  Cpu, Scale, FileText, ExternalLink 
} from 'lucide-react';

/*
 * World-Class Executive Footer (Bright Executive Theme - 100% High Contrast)
 * 
 * Redesigned for Palantir-level prestige:
 * - Removed all ticker boxes, dictionary definitions, and cluster boxes
 * - Pristine architectural layout with generous whitespace
 * - 4 clean, structured navigation columns
 * - Monumental "NEGENTROPHI" watermark signature
 * - Clean legal bar with "Back to top" navigation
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
    <footer className="w-full bg-[#ffffff] border-t border-slate-200 text-slate-700 text-xs font-sans relative overflow-hidden">
      
      {/* ═══════════════════════════════════════════════════════════
          1. PRE-FOOTER EXECUTIVE SHOWCASE
          Clean, authoritative, high-contrast Palantir aesthetic
          ═══════════════════════════════════════════════════════════ */}
      <div className="max-w-[94rem] mx-auto px-6 sm:px-10 lg:px-14 pt-20 sm:pt-28 pb-16 border-b border-slate-200/80">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          
          {/* Left Text Block */}
          <div className="max-w-3xl space-y-4">
            <span className="text-[11px] font-mono font-bold tracking-widest text-emerald-800 uppercase block">
              ENTERPRISE AI GOVERNANCE & SOVEREIGNTY
            </span>

            <h3 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-[-0.03em] leading-[1.08]">
              Govern, orchestrate, and audit <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900">
                your entire AI workforce.
              </span>
            </h3>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-2xl pt-2">
              Deploy autonomous agents into production with mathematical policy enforcement, strict separation of duties, and courtroom-ready auditability under your own keys.
            </p>
          </div>

          {/* Right Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <button
              onClick={onBriefingClick}
              className="px-8 py-4 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md shadow-emerald-900/10 flex items-center justify-center gap-2.5 active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <Lock className="w-4 h-4 text-emerald-100" />
              <span>Schedule CXO Briefing</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={(e) => handleNav(e, 'detail-control-plane')}
              className="px-8 py-4 rounded-xl font-bold text-sm text-slate-800 hover:text-slate-950 bg-slate-50 hover:bg-white border-2 border-slate-200 hover:border-slate-300 transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Explore Architecture</span>
            </button>
          </div>

        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          2. MAIN ARCHITECTURAL SITE MAP (5 Columns)
          ═══════════════════════════════════════════════════════════ */}
      <div className="max-w-[94rem] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Column 1: Brand & Sovereign Identity (Spans 4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Brand Logo & Name */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shadow-xs">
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
                <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase font-semibold block -mt-0.5">
                  Order in AI Chaos
                </span>
              </div>
            </div>

            {/* Core Mission Statement */}
            <p className="text-sm text-slate-600 leading-relaxed max-w-sm font-normal">
              NXπ is the independent, self-hosted sovereign control plane for governed enterprise AI agents. Engineered for organizations with zero tolerance for data egress or regulatory liability.
            </p>

            {/* Sovereign Architectural Assurances */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>100% Customer-Held Cryptographic Keys</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero Model Data Egress Guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Deterministic Replay for Statutory Compliance</span>
              </div>
            </div>

          </div>

          {/* Column 2: Platform Architecture (Spans 2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-200">
              <Cpu className="w-3.5 h-3.5 text-emerald-700" />
              <span>Platform</span>
            </div>
            <ul className="space-y-3 text-xs">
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
                  Engineering Facts
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-control-plane')} className="hover:text-emerald-700 text-slate-600 font-medium transition cursor-pointer text-left block">
                  Model Independence (11 / 63)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Regulated Industries (Spans 2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-200">
              <Scale className="w-3.5 h-3.5 text-emerald-700" />
              <span>Industries</span>
            </div>
            <ul className="space-y-3 text-xs">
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

          {/* Column 4: Role Perspectives (Spans 2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-200">
              <FileText className="w-3.5 h-3.5 text-emerald-700" />
              <span>Perspectives</span>
            </div>
            <ul className="space-y-3 text-xs">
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

          {/* Column 5: Enterprise Engagement (Spans 2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-slate-200">
              <Lock className="w-3.5 h-3.5 text-emerald-700" />
              <span>Engagement</span>
            </div>
            <ul className="space-y-3 text-xs">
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
      </div>

      {/* ═══════════════════════════════════════════════════════════
          3. MONUMENTAL WATERMARK SIGNATURE (Palantir/Linear Style)
          Architectural typography spanning the full width
          ═══════════════════════════════════════════════════════════ */}
      <div className="w-full select-none pointer-events-none overflow-hidden px-4">
        <div className="text-center font-black tracking-[-0.04em] text-slate-100 text-[11vw] leading-none whitespace-nowrap">
          NEGENTROPHI
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          4. BOTTOM JURISDICTIONAL & LEGAL ROW
          ═══════════════════════════════════════════════════════════ */}
      <div className="max-w-[94rem] mx-auto px-6 sm:px-10 lg:px-14 py-8 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] font-mono text-slate-500">
          
          {/* Copyright */}
          <div>
            © {new Date().getFullYear()} Negentrophi Inc. All rights reserved. <br className="sm:hidden" />
            <span className="text-slate-700 font-semibold">NXπ™ is a registered trademark.</span>
          </div>

          {/* Legal / Policy Links */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-sans">
            <span className="hover:text-slate-900 cursor-pointer transition">Security Register</span>
            <span className="hover:text-slate-900 cursor-pointer transition">Confidentiality</span>
            <span className="hover:text-slate-900 cursor-pointer transition">Responsible Disclosure</span>
            <span className="hover:text-slate-900 cursor-pointer transition">EU AI Act Conformity</span>
          </div>

          {/* Smooth Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 hover:text-emerald-700 bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl border border-slate-200 transition shadow-xs cursor-pointer group"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>
      </div>

    </footer>
  );
}
