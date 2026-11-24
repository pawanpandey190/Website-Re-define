import React, { useEffect } from 'react';
import { ArrowLeft, Lock, ArrowUp } from 'lucide-react';
import DetailSections from '../components/DetailSections';

/*
 * PlatformDetailPage — Dedicated Detail Page
 * 
 * Opened when user clicks "Explore Full Architecture" or any pillar on the homepage.
 * Provides complete deep-dive documentation:
 * 1. Control Plane Architecture & Comparison
 * 2. 10-Stage Deterministic Governed Run (interactive stepper & telemetry)
 * 3. 6 Architectural Moats (RLS, Separation of Duties, etc.)
 * 4. Verified Engineering Benchmarks (562 routes, 164 ADRs, 40K+ tests)
 * 5. Regulated Industry Blueprints (Banking, Insurance, Health, Gov, Telecom)
 * 6. Role Perspectives (CISO, Buyers, Developers, Legal)
 * 7. Executive Consultation & Sandbox Booking
 */
export default function PlatformDetailPage({ initialSectionId, onBackHome, onBriefingClick }) {
  
  // Auto-scroll to target section on load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (initialSectionId) {
      setTimeout(() => {
        const targetElement = document.getElementById(initialSectionId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }
  }, [initialSectionId]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      
      {/* Detail Page Top Navigation Bar */}
      <header className="sticky top-20 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md py-3.5 shadow-xs">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 flex items-center justify-between gap-4">
          
          {/* Back to Home Button */}
          <button
            onClick={onBackHome}
            className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 hover:text-emerald-700 bg-slate-100 hover:bg-emerald-50 px-3.5 py-2 rounded-xl border border-slate-300 hover:border-emerald-300 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>← Back to Negentrophi NXπ</span>
          </button>

          {/* Quick Sub-Section Jumper (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-mono font-semibold text-slate-600">
            <a href="#detail-control-plane" className="hover:text-emerald-700 transition">01. Control Plane</a>
            <a href="#detail-governed-run" className="hover:text-emerald-700 transition">02. 10-Stage Run</a>
            <a href="#detail-architecture" className="hover:text-emerald-700 transition">03. 6 Moats</a>
            <a href="#detail-engineering" className="hover:text-emerald-700 transition">04. Engineering Facts</a>
            <a href="#detail-industries" className="hover:text-emerald-700 transition">05. Industries</a>
            <a href="#detail-perspectives" className="hover:text-emerald-700 transition">06. Perspectives</a>
          </nav>

          {/* CXO Briefing CTA */}
          <button
            onClick={onBriefingClick}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition shadow-xs"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Schedule Briefing</span>
          </button>

        </div>
      </header>

      {/* Main Technical Content Sections */}
      <main>
        <DetailSections onBriefingClick={onBriefingClick} />
      </main>

      {/* Detail Page Bottom Return Bar */}
      <div className="bg-slate-50 border-t border-slate-200 py-10 px-6 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <p className="text-sm font-semibold text-slate-700">
            Finished reviewing platform specifications?
          </p>
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-mono font-bold text-white bg-slate-900 hover:bg-slate-800 transition shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </button>
        </div>
      </div>

    </div>
  );
}
