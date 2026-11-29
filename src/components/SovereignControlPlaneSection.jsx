import React, { useState, useEffect } from 'react';
import { ArrowRight, X, Shield, Terminal, CheckCircle2, AlertTriangle, Layers, Lock } from 'lucide-react';

/*
 * SovereignControlPlaneSection — Compact Executive Tiles + Deep Explainability Modal
 * 
 * Sits directly below the Hero on the homepage.
 * - Compact, breathable tiles (avoids bloated, overly tall cards)
 * - Clicking any tile opens the full Explainability Modal with:
 *     - The Problem
 *     - Platform Solution
 *     - Governance that makes it safe
 *     - Systems it reaches
 *     - Configuration & terminal endpoint setup
 * - Strictly monochrome black, slate, and grey palette.
 */
export default function SovereignControlPlaneSection({ onExploreDetails, onBriefingClick }) {
  const [activeSolution, setActiveSolution] = useState(null);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveSolution(null);
      }
    };
    if (activeSolution) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [activeSolution]);

  const solutions = [
    {
      index: '01',
      id: 'coding-gateway',
      badge: 'Coding & Dev Gateway',
      title: 'Governed Coding Gateway for Claude Code and Cursor',
      subtitle: 'Centralized enterprise controls for developer AI seats.',
      shortDesc: "Point Claude Code, Cursor, or any developer AI tool at NXπ's coding endpoints with an organization API key. Inherits model policy, quotas, PII masking, cost attribution and the audit chain.",
      stat: '0 Personal Keys',
      statLabel: 'Developer Seats Governed',
      targetSection: 'detail-control-plane',
      actionText: 'Explain coding gateway',
      problem: 'Thousands of developer seats on personal or team keys, billed and governed by the model vendor, with no organisation budget, data-loss control or audit.',
      solution: "Point Claude Code, Cursor or any Anthropic- or OpenAI-compatible tool at NXπ's coding endpoints with an organisation API key. Every call inherits model policy, quotas, PII masking, cost attribution and the audit chain.",
      governance: [
        'Organisation API keys with llm:invoke scope and expiry',
        'Per-key budgets and organisation ceilings',
        'Model allow-lists per team',
        'Cost attribution per key in the audit stream'
      ],
      systems: [
        'Anthropic Messages API',
        'OpenAI Chat Completions API'
      ],
      terminalSnippet: `# Route Claude Code & Cursor through NXπ Sovereign Gateway
export ANTHROPIC_BASE_URL="https://nxpi.internal.corp/v1"
export ANTHROPIC_API_KEY="nxpi_org_sec_948a3c2e"

# Every developer invocation now enforces:
# 1. Automatic PII masking & DLP scanning
# 2. Per-team token budget ceiling ($500/mo)
# 3. Model allow-list enforcement (Claude 3.5 Sonnet only)
# 4. Bit-for-bit audit chain with cost attribution`
    },
    {
      index: '02',
      id: 'sap-joule',
      badge: 'Core Enterprise ERP',
      title: 'NXπ for SAP & Joule MCP Governance',
      subtitle: 'ERP transaction boundaries under customer-held keys.',
      shortDesc: 'Bridge SAP HANA Cloud and Joule to the open Model Context Protocol under customer-held cryptographic keys with zero training data leakage.',
      stat: 'Zero Data Egress',
      statLabel: 'Financial Ledgers Protected',
      targetSection: 'detail-governed-run',
      actionText: 'Explain SAP governance',
      problem: 'SAP HANA Cloud and Joule operate in vendor-isolated silos. Enterprise agents cannot query live ERP ledgers without exposing sensitive corporate data or risking unmonitored model actions.',
      solution: 'Bridge SAP HANA Cloud and Joule to the open Model Context Protocol (MCP) under customer-held cryptographic keys. Enterprise agents read and write ERP workflows with zero model training exposure.',
      governance: [
        'Cryptographic dual-key approval on ERP state mutations',
        'PostgreSQL Row-Level Security (RLS) & tenant isolation',
        'Zero training & air-gapped data retention guarantees',
        'Bit-for-bit replayable audit chain across every transaction'
      ],
      systems: [
        'SAP S/4HANA & HANA Cloud',
        'SAP Joule & BTP Ecosystem'
      ],
      terminalSnippet: `# NXπ SAP Model Context Protocol Enclave Path
mcp_client.call_tool(
  server="nxpi-sap-enclave",
  name="ledger_reconciliation",
  policy="dual_approval_required"
) # Enforces customer-held HSM keys & 10-stage run`
    },
    {
      index: '03',
      id: 'cross-vendor-fusion',
      badge: 'Cross-Vendor Fusion',
      title: 'SAP + Salesforce Fusion & Multi-Agent Plane',
      subtitle: 'The enterprise ROI lives in the cross-system join.',
      shortDesc: 'An independent sovereign control plane connecting Agentforce, SAP, Snowflake, and internal data assets at the moment of decision.',
      stat: '< 5 Seconds',
      statLabel: 'Cross-Vendor Query Latency',
      targetSection: 'detail-architecture',
      actionText: 'Explain cross-vendor fusion',
      problem: 'Agentforce manages CRM records and Joule manages ERP supply chains, but neither correlates CRM pipeline to supply-chain delivery in a single prompt. Fragmented silos cause multi-cloud blindspots.',
      solution: 'An independent sovereign control plane connecting Agentforce, SAP, Snowflake, and internal data assets at the moment of decision, eliminating cross-cloud data sprawl and hallucinated actions.',
      governance: [
        'Cross-system transactional synthesis in under 5 seconds',
        'Unified policy evaluation across CRM and ERP boundaries',
        'Automated PII masking and optical data diode egress controls',
        'Independent sovereign audit stream outside vendor clouds'
      ],
      systems: [
        'Salesforce Agentforce & Data Cloud',
        'Snowflake, Power BI & Enclaves'
      ],
      terminalSnippet: `# Query across Salesforce CRM & SAP ERP in a single prompt
nxpi.query(
  prompt="Cross-reference Q3 closed-won deals against warehouse delivery queue",
  sources=["salesforce_agentforce", "sap_s4hana", "snowflake_dw"]
) # Zero multi-cloud sprawl, sub-5s response`
    }
  ];

  return (
    <section className="w-full bg-white text-slate-900 border-t border-slate-200 py-16 sm:py-24 relative overflow-hidden">
      
      {/* Background Subtle Blueprint Grid Accent */}
      <div className="absolute inset-0 bg-grid-blueprint opacity-60 pointer-events-none" />

      {/* Full-Width Expansive Container (Spans 100% Screen Width) */}
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 relative z-10">
        
        {/* Horizontal Header Block: Architectural 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-12 sm:pb-16 border-b border-slate-200 mb-12 sm:mb-14">
          
          {/* Left: Refined Headline */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 tracking-[-0.03em] leading-[1.12]">
              An independent control plane.{' '}
              <span className="text-slate-500 font-extrabold block sm:inline">
                Not another agent builder.
              </span>
            </h2>
          </div>

          {/* Right: Architectural Column with Clean Vertical Divider */}
          <div className="lg:col-span-5 lg:pl-8 lg:border-l lg:border-slate-200 space-y-3">
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Hyperscalers govern agents inside their own cloud. Model vendors govern their own models.
            </p>
            <p className="text-base sm:text-lg text-slate-900 font-semibold leading-relaxed">
              NXπ sits above all of them: <span className="text-slate-900 font-bold">self-hosted</span>, <span className="text-slate-900 font-bold">provider-neutral</span>, and open by protocol.
            </p>
          </div>

        </div>

        {/* 3 Compact, Refined Solution Tiles (Not bloated / big) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-6 sm:mb-10">
          {solutions.map((solution) => (
            <div
              key={solution.index}
              onClick={() => setActiveSolution(solution)}
              className="group p-7 sm:p-8 rounded-2xl bg-slate-50/80 border-2 border-slate-200 hover:border-slate-900 hover:bg-white transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl cursor-pointer w-full"
            >
              <div className="space-y-5">
                
                {/* Index & Badge */}
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-200">
                  <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-slate-900 transition-colors">
                    {solution.index}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 shadow-2xs">
                    {solution.badge}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug tracking-tight group-hover:text-black transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">
                    {solution.subtitle}
                  </p>
                </div>

                {/* Compact Description */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  {solution.shortDesc}
                </p>

                {/* Metric Strip */}
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-slate-900">
                    {solution.stat}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                    {solution.statLabel}
                  </span>
                </div>

              </div>

              {/* Action Trigger */}
              <div className="pt-5 mt-5 border-t border-slate-200">
                <div className="w-full inline-flex items-center justify-between py-2.5 px-3.5 rounded-xl text-xs sm:text-sm font-bold text-slate-900 group-hover:text-white group-hover:bg-slate-900 border border-slate-200 group-hover:border-slate-900 transition-all">
                  <span>Click to view explainability</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* ═══════════════════════════════════════════════════════════
          EXPLAINABILITY MODAL
          Appears instantly when someone clicks a tile
          ═══════════════════════════════════════════════════════════ */}
      {activeSolution && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveSolution(null);
          }}
        >
          <div className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden animate-scale-up">
            
            {/* Modal Header */}
            <div className="px-6 sm:px-8 py-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 rounded bg-slate-200 text-slate-900 font-mono text-xs font-bold">
                  {activeSolution.index}
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                  {activeSolution.badge} • Solution Explainability
                </span>
              </div>
              <button
                onClick={() => setActiveSolution(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-200 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-7">
              
              {/* Title & Headline */}
              <div className="space-y-1.5">
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {activeSolution.title}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-500">
                  {activeSolution.subtitle}
                </p>
              </div>

              {/* 1. The Problem Callout */}
              <div className="p-5 rounded-2xl bg-slate-100/90 border border-slate-300 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                  <AlertTriangle className="w-4 h-4 text-slate-900" />
                  <span>The Problem</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-normal">
                  {activeSolution.problem}
                </p>
              </div>

              {/* 2. Platform Solution */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                  <Layers className="w-4 h-4 text-slate-900" />
                  <span>The Platform Solution</span>
                </div>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal">
                  {activeSolution.solution}
                </p>
              </div>

              {/* 3. Governance That Makes It Safe */}
              <div className="space-y-3 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                  <Shield className="w-4 h-4 text-slate-900" />
                  <span>Governance that makes it safe</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeSolution.governance.map((item, idx) => (
                    <div 
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
                      <span className="font-medium leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Systems It Reaches */}
              <div className="space-y-2.5 pt-4 border-t border-slate-200">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                  Systems it reaches
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeSolution.systems.map((sys, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-300 text-slate-900 font-mono text-xs font-semibold"
                    >
                      {sys}
                    </span>
                  ))}
                </div>
              </div>

              {/* 5. Terminal / Endpoint Setup Configuration */}
              {activeSolution.terminalSnippet && (
                <div className="space-y-2.5 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                    <Terminal className="w-4 h-4 text-slate-900" />
                    <span>Configuration & Gateway Endpoint</span>
                  </div>
                  <pre className="p-4 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs overflow-x-auto leading-relaxed border border-slate-800">
                    <code>{activeSolution.terminalSnippet}</code>
                  </pre>
                </div>
              )}

            </div>

            {/* Modal Footer Actions */}
            <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <button
                onClick={() => {
                  const target = activeSolution.targetSection;
                  setActiveSolution(null);
                  if (onExploreDetails) onExploreDetails(target);
                }}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Inspect Full Architectural Moats</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => {
                    setActiveSolution(null);
                    if (onBriefingClick) onBriefingClick();
                  }}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-black transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <Lock className="w-3.5 h-3.5 text-slate-300" />
                  <span>Schedule Private Briefing</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
