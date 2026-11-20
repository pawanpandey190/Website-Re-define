import React, { useState } from 'react';
import { Shield, Lock, Menu, X, ArrowUpRight, Cpu, Layers, FileCheck, CheckCircle } from 'lucide-react';

export default function Navbar({ onBriefingClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'The AI Entropy Crisis', href: '#entropy-crisis' },
    { label: 'Four Pillars of Order', href: '#pillars' },
    { label: 'Air-Gap & Sovereignty', href: '#sovereignty' },
    { label: 'CXO Simulator', href: '#simulator' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Trust & Governance', href: '#trust' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#050811]/90 backdrop-blur-xl">
      {/* Topmost Sovereign Telemetry Bar */}
      <div className="w-full bg-slate-950/90 border-b border-slate-800/60 py-1 px-4 sm:px-8 text-[11px] font-mono text-slate-400 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-emerald-400 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            NXPI ENGINE v4.8 SOVEREIGN ENCLAVE
          </span>
          <span className="hidden md:inline text-slate-600">|</span>
          <span className="hidden md:inline text-slate-400">ZERO DATA EGRESS GUARANTEE</span>
          <span className="hidden lg:inline text-slate-600">|</span>
          <span className="hidden lg:inline text-slate-400">EU AI ACT & FEDRAMP COMPLIANT</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-slate-400 hidden sm:inline">TAMPER-PROOF AUDIT:</span>
          <span className="text-cyan-400 font-semibold">SHA-256 PROVENANCE</span>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3.5">
          <a href="#" className="flex items-center gap-3 group">
            {/* Geometric Negentropy Emblem */}
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 via-cyan-500/10 to-slate-900 border border-emerald-500/40 flex items-center justify-center shadow-lg shadow-emerald-950/30 group-hover:border-emerald-400 transition-colors">
              <div className="relative w-5 h-5">
                <div className="absolute inset-0 rounded-sm border border-emerald-400 rotate-45 transform"></div>
                <div className="absolute inset-1 rounded-sm border border-cyan-400 rotate-12 transform"></div>
                <div className="absolute inset-2 bg-emerald-400 rounded-full"></div>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-white font-sans">
                  Negentrophi
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  NXPI
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 tracking-wider uppercase -mt-0.5">
                Order in Enterprise AI Chaos
              </span>
            </div>
          </a>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden xl:flex items-center gap-7 text-xs font-medium text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-emerald-400 transition-colors py-1 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-400 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </div>

        {/* Executive Action CTAs */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onBriefingClick}
            className="px-4 py-2.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white border border-slate-700/80 hover:border-slate-600 bg-surface/50 hover:bg-slate-800/80 transition-all"
          >
            CXO Architecture Dossier
          </button>

          <button
            onClick={onBriefingClick}
            className="relative inline-flex items-center justify-center p-0.5 overflow-hidden rounded-lg font-semibold text-xs group bg-gradient-to-br from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 transition-all shadow-lg shadow-emerald-950/40 active:scale-95"
          >
            <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-[#050811] rounded-[6px] group-hover:bg-opacity-0 text-white font-semibold flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
              <span>Schedule CXO Briefing</span>
            </span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex xl:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-slate-800 bg-[#080d19] px-6 py-5 space-y-4">
          <div className="space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-slate-300 hover:text-emerald-400 py-1"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBriefingClick();
              }}
              className="w-full py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-emerald-600 to-cyan-600 shadow-md"
            >
              Schedule CXO Briefing
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onBriefingClick();
              }}
              className="w-full py-2 rounded-lg text-xs font-semibold text-slate-300 border border-slate-700 bg-slate-900"
            >
              Request Architecture Whitepaper
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
