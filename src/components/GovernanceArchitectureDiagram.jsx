import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';

/*
 * GovernanceArchitectureDiagram — Visual Request-Path & Single-Plane Diagram
 *
 * Mirrors the Brochure "Introducing NXπ / Architecture Overview" diagram:
 *   1. Four foundational "one" checks across the top:
 *      Authorisation point | Approval queue | Audit chain | Evaluation gate
 *   2. Left-to-Right SVG Bezier Architecture Flow:
 *      WHERE REQUESTS COME FROM (7 inputs)
 *        ──(SVG Bezier curves)──▶
 *      WHAT EVERY REQUEST CROSSES (8 controls inside dark obsidian NXπ plane)
 *        ──(SVG Bezier curves)──▶
 *      WHAT AGENTS REACH (8 targets)
 *   3. Bottom sovereign boundary rule:
 *      "your infrastructure, your identity provider, your keys"
 */

const FOUR_ONE_CHECKS = [
  {
    title: 'Authorisation point',
    desc: 'Every route, screen, tool call, background job and agent-to-agent call is authorised by the same policy decision point.'
  },
  {
    title: 'Approval queue',
    desc: 'Consequential actions wait for a named person, who cannot be the person who asked.'
  },
  {
    title: 'Audit chain',
    desc: 'Each record is cryptographically chained to the one before it and verified every night.'
  },
  {
    title: 'Evaluation gate',
    desc: 'No agent, skill or workflow version reaches other people until its evaluation suite passes.'
  }
];

const INBOUND_SOURCES = [
  { id: 'chat', label: 'Chat and agents' },
  { id: 'workflows', label: 'Workflows' },
  { id: 'schedules', label: 'Schedules and triggers' },
  { id: 'coding', label: 'Coding tools' },
  { id: 'mcp-clients', label: 'MCP clients' },
  { id: 'vendor-agents', label: "Other vendors' agents" },
  { id: 'webhooks', label: 'Inbound webhooks' }
];

const CROSSING_CONTROLS = [
  {
    id: 'identity',
    title: 'Identity',
    desc: 'SAML, OIDC, LDAP, SCIM, MFA and step-up'
  },
  {
    id: 'pdp',
    title: 'Policy decision point',
    desc: 'One decision for every route, tool and agent call'
  },
  {
    id: 'gateway',
    title: 'AI gateway',
    desc: 'Policy, security, quota, cost, tracing and failover'
  },
  {
    id: 'runtime',
    title: 'Governed runtime',
    desc: 'Budgets, checkpoints, resume and replay'
  },
  {
    id: 'approvals',
    title: 'Human approvals',
    desc: 'A named approver, never the requester'
  },
  {
    id: 'evals',
    title: 'Evaluation gates',
    desc: 'No release until the suite passes'
  },
  {
    id: 'audit',
    title: 'Audit chain',
    desc: 'Chained, append-only, verified nightly'
  },
  {
    id: 'isolation',
    title: 'Tenant isolation',
    desc: 'Enforced by the database, not by diligence'
  }
];

const OUTBOUND_TARGETS = [
  { id: 'models', label: 'Model providers' },
  { id: 'local', label: 'Local inference' },
  { id: 'runner', label: 'Tools and code runner' },
  { id: 'mcp-servers', label: 'MCP servers' },
  { id: 'a2a', label: 'Remote agents (A2A)' },
  { id: 'enterprise', label: 'Enterprise systems' },
  { id: 'knowledge', label: 'Knowledge' },
  { id: 'memory', label: 'Memory' }
];

