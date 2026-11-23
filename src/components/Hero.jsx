import React, { useState, useEffect } from 'react';
import HeroBackgroundCanvas from './HeroBackgroundCanvas';

export default function Hero() {
  // Verbs that rotate one by one while "every AI system in your enterprise" remains constant
  const verbs = [
    {
      word: 'Govern',
      gradient: 'from-emerald-700 via-emerald-600 to-teal-700'
    },
    {
      word: 'Orchestrate',
      gradient: 'from-blue-700 via-blue-600 to-indigo-700'
    },
    {
      word: 'Audit',
      gradient: 'from-teal-700 via-emerald-700 to-slate-900'
    }
  ];

  const [currentVerbIndex, setCurrentVerbIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Automatic one-by-one rotation of Govern -> Orchestrate -> Audit
  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentVerbIndex((prev) => (prev + 1) % verbs.length);
        setIsAnimating(false);
      }, 350); // 350ms smooth transition
    }, 2800); // 2.8s per word

    return () => clearInterval(timer);
  }, [verbs.length]);

  const activeVerb = verbs[currentVerbIndex];

  return (
    <section className="relative min-h-[85vh] sm:min-h-[88vh] flex items-center justify-center py-20 overflow-hidden bg-[#f8fafc] text-slate-900 border-b border-slate-200">
      {/* 
        Sovereign Governance Background Animation (Bright Theme):
        - Blueprint Grid & Concentric Geofence Boundary Rings (EU, US, Swiss Residency)
        - 0-2s: Complexity (Disconnected floating lines)
        - 2-4s: Connections (Network connects, fine orange light travels)
        - 4-7s: Transformation (Aligns into sovereign architectural grid)
        - 7-10s: Sovereign Order (Interconnected citadel with warm orange core glow)
      */}
      <HeroBackgroundCanvas />

      {/* Foreground Minimal, High-Impact Executive Headline */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Main Dynamic Headline */}
        {/* "Every AI system in your enterprise" is CONSTANT. "Govern", "Orchestrate", and "Audit" come one by one. */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-slate-900 tracking-tight leading-[1.12] max-w-5xl mx-auto select-none">
          {/* Dynamic rotating verb (comes one by one) */}
          <span className="inline-block relative overflow-hidden align-baseline">
            <span
              className={`inline-block transition-all duration-300 ease-out transform ${
                isAnimating
                  ? '-translate-y-6 opacity-0 scale-95'
                  : 'translate-y-0 opacity-100 scale-100'
              } text-transparent bg-clip-text bg-gradient-to-r ${activeVerb.gradient}`}
            >
              {activeVerb.word}
            </span>
          </span>{' '}
          {/* Constant part: remains static and unmoving */}
          <span className="text-slate-900">
            every AI system in your enterprise.
          </span>
        </h1>

      </div>
    </section>
  );
}