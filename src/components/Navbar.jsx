import React, { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';

/*
 * Minimalist Executive Navbar — Stationary & Submerged Over Video
 * 
 * - Fixed & stationary at the top of the viewport
 * - When at the top of the homepage:
 *     - Submerged directly into the video hero section (transparent background)
 *     - The rest of the navbar space allows the video to show through completely
 *     - Crisp, luminous high-contrast white & slate typography for "NXπ powered by Negentrophi"
 *     - Specially color-tuned "Schedule CXO Briefing" executive button (emerald jewel radiance)
 *     - pointer-events-none on header space so clicks on empty space reach the video
 * - When scrolled past the video or on detail pages:
 *     - Transitions smoothly to clean white executive bar with slate-900 typography
 */
export default function Navbar({ currentView = 'home', onNavigateHome, onBriefingClick }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Submerged state: active on homepage when user is at the top of the video
  const isSubmerged = currentView === 'home' && !isScrolled;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 w-full pointer-events-none transition-all duration-300 ${
        isSubmerged 
          ? 'bg-gradient-to-b from-black/85 via-black/40 to-transparent border-b border-white/5' 
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs'
      }`}
    >
      <nav className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 h-20 flex items-center justify-between">
        
        {/* Brand Logo: NXπ powered by Negentrophi */}
        <div className="flex items-center gap-3.5 pointer-events-auto">
          <button 
            onClick={onNavigateHome}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
            aria-label="NXπ home"
          >
            <img 
              src="/logo.png" 
              alt="Negentrophi logo" 
              className={`h-9 sm:h-10 w-auto object-contain transition-transform group-hover:scale-105 ${
                isSubmerged ? 'drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]' : ''
              }`}
            />

            <div className="flex flex-col leading-none">
              <div className="flex items-baseline gap-2">
                <span className={`font-extrabold text-xl sm:text-2xl tracking-tight font-sans transition-colors ${
                  isSubmerged ? 'text-white drop-shadow-sm' : 'text-slate-900'
                }`}>
                  NX<span className={`italic font-normal ${isSubmerged ? 'text-emerald-400' : 'text-slate-900'}`}>π</span>
                </span>
                <span className={`text-xs font-medium tracking-wide transition-colors ${
                  isSubmerged ? 'text-slate-200 drop-shadow-sm' : 'text-slate-500'
                }`}>
                  powered by <strong className={`font-semibold ${isSubmerged ? 'text-white' : 'text-slate-900'}`}>Negentrophi</strong>
                </span>
              </div>
              <span className="text-[10px] font-mono tracking-wider uppercase font-semibold mt-0.5 text-slate-400">
                Order in AI Chaos
              </span>
            </div>
          </button>
        </div>

        {/* Schedule CXO Briefing Action — Fine-tuned Executive Color Palette */}
        <div className="pointer-events-auto">
          <button
            onClick={onBriefingClick}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 group ${
              isSubmerged
                ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-[0_0_24px_rgba(52,211,153,0.45)] border border-emerald-200/80 hover:shadow-[0_0_30px_rgba(52,211,153,0.6)]'
                : 'bg-slate-900 hover:bg-slate-800 text-white shadow-sm border border-slate-800 hover:border-slate-700'
            }`}
          >
            <Lock className={`w-3.5 h-3.5 transition-transform group-hover:scale-110 ${
              isSubmerged ? 'text-slate-950' : 'text-emerald-400'
            }`} />
            <span className="tracking-tight">Schedule CXO Briefing</span>
          </button>
        </div>

      </nav>
    </header>
  );
}
