import React, { useState } from 'react';
import {
  Building2,
  Users,
  Zap,
  TrendingUp,
  ArrowRight,
  Check,
  X
} from 'lucide-react';
import { PILLAR_BENEFITS } from '../data/pillarBenefitsData';

/*
 * PillarBenefitsShowcase — Palantir-Style Split Interactive Stage
 *
 * Designed for 3-second visual comprehension ("less text, more visuals"):
 *   - Left Rail (5 cols): Minimalist clickable 01–04 index rows with 2-5 word taglines
 *   - Right Stage (7 cols): High-contrast obsidian SVG diagram & telemetry viewport
 *     that swaps live between Organization-Wise, Role-Wise, Productivity-Wise & Scalability.
 */
const LENS_ITEMS = [
  { id: 'organization', code: '01', title: 'Organization-Wise', icon: Building2 },
  { id: 'role', code: '02', title: 'Role-Wise', icon: Users },
  { id: 'productivity', code: '03', title: 'Productivity-Wise', icon: Zap },
  { id: 'scalability', code: '04', title: 'Scalability', icon: TrendingUp }
];

export default function PillarBenefitsShowcase({ pillarId, sectionId = 'sec-benefits' }) {
  const [activeLens, setActiveLens] = useState('organization');
  const data = PILLAR_BENEFITS[pillarId] || PILLAR_BENEFITS.guardrails;

  const lensSubtitles = {
    organization: data.organization.tag,
    role: data.role.tag,
    productivity: data.productivity.tag,
    scalability: data.scalability.tag
  };

  return (
    <section id={sectionId} className="space-y-8 scroll-mt-28">
      {/* Minimal Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-slate-200">
        <div className="space-y-1.5">
          <div className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500">
            {data.eyebrow}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-black text-slate-900 tracking-tight leading-tight">
            {data.headline}
          </h2>
        </div>
        <span className="text-xs font-mono text-slate-400 shrink-0">
          Select 01–04 to inspect
        </span>
      </div>

      {/* Interactive Split Viewport: Left Minimal Index -> Right Visual Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        
        {/* LEFT RAIL: Minimalist Clickable 01-04 Selector Rows */}
        <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-slate-200 border-y border-slate-200">
          {LENS_ITEMS.map((item) => {
            const Icon = item.icon;
            const isSelected = activeLens === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveLens(item.id)}
                className={`group w-full text-left py-5 px-4 sm:px-5 flex items-center justify-between gap-4 transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-950 text-white rounded-2xl my-1.5 shadow-md border-transparent'
                    : 'bg-white text-slate-900 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span
                    className={`font-mono text-xs font-black px-2 py-1 rounded ${
                      isSelected
                        ? 'bg-white text-slate-950'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-900'
                    }`}
                  >
                    {item.code}
                  </span>
                  <div className="min-w-0">
                    <div className="text-lg sm:text-xl font-black tracking-tight leading-snug truncate">
                      {item.title}
                    </div>
                    <div
                      className={`text-xs font-mono truncate ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {lensSubtitles[item.id]}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isSelected ? 'text-white' : 'text-slate-400 group-hover:text-slate-900'
                    }`}
                  />
                  <ArrowRight
                    className={`w-4 h-4 transition-transform ${
                      isSelected
                        ? 'text-white translate-x-0.5'
                        : 'text-slate-300 group-hover:text-slate-900 group-hover:translate-x-0.5'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* RIGHT STAGE: Dark Obsidian High-Visual Viewport */}
        <div className="lg:col-span-7 rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-2xl overflow-hidden flex flex-col justify-between bg-dot-matrix min-h-[390px]">
          
          {/* Stage Top Bar */}
          <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300">
                {LENS_ITEMS.find((i) => i.id === activeLens)?.code} // {LENS_ITEMS.find((i) => i.id === activeLens)?.title}
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-300">
              {lensSubtitles[activeLens]}
            </span>
          </div>

          {/* ── VIEW 01: ORGANIZATION-WISE SVG CONVERGENCE DIAGRAM ── */}
          {activeLens === 'organization' && (
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-3">
                {/* Left Column: Scattered Risks */}
                <div className="space-y-2.5">
                  {data.organization.flowFrom.map((lbl) => (
                    <div
                      key={lbl}
                      className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-slate-900/80 border border-dashed border-slate-700 text-xs sm:text-sm font-mono text-slate-400"
                    >
                      <X className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>{lbl}</span>
                    </div>
                  ))}
                </div>

                {/* Center Connector + Core Metric */}
                <div className="flex sm:flex-col items-center justify-center gap-2 px-1">
                  <div className="hidden sm:flex items-center">
                    <svg width="42" height="120" viewBox="0 0 42 120" className="text-slate-600" aria-hidden="true">
                      <path d="M0 20 C22 20, 20 60, 42 60" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                      <path d="M0 60 L42 60" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                      <path d="M0 100 C22 100, 20 60, 42 60" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
                    </svg>
                    <div className="px-5 py-6 rounded-2xl bg-white text-slate-950 text-center shadow-lg min-w-[122px]">
                      <div className="text-3xl sm:text-4xl font-mono font-black leading-none">
                        {data.organization.centerMetric}
                      </div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600 mt-1.5 leading-tight">
                        {data.organization.centerLabel}
                      </div>
                    </div>
                    <svg width="42" height="120" viewBox="0 0 42 120" className="text-white" aria-hidden="true">
                      <path d="M0 60 C22 60, 20 20, 42 20" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M0 60 L42 60" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M0 60 C22 60, 20 100, 42 100" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>

                  {/* Mobile fallback center metric */}
                  <div className="sm:hidden w-full py-4 px-5 rounded-2xl bg-white text-slate-950 flex items-center justify-between">
                    <span className="text-2xl font-mono font-black">{data.organization.centerMetric}</span>
                    <span className="text-xs font-mono font-bold uppercase">{data.organization.centerLabel}</span>
                  </div>
                </div>

                {/* Right Column: Enforced Posture */}
                <div className="space-y-2.5">
                  {data.organization.flowTo.map((lbl) => (
                    <div
                      key={lbl}
                      className="flex items-center gap-2.5 px-3.5 py-3 rounded-xl bg-slate-900 border border-slate-600 text-xs sm:text-sm font-mono font-bold text-white shadow-sm"
                    >
                      <Check className="w-4 h-4 text-white shrink-0" />
                      <span>{lbl}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── VIEW 02: ROLE-WISE HUB MATRIX ── */}
          {activeLens === 'role' && (
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.role.cards.map((item) => (
                  <div
                    key={item.role}
                    className="p-5 rounded-2xl bg-slate-900/95 border border-slate-800 hover:border-slate-500 transition-colors flex flex-col justify-between space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-md bg-white text-slate-950 text-xs font-mono font-black tracking-wider">
                        {item.role}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {item.stat}
                      </span>
                    </div>
                    <div className="text-lg sm:text-xl font-black text-white tracking-tight">
                      {item.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── VIEW 03: PRODUCTIVITY-WISE PIPELINE & METRICS ── */}
          {activeLens === 'productivity' && (
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center space-y-6">
              {/* Visual Timeline Track */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
                <div className="flex items-center justify-between gap-3 text-xs font-mono text-slate-500">
                  <span className="uppercase tracking-wider shrink-0">Legacy</span>
                  <div className="flex-1 border-t-2 border-dashed border-slate-700 relative">
                    <span className="absolute left-1/3 -top-1.5 w-2.5 h-2.5 rounded-full bg-slate-700" />
                    <span className="absolute left-2/3 -top-1.5 w-2.5 h-2.5 rounded-full bg-slate-700" />
                  </div>
                  <span className="line-through shrink-0">{data.productivity.beforeLabel}</span>
                </div>

                <div className="flex items-center justify-between gap-3 text-xs font-mono font-bold text-white">
                  <span className="px-2.5 py-0.5 rounded bg-white text-slate-950 shrink-0">NXπ</span>
                  <div className="flex-1 h-0.5 bg-white relative flex items-center justify-between px-6">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-950 border-2 border-white" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-950 border-2 border-white" />
                  </div>
                  <span className="inline-flex items-center gap-1 shrink-0">
                    {data.productivity.afterLabel}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* 3 Big Visual Counters */}
              <div className="grid grid-cols-3 gap-4">
                {data.productivity.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-5 rounded-2xl bg-white text-slate-950 text-center space-y-1 shadow-md"
                  >
                    <div className="text-2xl sm:text-3xl font-mono font-black tracking-tight">{m.value}</div>
                    <div className="text-[11px] font-mono font-bold uppercase text-slate-600 leading-tight">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── VIEW 04: SCALABILITY CAPACITY GAUGES ── */}
          {activeLens === 'scalability' && (
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                {data.scalability.bars.map((bar) => (
                  <div key={bar.name} className="space-y-2">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-mono">
                      <span className="font-semibold text-slate-300">{bar.name}</span>
                      <span className="font-black text-white">{bar.value}</span>
                    </div>
                    <div className="h-3 w-full rounded-full bg-slate-900 border border-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-white transition-all duration-500"
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                {data.scalability.chips.map((chip) => (
                  <span
                    key={chip}
                    className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-mono font-bold text-white"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Stage Footer Strip */}
          <div className="px-6 py-3 bg-slate-900/60 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>NXπ SOVEREIGN CONTROL PLANE</span>
            <span>NO SHARED SAAS</span>
          </div>
        </div>

      </div>
    </section>
  );
}
