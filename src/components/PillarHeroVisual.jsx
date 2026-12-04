import React from 'react';
import {
  ShieldCheck,
  Lock,
  Check,
  PauseCircle,
  Server,
  Key,
  ArrowRight,
  Database,
  Cpu
} from 'lucide-react';

/*
 * PillarHeroVisual — Instant 3-Second Comprehension Visuals
 *
 * Placed in the right-hand hero viewport for each of the 3 core pillars:
 *   - guardrails:          Live Request-Path Inspection Console
 *   - govern-audit:        Governed Run + #HITL Decision Queue Viewport
 *   - deployment-strategy: Customer Boundary Topology Blueprint
 *
 * Monochrome high-contrast UI/schematic mockups modeled after enterprise control-plane interfaces.
 */
export default function PillarHeroVisual({ pillarId }) {
  if (pillarId === 'guardrails') {
    const gates = [
      { step: '01', name: 'Identity & Org Key', detail: 'SAML · OIDC · Scoped Key', status: 'VERIFIED' },
      { step: '02', name: 'Injection & Jailbreak', detail: 'Pre-egress payload scan', status: 'BLOCKED' },
      { step: '03', name: 'PII & DLP Redaction', detail: 'Aadhaar · PAN · PCI · SSN', status: 'MASKED' },
      { step: '04', name: 'Quota & Failover', detail: '11 Adapters · 8 Policies', status: 'CAPPED' }
    ];

    return (
      <div className="rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-2xl overflow-hidden bg-dot-matrix">
        {/* Window Chrome */}
        <div className="px-5 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
            <span className="ml-2 text-xs font-mono text-slate-300 font-semibold">
              nxpi-gateway // request-path
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded bg-white text-slate-950 text-[10px] font-mono font-black tracking-wider uppercase">
            In-Path Gate
          </span>
        </div>

        {/* Visual Pipeline Stack */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Source Input Strip */}
          <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono">
            <span className="text-slate-400">INBOUND CALL</span>
            <span className="text-white font-bold">Chat · Workflow · Claude Code · MCP</span>
          </div>

          {/* Ordered Gates */}
          <div className="space-y-2.5">
            {gates.map((gate) => (
              <div
                key={gate.step}
                className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-600 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-[11px] font-mono font-bold text-slate-500 shrink-0">
                    {gate.step}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate">{gate.name}</div>
                    <div className="text-[11px] font-mono text-slate-400 truncate">{gate.detail}</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-slate-800 border border-slate-700 text-[10px] font-mono font-bold text-white shrink-0">
                  {gate.status}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom Summary Metrics */}
          <div className="grid grid-cols-3 gap-2.5 pt-1">
            <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
              <div className="text-lg font-mono font-black text-white">56</div>
              <div className="text-[10px] font-mono uppercase text-slate-400">Controls Mapped</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
              <div className="text-lg font-mono font-black text-white">11</div>
              <div className="text-[10px] font-mono uppercase text-slate-400">Model Adapters</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
              <div className="text-lg font-mono font-black text-white">0</div>
              <div className="text-[10px] font-mono uppercase text-slate-400">Inline Checks</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (pillarId === 'govern-audit') {
    return (
      <div className="rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-2xl overflow-hidden bg-dot-matrix">
        {/* Window Chrome */}
        <div className="px-5 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
            <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
            <span className="ml-2 text-xs font-mono text-slate-300 font-semibold">
              nxpi-decide // human-approval-queue
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded bg-white text-slate-950 text-[10px] font-mono font-black tracking-wider uppercase">
            #HITL Gate
          </span>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          {/* Micro Run Chain */}
          <div className="flex items-center justify-between gap-1.5 text-[10px] font-mono font-bold">
            <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
              Policy ✓
            </span>
            <ArrowRight className="w-3 h-3 text-slate-500 shrink-0" />
            <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
              Budget ✓
            </span>
            <ArrowRight className="w-3 h-3 text-slate-500 shrink-0" />
            <span className="px-2.5 py-1.5 rounded-lg bg-white text-slate-950 inline-flex items-center gap-1">
              <PauseCircle className="w-3 h-3" />
              Approval
            </span>
            <ArrowRight className="w-3 h-3 text-slate-500 shrink-0" />
            <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
              HMAC Seal
            </span>
          </div>

          {/* Decision Queue Mock Card (from Brochure Page 5) */}
          <div className="rounded-2xl bg-slate-900 border border-slate-700 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                Consequential Tool Action Parked
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">
                No Self-Approval
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-[10px] text-slate-500">WHY ASKED</div>
                <div className="text-white font-semibold truncate">ERP / Workflow Write</div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-800">
                <div className="text-[10px] text-slate-500">EVIDENCE ATTACHED</div>
                <div className="text-white font-semibold truncate">Run ID + Diff Trace</div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <div className="flex-1 py-2 rounded-lg bg-white text-slate-950 text-center text-xs font-bold">
                Approve & Sign
              </div>
              <div className="px-3 py-2 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold">
                Edit
              </div>
              <div className="px-3 py-2 rounded-lg bg-slate-800 text-slate-400 border border-slate-700 text-xs font-semibold">
                Reassign
              </div>
            </div>
          </div>

          {/* Bottom Summary Metrics */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
              <div className="text-lg font-mono font-black text-white">562</div>
              <div className="text-[10px] font-mono uppercase text-slate-400">Routes Gated</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
              <div className="text-lg font-mono font-black text-white">46</div>
              <div className="text-[10px] font-mono uppercase text-slate-400">Forced RLS</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
              <div className="text-lg font-mono font-black text-white">7</div>
              <div className="text-[10px] font-mono uppercase text-slate-400">Eval Graders</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // deployment-strategy
  return (
    <div className="rounded-3xl bg-slate-950 text-white border border-slate-800 shadow-2xl overflow-hidden bg-dot-matrix">
      {/* Window Chrome */}
      <div className="px-5 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
          <span className="ml-2 text-xs font-mono text-slate-300 font-semibold">
            enclave-topology // your-boundary
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded bg-white text-slate-950 text-[10px] font-mono font-black tracking-wider uppercase">
          100% Self-Hosted
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-4">
        {/* Dashed Sovereign Perimeter Box */}
        <div className="rounded-2xl border-2 border-dashed border-slate-700 p-4 space-y-3 bg-slate-900/40">
          <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-white" />
              Your Infrastructure Boundary
            </span>
            <span>0% Shared SaaS</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <Server className="w-3.5 h-3.5 text-slate-300" />
                NXπ Container
              </div>
              <div className="text-[10px] font-mono text-slate-400">1 Image · 2 Installers</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <Database className="w-3.5 h-3.5 text-slate-300" />
                PostgreSQL + Redis
              </div>
              <div className="text-[10px] font-mono text-slate-400">Forced RLS · Vector</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <Key className="w-3.5 h-3.5 text-slate-300" />
                Your Keys & IdP
              </div>
              <div className="text-[10px] font-mono text-slate-400">SAML · OIDC · SCIM</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                <Cpu className="w-3.5 h-3.5 text-slate-300" />
                Local + Isolated
              </div>
              <div className="text-[10px] font-mono text-slate-400">Ollama · No-Net Runner</div>
            </div>
          </div>
        </div>

        {/* Bottom Topology Readiness */}
        <div className="grid grid-cols-3 gap-2.5">
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
            <div className="text-xs font-mono font-black text-white">Azure IaC</div>
            <div className="text-[10px] font-mono uppercase text-slate-400 mt-0.5">Available</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
            <div className="text-xs font-mono font-black text-white">Single VM</div>
            <div className="text-[10px] font-mono uppercase text-slate-400 mt-0.5">Available</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 text-center">
            <div className="text-xs font-mono font-black text-slate-300">K8s / AWS</div>
            <div className="text-[10px] font-mono uppercase text-slate-500 mt-0.5">Planned</div>
          </div>
        </div>
      </div>
    </div>
  );
}
