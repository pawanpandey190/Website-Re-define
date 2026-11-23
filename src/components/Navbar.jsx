import React, { useState } from 'react';
import { Shield, Lock, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar({ onBriefingClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Platform', href: '#detail-control-plane' },
    { label: 'Governed Run', href: '#detail-governed-run' },
    { label: 'Architecture', href: '#detail-architecture' },
    { label: 'Facts', href: '#detail-engineering' },
    { label: 'Industries', href: '#detail-industries' },
    { label: 'Perspectives', href: '#detail-perspectives' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3.5">
          <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shadow-xs">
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
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-700">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-emerald-700 transition-colors py-1 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 group-hover:w-full transition-all duration-200"></span>
            </a>
          ))}
        </div>

        {/* Executive Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onBriefingClick}
            className="px-4 py-2.5 rounded-lg text-xs font-bold text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 transition-all shadow-xs"
          >
            Executive Dossier
          </button>

          <button
            onClick={onBriefingClick}
            className="px-4 py-2.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-sm flex items-center gap-1.5 active:scale-95"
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
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-semibold text-slate-800 hover:text-emerald-700 py-1"
              >
                {link.label}
              </a>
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
                onBriefingClick();
              }}
              className="w-full py-2 rounded-lg text-xs font-semibold text-slate-700 border border-slate-300 bg-white"
            >
              Request Executive Dossier
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
