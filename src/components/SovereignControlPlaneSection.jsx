import React from 'react';
import { ArrowRight } from 'lucide-react';

/*
 * SovereignControlPlaneSection — Real Platform Solutions (Palantir-Style Monolithic Cards)
 * 
 * Sits directly below the Hero on the homepage.
 * Features 3 real platform solutions:
 * 1. Governed Coding Gateway for Claude Code & Cursor
 * 2. NXπ for SAP & Joule MCP Governance
 * 3. SAP + Salesforce Fusion & Cross-Vendor Control Plane
 * 
 * Each tile features:
 * - Real Problem Statement
 * - Platform Solution
 * - Governance that makes it safe (bullet points)
 * - Systems it reaches (chips)
 * - Deep dive action button
 */
export default function SovereignControlPlaneSection({ onExploreDetails, onBriefingClick }) {
  const solutions = [
    {
      index: '01',
      badge: 'Coding & Dev Gateway',
      title: 'Governed Coding Gateway for Claude Code and Cursor',
      tagline: 'Centrally governed endpoints for developer agent tooling.',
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
      targetSection: 'detail-control-plane',
      actionText: 'Explore coding gateway architecture'
    },
    {
      index: '02',
      badge: 'Core Enterprise ERP',
      title: 'NXπ for SAP & Joule MCP Governance',
      tagline: 'ERP transaction boundaries under customer-held keys.',
      problem: 'SAP HANA Cloud and Joule operate in vendor-isolated silos. Enterprise agents cannot query live ERP ledgers without exposing sensitive corporate data or risking unmonitored model actions.',
      solution: 'Bridge SAP HANA Cloud and Joule to the open Model Context Protocol (MCP) under customer-held cryptographic keys. Enterprise agents read and write ERP workflows with zero model training exposure.',
      governance: [
        'Cryptographic dual-key approval on ERP state changes',
        'PostgreSQL Row-Level Security (RLS) & tenant isolation',
        'Zero training & air-gapped data retention guarantees',
        'Bit-for-bit replayable audit chain across every transaction'
      ],
      systems: [
        'SAP S/4HANA & HANA Cloud',
        'SAP Joule & BTP Ecosystem'
      ],
      targetSection: 'detail-governed-run',
      actionText: 'Inspect SAP & MCP runtime controls'
    },
    {
      index: '03',
      badge: 'Cross-Vendor Fusion',
      title: 'SAP + Salesforce Fusion & Cross-Vendor Control Plane',
      tagline: 'The true enterprise ROI lives in the cross-vendor join.',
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
      targetSection: 'detail-architecture',
      actionText: 'Examine cross-vendor fusion plane'
    }
  ];

  return (
    <section className="w-full bg-white text-slate-900 border-t border-slate-200 py-16 sm:py-24 relative overflow-hidden">
      
      {/* Background Subtle Blueprint Grid Accent */}
      <div className="absolute inset-0 bg-grid-blueprint opacity-60 pointer-events-none" />

      {/* Full-Width Expansive Container (Spans 100% Screen Width) */}
      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 relative z-10">
        
        {/* Horizontal Header Block: Architectural 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start pb-12 sm:pb-16 border-b border-slate-200 mb-12 sm:mb-16">
          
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

        {/* 3 Expansive Wide Solution Tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 mb-14 sm:mb-18">
          {solutions.map((solution) => (
            <div
              key={solution.index}
              className="group p-8 sm:p-10 rounded-3xl bg-slate-50/80 border-2 border-slate-200 hover:border-slate-900 hover:bg-white transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-xl w-full"
            >
              <div className="space-y-6">
                
                {/* Index & Category Badge */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <span className="text-xs font-mono font-bold text-slate-400 group-hover:text-slate-900 transition-colors">
                    {solution.index}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-white border border-slate-200 text-slate-700 shadow-2xs">
                    {solution.badge}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug tracking-tight">
                    {solution.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-slate-500">
                    {solution.tagline}
                  </p>
                </div>

                {/* The Problem Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-100/90 border border-slate-200 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-900">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                    <span>The Problem</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    {solution.problem}
                  </p>
                </div>

                {/* The Solution */}
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Platform Solution
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-normal">
                    {solution.solution}
                  </p>
                </div>

                {/* Governance that makes it safe */}
                <div className="space-y-2 pt-3 border-t border-slate-200/80">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-900">
                    Governance that makes it safe
                  </div>
                  <ul className="space-y-1.5">
                    {solution.governance.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <span className="text-slate-400 font-mono mt-0.5 select-none">•</span>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Systems it reaches */}
                <div className="space-y-2 pt-3 border-t border-slate-200/80">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Systems it reaches
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {solution.systems.map((sys, idx) => (
                      <span 
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-800 font-mono text-[11px] font-semibold shadow-2xs"
                      >
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

              {/* Action Button: Opens Detail Page */}
              <div className="pt-6 mt-8 border-t border-slate-200">
                <button
                  onClick={() => onExploreDetails(solution.targetSection)}
                  className="w-full inline-flex items-center justify-between py-3 px-4 rounded-xl text-xs sm:text-sm font-bold text-slate-900 group-hover:text-white group-hover:bg-slate-900 border border-slate-200 group-hover:border-slate-900 transition-all cursor-pointer"
                >
                  <span>{solution.actionText}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
