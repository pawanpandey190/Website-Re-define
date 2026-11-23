import React, { useState } from 'react';
import { Shield, Lock, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar({ currentView, onNavigateHome, onNavigateSection, onBriefingClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Platform', section: 'detail-control-plane' },
    { label: 'Governed Run', section: 'detail-governed-run' },
    { label: 'Architecture', section: 'detail-architecture' },
    { label: 'Facts', section: 'detail-engineering' },
    { label: 'Industries', section: 'detail-industries' },
    { label: 'Perspectives', section: 'detail-perspectives' },
  ];

  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();
    if (onNavigateSection) {
      onNavigateSection(sectionId);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo: Always returns to Homepage */}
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

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-700">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={(e) => handleLinkClick(e, link.section)}
              className="hover:text-emerald-700 transition-colors py-1 relative group cursor-pointer focus:outline-none"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-200"></span>
            </button>
          ))}
        </div>

        {/* Executive Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => onNavigateSection('detail-control-plane')}
            className="px-4 py-2.5 rounded-lg text-xs font-bold text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 transition-all shadow-xs cursor-pointer"
          >
            Explore Platform
          </button>

          <button
            onClick={onBriefingClick}
            className="px-4 py-2.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-sm flex items-center gap-1.5 active:scale-95 cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-white" />
            <span>Schedule CXO Briefing</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-6 py-5 space-y-4 shadow-lg">
          <div className="space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleLinkClick(e, link.section);
                }}
                className="block w-full text-left text-sm font-semibold text-slate-800 hover:text-emerald-700 py-1"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBriefingClick();
              }}
              className="w-full py-2.5 rounded-lg text-xs font-bold text-white bg-slate-900 shadow-md"
            >
              Schedule CXO Briefing
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateSection('detail-control-plane');
              }}
              className="w-full py-2 rounded-lg text-xs font-semibold text-slate-700 border border-slate-300 bg-white"
            >
              Explore Full Platform
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
