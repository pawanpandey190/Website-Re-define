import React, { useState, useEffect } from 'react';
import HeroBackgroundCanvas from './HeroBackgroundCanvas';

export default function Hero() {
  // Palantir-Style Left-Aligned Action Verbs (Govern -> Orchestrate -> Audit)
  // "every AI system in your enterprise" remains 100% constant and stationary
  const verbs = [
    {
      word: 'Govern',
      gradient: 'from-emerald-700 via-emerald-600 to-teal-800',
    },
    {
      word: 'Orchestrate',
      gradient: 'from-blue-700 via-blue-600 to-indigo-800',
    },
    {
      word: 'Audit',
      gradient: 'from-teal-700 via-emerald-700 to-slate-900',
    }
  ];

  const [currentVerbIndex, setCurrentVerbIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Automatic smooth one-by-one rotation of Govern -> Orchestrate -> Audit
  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentVerbIndex((prev) => (prev + 1) % verbs.length);
        setIsAnimating(false);
      }, 350); // 350ms transition
    }, 2800); // 2.8s per word

    return () => clearInterval(timer);
  }, [verbs.length]);

  const activeVerb = verbs[currentVerbIndex];

  return (
    <section className="relative min-h-[85vh] sm:min-h-[88vh] flex items-center py-20 sm:py-28 overflow-hidden bg-[#f8fafc] text-slate-900 border-b border-slate-200">
      {/* 
        Sovereign Governance Background Animation (Bright Theme):
        - Blueprint Grid & Concentric Geofence Boundary Rings (EU, US, Swiss Residency)
        - 0-2s: Complexity (Disconnected floating lines)
        - 2-4s: Connections (Network connects, fine orange light travels)
        - 4-7s: Transformation (Aligns into sovereign architectural grid)
        - 7-10s: Sovereign Order (Interconnected citadel with warm orange core glow)
      */}
      <HeroBackgroundCanvas />

      {/* Palantir-Style Left-Aligned Grid Container */}
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-12 lg:px-16 relative z-10 text-left">
        <div className="max-w-4xl">
          
          {/* Main Headline: Strict Left Alignment (Palantir Architecture) */}
          <h1 className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-black text-slate-900 tracking-[-0.035em] leading-[0.98] select-none text-left">
            {/* Dedicated Left-Aligned Dynamic Slot (Zero Horizontal Jitter) */}
            <span className="block h-[1.12em] overflow-hidden text-left">
              <span
                className={`block transition-all duration-300 ease-out transform ${
                  isAnimating
                    ? '-translate-y-full opacity-0'
                    : 'translate-y-0 opacity-100'
                } text-transparent bg-clip-text bg-gradient-to-r ${activeVerb.gradient} text-left`}
              >
                {activeVerb.word}
              </span>
            </span>

            {/* Constant Stationary Sentence (Rock-solid, never moves or wraps differently) */}
            <span className="block text-slate-900 mt-2 sm:mt-4 text-left">
              every AI system in your enterprise.
            </span>
          </h1>

        </div>
      </div>
    </section>
  );
}