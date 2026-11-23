import React from 'react';
import { 
  Shield, Database, RefreshCw, Lock, ArrowRight, 
  ChevronDown, Layers, ShieldCheck, Zap, Scale,
  CheckCircle2 
} from 'lucide-react';

/*
 * PlatformOverview — The CXO "one swipe" digest
 * 
 * Sits directly below the Hero in the first viewport.
 * Communicates the ENTIRE platform value in a compact, scannable format.
 * Each pillar has a "Learn more →" that scrolls to the detailed section below.
 * 
 * Target user: CXO who has 10 seconds. They see this and either:
 *   (a) Click "Schedule Briefing" — done
 *   (b) Click "Learn more" on a specific pillar — goes deeper
 */

const pillars = [
  {
    id: 'control-plane',
    scrollTo: 'detail-control-plane',
    icon: Database,
    label: 'Self-Hosted Control Plane',
    description: 'Your infrastructure, your keys, your models. Zero data egress. Provider-neutral across 11 providers and 63 models.',
    metric: '0.00 B data egress',
    color: 'emerald',
  },
  {
    id: 'governed-run',
    scrollTo: 'detail-governed-run',
    icon: ShieldCheck,
    label: '10-Stage Governed Run',
    description: 'Every agent action passes through identity, policy, approval, evaluation, and cryptographic audit — in the request path.',
    metric: '10 custody stages',
    color: 'emerald',
  },
  {
    id: 'architecture',
    scrollTo: 'detail-architecture',
    icon: Layers,
    label: '6 Built-in Moats',
    description: 'Centralised policy, separation of duties, RLS isolation, eval gates, HMAC audit chain, and deterministic replay.',
    metric: 'Built-in, not bolted on',
    color: 'emerald',
  },
  {
    id: 'engineering',
    scrollTo: 'detail-engineering',
    icon: Zap,
    label: 'Verified Engineering',
    description: '562 API routes under one policy gate. 40,000+ automated tests. 164 architecture decision records. Zero handler-level checks.',
    metric: '40,000+ tests',
    color: 'blue',
  },
];

export default function PlatformOverview({ onBriefingClick }) {
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="w-full bg-white border-t border-slate-200 py-10 sm:py-14 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">

        {/* Compact section label */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest">
              The sovereign AI control plane
            </span>
          </div>
          <button
            onClick={onBriefingClick}
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-sm active:scale-95"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Schedule CXO Briefing</span>
          </button>
        </div>

        {/* 4 Pillar Cards — compact, scannable */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.id}
                onClick={() => scrollToSection(pillar.scrollTo)}
                className="group text-left p-5 sm:p-6 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${
                      pillar.color === 'blue' 
                        ? 'bg-blue-50 border-blue-200 text-blue-700' 
                        : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    }`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {pillar.label}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80">
                  <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-wider">
                    {pillar.metric}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom row: Industry tags + secondary CTA (mobile briefing) */}
        <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mr-1">
              Regulated for:
            </span>
            {['Banking', 'Healthcare', 'Insurance', 'Government', 'Telecom'].map((ind) => (
              <span
                key={ind}
                className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold text-slate-600 bg-slate-100 border border-slate-200"
              >
                {ind}
              </span>
            ))}
          </div>

          <button
            onClick={() => scrollToSection('detail-control-plane')}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-emerald-700 transition group"
          >
            <span>Explore platform details</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Mobile CTA */}
        <div className="sm:hidden mt-6">
          <button
            onClick={onBriefingClick}
            className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-sm"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Schedule CXO Briefing</span>
          </button>
        </div>

      </div>
    </section>
  );
}
