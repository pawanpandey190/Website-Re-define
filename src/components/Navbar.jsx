import React from 'react';
import { Lock } from 'lucide-react';

/*
 * Minimalist Executive Navbar
 * Contains ONLY:
 * 1. Negentrophi Brand (Logo + Identity)
 * 2. Schedule CXO Briefing Button
 * All other navigation links live in the footer.
 */
export default function Navbar({ onNavigateHome, onBriefingClick }) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <nav className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 h-20 flex items-center justify-between">
        
        {/* Brand Logo: Negentrophi */}
        <div className="flex items-center gap-3.5">
          <button 
            onClick={onNavigateHome}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shadow-xs group-hover:border-emerald-400 transition-colors">
              <div className="relative w-5 h-5">
                <div className="absolute inset-0 rounded-sm border border-emerald-600 rotate-45 transform"></div>
                <div className="absolute inset-1 rounded-sm border border-teal-500 rotate-12 transform"></div>
                <div className="absolute inset-2 bg-emerald-600 rounded-full"></div>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 font-sans">
                  Negentrophi
                </span>
                <span className="px-1.5 py-0.5 text-[11px] font-mono font-bold uppercase rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                  NXπ
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase -mt-0.5 font-semibold">
                Order in AI Chaos
              </span>
            </div>
          </button>
        </div>

        {/* Schedule CXO Briefing Action */}
        <div>
          <button
            onClick={onBriefingClick}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-sm flex items-center gap-1.5 active:scale-95 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-white" />
            <span>Schedule CXO Briefing</span>
          </button>
        </div>

      </nav>
    </header>
  );
}
