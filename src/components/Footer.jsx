import React from 'react';
import { ArrowUp, ArrowRight } from 'lucide-react';

/*
 * Synchronized Executive Footer (100% Unified Palette & Typography)
 * 
 * Uses the exact color combination of the Sovereign Control Plane section:
 * - Canvas Background: bg-white (pure white) with border-slate-200
 * - Primary Headline: text-slate-900 font-black
 * - Secondary Headline Accent: text-slate-500 font-extrabold
 * - Body Copy: text-slate-600 font-normal leading-relaxed
 * - Brand Accent: text-emerald-700 font-bold
 * - Cards & Tiles: bg-slate-50/80 border border-slate-200 hover:border-emerald-500 hover:bg-white
 * - Buttons & Actions: text-slate-900 hover:text-emerald-700 / bg-slate-900 text-white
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
    <footer className="w-full bg-white border-t border-slate-200 text-slate-600 text-sm font-sans relative overflow-hidden">
      
      {/* ═══════════════════════════════════════════════════════════
          1. PRE-FOOTER EDITORIAL CALL TO ACTION
          Matches "An independent control plane. Not another agent builder."
          ═══════════════════════════════════════════════════════════ */}
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 pt-20 sm:pt-28 pb-16 border-b border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* Left: Synchronized 2-tone Headline */}
          <div className="lg:col-span-7 space-y-3">
            <h3 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 tracking-[-0.03em] leading-[1.12]">
              Govern your entire AI workforce.{' '}
              <span className="text-slate-500 font-extrabold block sm:inline">
                With mathematical certainty.
              </span>
            </h3>
          </div>

          {/* Right: Architectural Column with Clean Vertical Divider */}
          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-slate-200 space-y-5">
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Autonomous enterprise agents under customer-held cryptographic keys.
            </p>
            <p className="text-base sm:text-lg text-slate-900 font-semibold leading-relaxed">
              NXπ sits above all models: <span className="text-emerald-700 font-bold">self-hosted</span>, <span className="text-emerald-700 font-bold">provider-neutral</span>, and open by protocol.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={onBriefingClick}
                className="px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Schedule CXO Briefing</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={(e) => handleNav(e, 'detail-control-plane')}
                className="px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-slate-900 bg-slate-50/80 hover:bg-white border border-slate-200 hover:border-emerald-500 transition-all cursor-pointer text-center"
              >
                Explore Architecture
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          2. UNIFIED 5-COLUMN DIRECTORY
          Clean typography hierarchy & consistent contrast
          ═══════════════════════════════════════════════════════════ */}
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 py-16 sm:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 lg:gap-8">
          
          {/* Column 1 & 2: Brand Identity */}
          <div className="col-span-2 space-y-4 pr-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center p-1.5 shadow-xs">
                <img 
                  src="/logo.png" 
                  alt="Negentrophi logo" 
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-black tracking-tight text-slate-900 font-sans">
                  NX<span className="italic font-normal">π</span>
                </span>
                <span className="text-xs font-medium text-slate-500 tracking-wide">
                  powered by <strong className="font-semibold text-slate-900">Negentrophi</strong>
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm font-normal">
              The independent, self-hosted sovereign control plane for governed enterprise AI agents. Engineered for organizations with zero tolerance for model data egress or regulatory liability.
            </p>

            <div className="pt-2 text-xs font-mono font-semibold text-slate-500">
              Customer-Held Keys • Zero Egress • Air-Gap Ready
            </div>
          </div>

          {/* Column 3: Platform */}
          <div className="space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Platform
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-control-plane')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  What NXπ Is
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-governed-run')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  10-Stage Governed Run
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-architecture')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  6 Architectural Moats
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-engineering')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Engineering Facts
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-control-plane')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Model Providers (11 / 63)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Industries */}
          <div className="space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Industries
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Banking & Capital Markets
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Healthcare & Life Sciences
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Insurance & Actuarial
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Sovereign & Public Sector
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Telecom & Infrastructure
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Perspectives */}
          <div className="space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Perspectives
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  CISOs & Security Architects
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Enterprise Buyers & CXOs
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  AI Platform Developers
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  General Counsel & Legal
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  EU AI Act Art. 14 Dossier
                </button>
              </li>
            </ul>
          </div>

          {/* Column 6: Engagement */}
          <div className="space-y-4">
            <div className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider">
              Engagement
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button onClick={onBriefingClick} className="text-emerald-700 hover:text-emerald-800 font-bold transition-colors cursor-pointer text-left block">
                  Schedule CXO Briefing →
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Request CISO Threat Model
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Legal Counsel Dossier
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Enclave Architecture Specs
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-briefing')} className="text-slate-600 hover:text-emerald-700 transition-colors cursor-pointer text-left block font-medium">
                  Book Technical Evaluation
                </button>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          3. BOTTOM LEGAL & METADATA BAR
          Synchronized border-slate-200 and text-slate-500
          ═══════════════════════════════════════════════════════════ */}
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 py-8 border-t border-slate-200">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          
          <div>
            © {new Date().getFullYear()} Negentrophi Inc. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-6 font-sans text-xs">
            <span className="hover:text-slate-900 cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-slate-900 cursor-pointer transition">Terms of Service</span>
            <span className="hover:text-slate-900 cursor-pointer transition">Security & Trust</span>
            <span className="hover:text-slate-900 cursor-pointer transition">Responsible Disclosure</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 font-mono text-xs font-bold text-slate-700 hover:text-emerald-700 transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

        </div>
      </div>

    </footer>
  );
}
