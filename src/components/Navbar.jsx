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
 *     - Monochrome black & grey executive "Schedule CXO Briefing" button
 *     - pointer-events-none on header space so clicks on empty space reach the video
 * - When scrolled past the video or on detail pages:
 *     - Transitions smoothly to clean white executive bar with slate-900 typography
 */
export default function Navbar({
  currentView = 'home',
  onNavigateHome,
  onNavigateWhereToStart,
  onBriefingClick
}) {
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
                  NX<span className="italic font-normal">π</span>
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

        {/* Navigation Actions — Monochrome Black & Grey Executive Palette */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onNavigateWhereToStart}
            className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer active:scale-95 whitespace-nowrap ${
              currentView === 'where-to-start'
                ? 'bg-slate-900 text-white border border-slate-900 shadow-sm'
                : isSubmerged
                ? 'bg-black/45 hover:bg-black/75 text-white border border-white/35 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.35)]'
                : 'bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 shadow-xs'
            }`}
          >
            Where to Start
          </button>

          <button
            onClick={onBriefingClick}
            className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer active:scale-95 group whitespace-nowrap ${
              isSubmerged
                ? 'bg-white hover:bg-slate-100 text-slate-950 shadow-[0_4px_20px_rgba(0,0,0,0.5)] border border-white/90'
                : 'bg-slate-900 hover:bg-black text-white shadow-sm border border-slate-800'
            }`}
          >
            <Lock className={`w-3.5 h-3.5 transition-transform group-hover:scale-110 ${
              isSubmerged ? 'text-slate-950' : 'text-slate-400 group-hover:text-white'
            }`} />
            <span className="tracking-tight">Schedule CXO Briefing</span>
          </button>
        </div>

      </nav>
    </header>
  );
}
