import React, { useState } from 'react';
import { Shield, Lock, Menu, X, ArrowUpRight, Cpu } from 'lucide-react';

export default function Navbar({ onBriefingClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'The Entropy Crisis', href: '#entropy-crisis' },
    { label: 'Four Pillars of Order', href: '#pillars' },
    { label: 'Air-Gap & Sovereignty', href: '#pillars' },
    { label: 'CXO Simulator', href: '#simulator' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Trust & Governance', href: '#trust' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md">
      {/* Topmost Sovereign Telemetry Bar */}
      <div className="w-full bg-slate-900 text-white py-1.5 px-4 sm:px-8 text-[11px] font-mono flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            NXPI ENGINE v4.8 SOVEREIGN ENCLAVE
          </span>
          <span className="hidden md:inline text-slate-600">|</span>
          <span className="hidden md:inline text-slate-300">ZERO DATA EGRESS GUARANTEE</span>
          <span className="hidden lg:inline text-slate-600">|</span>
          <span className="hidden lg:inline text-slate-300">EU AI ACT & FEDRAMP COMPLIANT</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400 hidden sm:inline">TAMPER-PROOF AUDIT:</span>
          <span className="text-emerald-400 font-bold">SHA-256 PROVENANCE</span>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3.5">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shadow-md">
              <div className="relative w-5 h-5">
                <div className="absolute inset-0 rounded-sm border border-emerald-400 rotate-45 transform"></div>
                <div className="absolute inset-1 rounded-sm border border-teal-300 rotate-12 transform"></div>
                <div className="absolute inset-2 bg-emerald-400 rounded-full"></div>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 font-sans">
                  Negentrophi
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-emerald-100 text-emerald-800 border border-emerald-300">
                  NXPI
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-500 tracking-wider uppercase -mt-0.5 font-semibold">
                Order in Enterprise AI Chaos
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden xl:flex items-center gap-7 text-xs font-semibold text-slate-700">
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
            className="px-4 py-2.5 rounded-lg text-xs font-bold text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 bg-white hover:bg-slate-50 transition-all shadow-sm"
          >
            Executive Dossier
          </button>

          <button
            onClick={onBriefingClick}
            className="px-4 py-2.5 rounded-lg text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition-all shadow-md shadow-emerald-900/10 flex items-center gap-1.5 active:scale-95"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Schedule CXO Briefing</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex xl:hidden">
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
        <div className="xl:hidden border-b border-slate-200 bg-white px-6 py-5 space-y-4 shadow-lg">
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
              className="w-full py-2.5 rounded-lg text-xs font-bold text-white bg-emerald-700 shadow-md"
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
              Request Architecture Whitepaper
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
