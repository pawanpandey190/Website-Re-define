import React from 'react';
import { ArrowUp, ArrowRight } from 'lucide-react';

/*
 * Anthropic-Style Minimalist Editorial Footer
 * 
 * Aesthetic Characteristics (Anthropic Design Language):
 * - Warm, tactile off-white canvas (#faf9f5 / #f6f5f0)
 * - Understated, editorial typography (refined hierarchy, generous whitespace)
 * - Zero noisy badges, zero cartoonish icons, zero heavy bubble cards
 * - Crisp hairlines (#e6e4dc)
 * - Clean multi-column directory with pure typographic links
 * - Minimal, elegant CTA and legal bar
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
    <footer className="w-full bg-[#faf9f5] border-t border-[#e8e6df] text-[#6e6d69] text-sm font-sans">
      
      {/* ═══════════════════════════════════════════════════════════
          1. ANTHROPIC-STYLE EDITORIAL PRE-FOOTER CTA
          Restrained, confident, literary presentation
          ═══════════════════════════════════════════════════════════ */}
      <div className="max-w-[88rem] mx-auto px-6 sm:px-12 lg:px-16 pt-20 sm:pt-28 pb-16 border-b border-[#e8e6df]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          
          <div className="max-w-2xl space-y-4">
            <span className="text-xs font-mono font-medium tracking-wider text-[#8c8b85] uppercase">
              ENTERPRISE AGENT GOVERNANCE
            </span>
            
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#141413] leading-[1.12]">
              Govern your entire AI workforce with mathematical certainty.
            </h3>

            <p className="text-base text-[#6e6d69] leading-relaxed font-normal pt-1">
              Independent, self-hosted control plane for autonomous enterprise agents under customer-held cryptographic keys.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              onClick={onBriefingClick}
              className="px-6 py-3.5 rounded-full text-sm font-medium text-white bg-[#141413] hover:bg-[#2b2a27] transition-all shadow-xs cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Schedule CXO Briefing</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={(e) => handleNav(e, 'detail-control-plane')}
              className="px-6 py-3.5 rounded-full text-sm font-medium text-[#141413] border border-[#d6d4cd] hover:border-[#141413] bg-transparent hover:bg-white transition-all cursor-pointer text-center"
            >
              Explore Architecture
            </button>
          </div>

        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          2. ANTHROPIC-STYLE 5-COLUMN NAVIGATION DIRECTORY
          Clean, unadorned typographic link structure
          ═══════════════════════════════════════════════════════════ */}
      <div className="max-w-[88rem] mx-auto px-6 sm:px-12 lg:px-16 py-16 sm:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 lg:gap-8">
          
          {/* Column 1 & 2: Brand Identity */}
          <div className="col-span-2 space-y-4 pr-6">
            <div className="flex items-center gap-2.5">
              <span className="text-lg font-bold tracking-tight text-[#141413]">
                Negentrophi
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-medium rounded bg-[#eeece6] text-[#4d4c47]">
                NXπ
              </span>
            </div>

            <p className="text-xs text-[#8c8b85] leading-relaxed max-w-sm">
              The independent, self-hosted sovereign control plane for governed enterprise AI agents. Engineered for organizations with zero tolerance for model data egress or regulatory liability.
            </p>

            <div className="pt-2 text-xs font-mono text-[#8c8b85]">
              Customer-Held Keys • Zero Egress • Air-Gap Ready
            </div>
          </div>

          {/* Column 3: Platform */}
          <div className="space-y-4">
            <div className="text-xs font-mono font-medium text-[#141413] uppercase tracking-wider">
              Platform
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-control-plane')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  What NXπ Is
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-governed-run')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  10-Stage Governed Run
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-architecture')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  6 Architectural Moats
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-engineering')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Engineering Facts
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-control-plane')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Model Providers (11 / 63)
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Industries */}
          <div className="space-y-4">
            <div className="text-xs font-mono font-medium text-[#141413] uppercase tracking-wider">
              Industries
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Banking & Capital Markets
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Healthcare & Life Sciences
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Insurance & Actuarial
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Sovereign & Public Sector
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-industries')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Telecom & Infrastructure
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Perspectives */}
          <div className="space-y-4">
            <div className="text-xs font-mono font-medium text-[#141413] uppercase tracking-wider">
              Perspectives
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  CISOs & Security Architects
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Enterprise Buyers & CXOs
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  AI Platform Developers
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  General Counsel & Legal
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-perspectives')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  EU AI Act Art. 14 Dossier
                </button>
              </li>
            </ul>
          </div>

          {/* Column 6: Engagement */}
          <div className="space-y-4">
            <div className="text-xs font-mono font-medium text-[#141413] uppercase tracking-wider">
              Engagement
            </div>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={onBriefingClick} className="text-[#141413] hover:text-emerald-700 font-medium transition-colors cursor-pointer text-left block">
                  Schedule CXO Briefing →
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Request CISO Threat Model
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Legal Counsel Dossier
                </button>
              </li>
              <li>
                <button onClick={onBriefingClick} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Enclave Architecture Specs
                </button>
              </li>
              <li>
                <button onClick={(e) => handleNav(e, 'detail-briefing')} className="text-[#6e6d69] hover:text-[#141413] transition-colors cursor-pointer text-left block">
                  Book Technical Evaluation
                </button>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          3. BOTTOM LEGAL & METADATA BAR
          Refined, hairline-divided Anthropic footer baseline
          ═══════════════════════════════════════════════════════════ */}
      <div className="max-w-[88rem] mx-auto px-6 sm:px-12 lg:px-16 py-8 border-t border-[#e8e6df]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8c8b85]">
          
          <div>
            © {new Date().getFullYear()} Negentrophi Inc. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <span className="hover:text-[#141413] cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-[#141413] cursor-pointer transition">Terms of Service</span>
            <span className="hover:text-[#141413] cursor-pointer transition">Security & Trust</span>
            <span className="hover:text-[#141413] cursor-pointer transition">Responsible Disclosure</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-[#141413] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>

        </div>
      </div>

    </footer>
  );
}
