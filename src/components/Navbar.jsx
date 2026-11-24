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
        
        {/* Brand Logo: NXπ powered by Negentrophi */}
        <div className="flex items-center gap-3.5">
          <button 
            onClick={onNavigateHome}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
            aria-label="NXπ home"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center p-1.5 shadow-xs group-hover:border-slate-400 group-hover:bg-white transition-all">
              <img 
                src="/logo.png" 
                alt="Negentrophi logo" 
                className="w-full h-full object-contain"
              />
            </div>

            <div className="flex flex-col leading-none">
              <div className="flex items-baseline gap-2">
                <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-slate-900 font-sans">
                  NX<span className="italic font-normal">π</span>
                </span>
                <span className="text-xs font-medium text-slate-500 tracking-wide">
                  powered by <strong className="font-semibold text-slate-900">Negentrophi</strong>
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 tracking-wider uppercase font-semibold mt-0.5">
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