export default function GovernanceArchitectureDiagram({ compact = false, diagramOnly = false }) {
  const [hoveredSource, setHoveredSource] = useState(null);
  const [hoveredTarget, setHoveredTarget] = useState(null);
  const [hoveredControl, setHoveredControl] = useState(null);

  if (compact) {
    return (
      <div className="w-full h-full rounded-2xl bg-slate-950 text-white border border-slate-700 p-5 sm:p-6 bg-dot-matrix flex flex-col justify-between shadow-2xl overflow-hidden">
        {/* TOP: 7 Request Sources */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-widest text-slate-300">
            <span>Where Requests Come From</span>
            <span className="text-white">7 Sources</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {INBOUND_SOURCES.map((src) => {
              const active = hoveredSource === src.id;
              return (
                <span
                  key={src.id}
                  onMouseEnter={() => setHoveredSource(src.id)}
                  onMouseLeave={() => setHoveredSource(null)}
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-mono font-medium transition-all cursor-default ${
                    active
                      ? 'bg-white text-slate-950 border-white font-bold'
                      : 'bg-slate-900 text-slate-100 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  {src.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* SVG CONVERGING CURVES TOP -> CENTER */}
        <svg viewBox="0 0 360 28" shapeRendering="geometricPrecision" className="w-full h-6 shrink-0" aria-hidden="true">
          {[30, 80, 130, 180, 230, 280, 330].map((x, idx) => {
            const d = `M ${x} 0 C ${x} 16, 180 12, 180 28`;
            const active = hoveredControl !== null || (INBOUND_SOURCES[idx] && hoveredSource === INBOUND_SOURCES[idx].id);
            return (
              <g key={x}>
                <path d={d} fill="none" stroke={active ? '#ffffff' : '#475569'} strokeWidth="1.4" />
                <path d={d} fill="none" stroke="#ffffff" strokeWidth="2" strokeOpacity={active ? '1' : '0.75'} className="animate-nxpi-flow" style={{ animationDelay: `${idx * 160}ms` }} />
              </g>
            );
          })}
        </svg>

        {/* CENTER: NXπ 8 CORE CONTROLS */}
        <div className="rounded-xl bg-slate-900 border border-slate-600 border-l-2 border-l-white p-3 space-y-2">
          <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-200">
            What Every Request Crosses · 8 Core Controls
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {CROSSING_CONTROLS.map((ctrl) => {
              const active = hoveredControl === ctrl.id;
              return (
                <div
                  key={ctrl.id}
                  onMouseEnter={() => setHoveredControl(ctrl.id)}
                  onMouseLeave={() => setHoveredControl(null)}
                  className={`px-2.5 py-2 rounded-lg border transition-all cursor-default ${
                    active
                      ? 'bg-slate-800 border-white text-white'
                      : 'bg-slate-950 border-slate-700/90 text-slate-100 hover:border-slate-500'
                  }`}
                >
                  <div className="text-xs font-bold text-white leading-tight truncate">
                    {ctrl.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SVG DIVERGING CURVES CENTER -> BOTTOM */}
        <svg viewBox="0 0 360 28" shapeRendering="geometricPrecision" className="w-full h-6 shrink-0" aria-hidden="true">
          {[22, 67, 112, 157, 202, 247, 292, 337].map((x, idx) => {
            const d = `M 180 0 C 180 14, ${x} 12, ${x} 28`;
            const active = hoveredControl !== null || (OUTBOUND_TARGETS[idx] && hoveredTarget === OUTBOUND_TARGETS[idx].id);
            return (
              <g key={x}>
                <path d={d} fill="none" stroke={active ? '#ffffff' : '#475569'} strokeWidth="1.4" />
                <path d={d} fill="none" stroke="#ffffff" strokeWidth="2" strokeOpacity={active ? '1' : '0.75'} className="animate-nxpi-flow" style={{ animationDelay: `${idx * 150}ms` }} />
              </g>
            );
          })}
        </svg>

        {/* BOTTOM: 8 Agent Targets */}
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {OUTBOUND_TARGETS.map((tgt) => {
              const active = hoveredTarget === tgt.id;
              return (
                <span
                  key={tgt.id}
                  onMouseEnter={() => setHoveredTarget(tgt.id)}
                  onMouseLeave={() => setHoveredTarget(null)}
                  className={`px-2.5 py-1 rounded-md border text-[11px] font-mono font-medium transition-all cursor-default ${
                    active
                      ? 'bg-white text-slate-950 border-white font-bold'
                      : 'bg-slate-900 text-slate-100 border-slate-700 hover:border-slate-500'
                  }`}
                >
                  {tgt.label}
                </span>
              );
            })}
          </div>
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-slate-300">
            <span>What Agents Reach</span>
            <span className="text-white font-bold">7 → 8 → 8</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full flex flex-col justify-between ${diagramOnly ? 'h-full bg-transparent border-0 p-0' : 'rounded-2xl bg-white border border-slate-200 shadow-xs p-5 sm:p-7 space-y-7'}`}>
      {/* 1. FOUR "one" CHECKS ROW */}
      {!diagramOnly && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 xl:gap-5">
          {FOUR_ONE_CHECKS.map((item) => (
            <div key={item.title} className="pt-3 border-t-2 border-slate-300 space-y-1.5">
              <div className="text-[11px] font-serif italic font-semibold text-slate-500 tracking-wide">
                one
              </div>
              <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 2. ARCHITECTURE OVERVIEW FLOW DIAGRAM */}
      <div className={diagramOnly ? 'flex-1 flex flex-col justify-between min-h-0 space-y-3' : 'space-y-4'}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="text-xs font-mono font-bold uppercase tracking-widest text-slate-600">
            Architecture Overview
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            Hover any surface or gate to trace request flow
          </span>
        </div>

        {/* Desktop 5-Column Flow Grid (Sources | Left SVG | Center Plane | Right SVG | Targets) */}
        <div className={`hidden ${diagramOnly ? 'lg:grid flex-1 min-h-0' : 'lg:grid'} grid-cols-[minmax(120px,1fr)_40px_minmax(270px,2.1fr)_40px_minmax(120px,1fr)] xl:grid-cols-[minmax(145px,1fr)_54px_minmax(320px,2.15fr)_54px_minmax(145px,1fr)] items-stretch gap-0`}>
          {/* Column Headers Aligned Over Columns */}
          <div className="pb-2 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
            Where requests come from
          </div>
          <div />
          <div className="pb-2 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
            What every request crosses
          </div>
          <div />
          <div className="pb-2 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500">
            What agents reach
          </div>

          {/* LEFT: 7 Inbound Sources */}
          <div className={`flex flex-col justify-between ${diagramOnly ? 'gap-1.5 min-h-0' : 'gap-2'}`}>
            {INBOUND_SOURCES.map((src) => {
              const active = hoveredSource === src.id;
              return (
                <div
                  key={src.id}
                  onMouseEnter={() => setHoveredSource(src.id)}
                  onMouseLeave={() => setHoveredSource(null)}
                  className={`flex-1 flex items-center px-3 ${diagramOnly ? 'py-1 rounded-lg text-xs' : 'py-2 rounded-xl text-xs xl:text-[13px]'} border font-semibold transition-all cursor-default ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-slate-50/90 text-slate-800 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {src.label}
                </div>
              );
            })}
          </div>

          {/* LEFT SVG CONNECTORS: 7 Sources converging cleanly into Center Plane */}
          <div className="relative">
            <svg
              viewBox="0 0 100 440"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
              aria-hidden="true"
            >
              {INBOUND_SOURCES.map((src, idx) => {
                const startY = ((idx + 0.5) / INBOUND_SOURCES.length) * 440;
                const endY = 220;
                const active = hoveredSource === src.id || hoveredControl !== null;
                const d = `M 0 ${startY} C 52 ${startY}, 48 ${endY}, 100 ${endY}`;
                return (
                  <g key={src.id}>
                    <path
                      d={d}
                      fill="none"
                      stroke={active ? '#0f172a' : '#cbd5e1'}
                      strokeWidth={active ? '2.2' : '1.25'}
                      strokeOpacity={active ? '0.95' : '0.7'}
                      vectorEffect="non-scaling-stroke"
                      className="transition-all duration-200"
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke="#0f172a"
                      strokeWidth={active ? '2.4' : '1.6'}
                      strokeOpacity={active ? '1' : '0.45'}
                      vectorEffect="non-scaling-stroke"
                      className="animate-nxpi-flow"
                      style={{ animationDelay: `${idx * 180}ms` }}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* CENTER: Dark Obsidian Single Governed Plane (4x2 Module Grid) */}
          <div className={`${diagramOnly ? 'rounded-lg' : 'rounded-2xl'} bg-slate-950 text-white p-4 xl:p-5 border border-slate-800 border-l-4 border-l-slate-400 shadow-xl flex flex-col justify-center`}>
            <div className="grid grid-cols-2 gap-2.5 xl:gap-3 h-full">
              {CROSSING_CONTROLS.map((ctrl) => {
                const active = hoveredControl === ctrl.id;
                return (
                  <div
                    key={ctrl.id}
                    onMouseEnter={() => setHoveredControl(ctrl.id)}
                    onMouseLeave={() => setHoveredControl(null)}
                    className={`p-3 xl:p-3.5 ${diagramOnly ? 'rounded-lg' : 'rounded-xl'} border transition-all flex flex-col justify-center space-y-1 cursor-default ${
                      active
                        ? 'bg-slate-800/90 border-white/60 shadow-sm'
                        : 'bg-slate-900/90 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="text-xs xl:text-[14px] font-bold text-white tracking-tight">
                      {ctrl.title}
                    </div>
                    <div className="text-[11px] xl:text-xs text-slate-300 leading-snug font-normal">
                      {ctrl.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT SVG CONNECTORS: Diverging from Center Plane to 8 Agent Targets */}
          <div className="relative">
            <svg
              viewBox="0 0 100 440"
              preserveAspectRatio="none"
              className="w-full h-full overflow-visible"
              aria-hidden="true"
            >
              {OUTBOUND_TARGETS.map((tgt, idx) => {
                const startY = 220;
                const endY = ((idx + 0.5) / OUTBOUND_TARGETS.length) * 440;
                const active = hoveredTarget === tgt.id || hoveredControl !== null;
                const d = `M 0 ${startY} C 52 ${startY}, 48 ${endY}, 100 ${endY}`;
                return (
                  <g key={tgt.id}>
                    <path
                      d={d}
                      fill="none"
                      stroke={active ? '#0f172a' : '#cbd5e1'}
                      strokeWidth={active ? '2.2' : '1.25'}
                      strokeOpacity={active ? '0.95' : '0.7'}
                      vectorEffect="non-scaling-stroke"
                      className="transition-all duration-200"
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke="#0f172a"
                      strokeWidth={active ? '2.4' : '1.6'}
                      strokeOpacity={active ? '1' : '0.45'}
                      vectorEffect="non-scaling-stroke"
                      className="animate-nxpi-flow"
                      style={{ animationDelay: `${idx * 160}ms` }}
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* RIGHT: 8 Agent Reach Targets */}
          <div className="flex flex-col justify-between gap-1.5 min-h-0">
            {OUTBOUND_TARGETS.map((tgt) => {
              const active = hoveredTarget === tgt.id;
              return (
                <div
                  key={tgt.id}
                  onMouseEnter={() => setHoveredTarget(tgt.id)}
                  onMouseLeave={() => setHoveredTarget(null)}
                  className={`flex-1 flex items-center px-3 ${diagramOnly ? 'py-1 rounded-lg text-xs' : 'py-2 rounded-xl text-xs xl:text-[13px]'} border font-semibold transition-all cursor-default ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-slate-100/80 text-slate-800 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  {tgt.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Stacked Architecture Flow */}
        <div className={`${diagramOnly ? 'lg:hidden space-y-3' : 'lg:hidden space-y-4'}`}>
          <div className="space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500">
              Where requests come from
            </div>
            <div className={`grid ${diagramOnly ? 'grid-cols-2 gap-1.5' : 'grid-cols-1 sm:grid-cols-2 gap-2.5'}`}>
              {INBOUND_SOURCES.map((src) => (
                <div key={src.id} className={`${diagramOnly ? 'px-3 py-2 rounded-lg text-xs' : 'px-4 py-3 rounded-xl text-sm'} bg-slate-50 border border-slate-200 font-semibold text-slate-800`}>
                  {src.label}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center text-slate-400">
            <ArrowDown className={diagramOnly ? 'w-4 h-4' : 'w-5 h-5'} />
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500">
              What every request crosses
            </div>
            <div className={`${diagramOnly ? 'rounded-lg p-3 sm:p-4' : 'rounded-2xl p-4 sm:p-5'} bg-slate-950 text-white border border-slate-800 border-l-4 border-l-slate-400`}>
              <div className={`grid grid-cols-1 sm:grid-cols-2 ${diagramOnly ? 'gap-2' : 'gap-3'}`}>
                {CROSSING_CONTROLS.map((ctrl) => (
                  <div key={ctrl.id} className={`${diagramOnly ? 'p-2.5 rounded-lg' : 'p-3.5 rounded-xl'} bg-slate-900/90 border border-slate-800 space-y-0.5`}>
                    <div className={`${diagramOnly ? 'text-xs' : 'text-sm'} font-bold text-white`}>{ctrl.title}</div>
                    <div className={`${diagramOnly ? 'text-[11px]' : 'text-xs'} text-slate-300 leading-snug`}>{ctrl.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-center text-slate-400">
            <ArrowDown className={diagramOnly ? 'w-4 h-4' : 'w-5 h-5'} />
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500">
              What agents reach
            </div>
            <div className={`grid ${diagramOnly ? 'grid-cols-2 gap-1.5' : 'grid-cols-1 sm:grid-cols-2 gap-2.5'}`}>
              {OUTBOUND_TARGETS.map((tgt) => (
                <div key={tgt.id} className={`${diagramOnly ? 'px-3 py-2 rounded-lg text-xs' : 'px-4 py-3 rounded-xl text-sm'} bg-slate-100/80 border border-slate-200 font-semibold text-slate-800`}>
                  {tgt.label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Boundary Span Line */}
        <div className="pt-4 flex items-center gap-4">
          <div className="h-3 w-px bg-slate-400 shrink-0" />
          <div className="h-px bg-slate-300 flex-1" />
          <span className="text-xs sm:text-sm font-serif italic font-medium text-slate-600 text-center px-2">
            your infrastructure, your identity provider, your keys
          </span>
          <div className="h-px bg-slate-300 flex-1" />
          <div className="h-3 w-px bg-slate-400 shrink-0" />
        </div>
      </div>
    </div>
  );
}
