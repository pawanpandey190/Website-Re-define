import React, { useState } from 'react';
import { 
  Shield, Lock, Terminal, Cpu, Database, Server, RefreshCw, 
  Layers, ArrowRight, ArrowUp, Play, Eye, FileCheck2, Scale, Users, 
  Activity, Sparkles, Network, Key, AlertTriangle, ChevronRight, 
  Binary, ExternalLink, CheckCircle2, ShieldCheck, Zap
} from 'lucide-react';

/*
 * DetailSections — Deep-dive content for technical evaluators
 * 
 * These sections live BELOW THE FOLD. Users reach them by clicking
 * "Learn more" from the PlatformOverview cards above.
 * 
 * Target users: CISOs, Architects, Developers, Legal Counsel
 * who want to verify claims and understand architecture.
 * 
 * Each section has a "Back to overview ↑" link at the bottom.
 */

export default function DetailSections({ onBriefingClick }) {
  const [activeStage, setActiveStage] = useState(2);
  const [activeMoat, setActiveMoat] = useState(0);
  const [activeIndustry, setActiveIndustry] = useState('banking');
  const [activePersona, setActivePersona] = useState('ciso');

  // 10-Stage Governed Run Lifecycle
  const runStages = [
    {
      id: '01', title: 'User Request', subtitle: 'Inbound Intent & Origin Validation',
      actor: 'Enterprise User / Agent-to-Agent',
      mechanism: 'Inbound chat turn, schedule trigger, or A2A task token is validated at ingress gateway.',
      telemetry: 'INGRESS_GATEWAY // PROTOCOL: gRPC / TLS 1.3 // ORIGIN: corporate-sso',
      status: 'VERIFIED'
    },
    {
      id: '02', title: 'Identity Verification', subtitle: 'Federated IdP & Role Authentication',
      actor: 'Corporate Identity Provider (Okta / Entra)',
      mechanism: 'JWT claims decoded; role-based tenant boundaries and department entitlements locked.',
      telemetry: 'AUTH_TOKEN // SUB: uid_9924 // TENANT: eu-sovereign-ch // SCOPES: [read, exec_tool]',
      status: 'AUTHENTICATED'
    },
    {
      id: '03', title: 'Policy Decision', subtitle: 'Pre-Execution Cryptographic Gate',
      actor: 'NXπ Policy Engine (Request Path)',
      mechanism: 'Single centralized decision point checks data residency, budget limits, PII masking, and route authorization.',
      telemetry: 'POLICY_EVAL // LATENCY: 0.28ms // RULE_SET: eu-ai-act-art14 // VERDICT: ALLOW_WITH_SYNTHETIC_MASK',
      status: 'GOVERNED'
    },
    {
      id: '04', title: 'Agent Execution', subtitle: 'Isolated Compute & Reasoning Trace',
      actor: 'Sovereign LLM / Fine-Tuned Weights',
      mechanism: 'Model inference executes in isolated memory enclave under customer-held cryptographic keys.',
      telemetry: 'MODEL_EXEC // PROVIDER: local-deepseek-r1 // MEMORY_LOCK: AMD_SEV_SNP // EGRESS: 0.00 B',
      status: 'EXECUTING'
    },
    {
      id: '05', title: 'Tool Invocation', subtitle: 'Model Context Protocol (MCP) Boundary',
      actor: 'Database / Internal API / Connector',
      mechanism: 'Agent calls internal tools via MCP. Parameters sanitized; SQL queries bounded to row-level security.',
      telemetry: 'MCP_BRIDGE // TOOL: query_settlement_ledger // RLS_POLICY: strict_tenant_bound // ROWS: 14',
      status: 'INTERCEPTED'
    },
    {
      id: '06', title: 'Human Approval', subtitle: 'Separation of Duties & Parked Queue',
      actor: 'Named Approver (Cannot Be Requester)',
      mechanism: 'High-consequence actions automatically park. A designated supervisor must sign with cryptographic approval.',
      telemetry: 'APPROVAL_GATE // REQUIRED_ROLE: RiskOfficer_L4 // APPROVER: jane.doe@corp // SIGN: ECDSA_P256',
      status: 'APPROVED'
    },
    {
      id: '07', title: 'Evaluation Gate', subtitle: 'Automated Deterministic Safety Checks',
      actor: 'NXπ Evaluation Suite',
      mechanism: 'Model output is scored against hallucination thresholds, prompt leak markers, and statutory compliance suites.',
      telemetry: 'EVAL_SUITE // TESTS_RUN: 48 // REGRESSION_SCORE: 100% // PII_LEAK_CHECK: PASS',
      status: 'PASSED'
    },
    {
      id: '08', title: 'Completion', subtitle: 'Sanitized Governed Output Payload',
      actor: 'Egress Sanitizer',
      mechanism: 'Replaces internal entity IDs with synthetic references and delivers validated answer to the user.',
      telemetry: 'OUTPUT_PAYLOAD // TOKENS: 412 // DURATION: 1.14s // INTEGRITY_SEAL: SHA256_e8910b',
      status: 'DELIVERED'
    },
    {
      id: '09', title: 'Tamper-Evident Audit', subtitle: 'HMAC Chain & Transactional Outbox',
      actor: 'WORM Cryptographic Ledger',
      mechanism: 'All execution inputs, model weights hash, human approval signature, and tool logs are cryptographically chained.',
      telemetry: 'AUDIT_RECORD // BLOCK_ID: 109841 // PREV_HASH: a7f89c... // CURRENT_HASH: b3910e...',
      status: 'CHAINED'
    },
    {
      id: '10', title: 'Run Replay', subtitle: 'Deterministic Reconstruction Months Later',
      actor: 'Statutory Regulator / Internal Auditor',
      mechanism: 'Decision can be deterministically replayed step-by-step with original inputs and approval evidence attached.',
      telemetry: 'REPLAY_ENGINE // DETERMINISM_MATCH: 100% // EU_AI_ACT_DOSSIER: READY_FOR_EXPORT',
      status: 'REPLAYABLE'
    }
  ];

  // 6 Architectural Moats
  const moats = [
    {
      title: 'Centralised policy enforcement', badge: 'ONE DECISION POINT',
      summary: 'One decision point for routes, screens, tools, jobs, MCP and Agent-to-Agent (A2A).',
      details: 'Instead of scattering access rules across 100+ separate handlers, every single operation passes through one immutable policy interceptor. Handler-level permission checks have been reduced to zero, eliminating authorization bypass surfaces.',
      metrics: '562 API routes • 0 handler-level checks • Sub-0.3ms latency'
    },
    {
      title: 'Runs as reconstructable units of record', badge: 'PERSISTENT UNIT OF RECORD',
      summary: 'Checkpoint, park, resume under one ID; replay recorded or live.',
      details: 'Every agent execution is serialized as an atomic state machine. When an agent requests a $500,000 transaction, the execution parks, saves its exact memory state, and waits for human approval before resuming under the exact same session identity.',
      metrics: '100% State Checkpointing • Zero Deadlocks • Live State Resume'
    },
    {
      title: 'Human oversight & separation of duties', badge: 'DUAL-CONTROL ENFORCEMENT',
      summary: 'A named approver who cannot be the requester, in one unified queue.',
      details: 'Strict mathematical segregation of duties enforced by cryptographic key verification. The user prompting the agent can never approve their own high-risk actions. Approvals require cryptographic digital signatures tied to corporate identity.',
      metrics: 'Named Approver Required • Mutual Exclusion • Single Unified Queue'
    },
    {
      title: 'Evaluation-driven release governance', badge: 'AUTOMATED SAFETY GATES',
      summary: 'No version reaches other people until its automated test suite passes.',
      details: 'Prompt updates, model weight fine-tunes, and tool connectors are treated as mission-critical code. Automated regression suites test agents against hallucination, prompt injection, and enterprise policies before deployment.',
      metrics: '40,000+ Automated Tests • Pre-Deployment Gates • Zero Regression'
    },
    {
      title: 'Database-enforced isolation', badge: 'HARDWARE ROW-LEVEL SECURITY',
      summary: 'Forced row-level security with a privileged allow-list that can only shrink.',
      details: 'Tenant isolation is enforced directly in the database engine via PostgreSQL Row-Level Security (RLS) and cryptographic schema segregation. A compromised agent can never access records outside its explicit row boundary.',
      metrics: 'Kernel-Enforced RLS • Privileged Allow-List • Cryptographic Schemas'
    },
    {
      title: 'Tamper-evident audit evidence', badge: 'HMAC CRYPTOGRAPHIC CHAIN',
      summary: 'HMAC chain, transactional outbox, and nightly verification.',
      details: 'Every prompt, model token, tool invocation, and human sign-off is hashed into an append-only HMAC chain. Nightly automated audits verify hash integrity against write-once-read-many (WORM) storage for courtroom readiness.',
      metrics: 'HMAC Hash Chain • WORM Storage • Nightly Merkle Verification'
    }
  ];

  // Regulated Industries
  const industries = {
    banking: {
      name: 'Banking & Capital Markets', tag: 'FINMA • SEC REG FD • BASEL III',
      challenge: 'Risk committees block LLMs from automated trade routing, wealth advisory, and credit underwriting due to hallucination liability and strict regulatory disclosure mandates.',
      solution: 'NXπ forces dual-control human approval for trade execution, mathematically proves zero model memory leakage, and generates SEC-compliant deterministic inference replays on demand.'
    },
    insurance: {
      name: 'Insurance & Actuarial', tag: 'CLAIMS AUTOMATION • SOLVENCY II',
      challenge: 'Automating high-volume claims decisions with third-party foundation models creates catastrophic legal liability if algorithmic bias or denial decisions cannot be explained in court.',
      solution: 'Every claim decision is serialized into a tamper-evident audit record with attached actuarial policy rules and the named adjuster\'s cryptographic approval signature.'
    },
    healthcare: {
      name: 'Healthcare & Life Sciences', tag: 'HIPAA • CLINICAL PROTOCOLS • FDA SAMD',
      challenge: 'Clinical reasoning agents touching patient electronic health records (EHR) cannot risk exposing PHI to cloud providers or having weights retrained on patient data.',
      solution: 'Real-time synthetic PII masking sanitizes records in under 0.3ms. Open-weight models (DeepSeek, Llama) run completely air-gapped on customer bare-metal clusters.'
    },
    government: {
      name: 'Government & Sovereign Programs', tag: 'ITAR • FEDRAMP HIGH • NATIONAL SOVEREIGNTY',
      challenge: 'Extra-territorial data surveillance laws (such as the US CLOUD Act) make public hyperscalers legally untenable for sovereign nations and defense contractors.',
      solution: 'Hardware-enforced continental geofencing guarantees 0.00 bytes cross-border transit, with remote cryptographic attestation proving the OS and kernel are untouched.'
    },
    telecom: {
      name: 'Telecom & Critical Infrastructure', tag: 'SCADA ISOLATION • NIS2 DIRECTIVE',
      challenge: 'Automating core network dispatch and power grid switching with AI introduces unprecedented cyberattack vectors and model hijacking risks.',
      solution: 'Physical optical data diodes allow one-way instruction telemetry while making reverse outbound exfiltration physically impossible at the photon layer.'
    }
  };

  // Audience Perspectives
  const personas = {
    ciso: {
      role: 'Chief Information Security Officer & Architects', badge: 'SECURITY & SOVEREIGNTY FOCUS',
      points: [
        'Centralized request-path policy decision point (0 handler-level checks).',
        'Physical optical diode isolation and Intel SGX / AMD SEV-SNP memory encryption.',
        'Cryptographic HMAC audit chain with nightly Merkle tree verification.',
        'Strict row-level security (RLS) with an allow-list that can only shrink.'
      ],
      ctaText: 'Review Security Control Register'
    },
    cxo: {
      role: 'Enterprise Buyers & Board Executives', badge: 'BUSINESS VALUE & VELOCITY FOCUS',
      points: [
        'Deploy generative AI 4.2x faster by unlocking use cases previously blocked by legal.',
        'Zero vendor lock-in: switch foundation models (Claude, DeepSeek, Llama) freely.',
        'Fiduciary immunity: prove to board and statutory regulators that enterprise IP never leaves.',
        'Self-hosted on your existing Azure estate or Docker VM clusters with your own keys.'
      ],
      ctaText: 'Schedule Executive Consultation'
    },
    developer: {
      role: 'AI Engineers & Platform Developers', badge: 'DEVELOPER-FIRST ECOSYSTEM',
      points: [
        'Seamless coding gateway for Cursor, Claude Code, and autonomous coding tools.',
        'First-class support for Model Context Protocol (MCP) servers and Agent-to-Agent (A2A) APIs.',
        '52 workflow node kinds and 562 documented API routes in code.',
        'Open by protocol: bring your own provider keys or run local open-weight models.'
      ],
      ctaText: 'Explore Developer Gateway'
    },
    legal: {
      role: 'General Counsel & Compliance Officers', badge: 'REGULATORY COMPLIANCE FOCUS',
      points: [
        'One-click conformity dossier export for EU AI Act Article 14 (Human Oversight).',
        'FINRA and SEC Regulation FD audit trails with tamper-evident HMAC timestamps.',
        'Deterministic inference replay: mathematically reproduce any past decision in court.',
        'GDPR Articles 44–49 cross-border transfer guarantees with 0.00 byte leakage.'
      ],
      ctaText: 'Request Compliance Dossier'
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-white text-slate-900 font-sans">

      {/* ════════════════════════════════════════════════════
          DETAIL 1: CONTROL PLANE — What NXπ Is
          ════════════════════════════════════════════════════ */}
      <section id="detail-control-plane" className="w-full py-24 sm:py-32 border-t-2 border-slate-200 bg-[#ffffff] relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>DEEP DIVE // INDEPENDENT AGENTOPS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08] max-w-4xl mb-6">
            A control plane, not another agent builder.
          </h2>

          <p className="text-lg sm:text-xl text-slate-700 leading-relaxed font-normal max-w-3xl mb-14">
            Hyperscalers govern agents inside their own cloud. Model vendors govern their own models. Open-source builders leave governance to you. 
            <strong className="text-slate-900 font-bold block mt-2">
              NXπ sits above all of them: self-hosted, provider-neutral, and open by protocol.
            </strong>
          </p>

          {/* Three Guarantees */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {[
              { icon: Database, title: 'Infrastructure, data, and models stay yours', desc: 'Deploy on Azure or a single Docker VM. Federate your identity provider. Bring your own keys or run open-weight models locally.', badge: 'SELF-HOSTED ONLY' },
              { icon: ShieldCheck, title: 'Governance is part of execution', desc: 'Policy, approval, evaluation, and audit sit directly in the request path rather than in an analytics dashboard added after the fact.', badge: 'SUB-0.5MS REQUEST PATH' },
              { icon: RefreshCw, title: 'Every governed run can be reconstructed', desc: 'Checkpoints, parked approvals, recorded tool results, and a chained HMAC audit make any decision replayable months later.', badge: 'DETERMINISTIC REPLAY' },
            ].map((card) => (
              <div key={card.title} className="p-7 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-5 hover:border-emerald-300 transition-all">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-emerald-700">
                    <card.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">{card.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{card.desc}</p>
                </div>
                <div className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg w-fit border border-emerald-200">
                  {card.badge}
                </div>
              </div>
            ))}
          </div>

          {/* Comparison Matrix */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-10 overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest mb-5">
                ARCHITECTURAL POSITIONING
              </div>
              <div className="grid grid-cols-4 gap-4 pb-3 border-b border-slate-200 text-[11px] font-mono font-bold text-slate-800">
                <div>CAPABILITY</div>
                <div>HYPERSCALERS</div>
                <div>MODEL VENDORS</div>
                <div className="text-emerald-800">NXπ CONTROL PLANE</div>
              </div>
              <div className="divide-y divide-slate-200 text-sm">
                {[
                  ['Hosting', 'Cloud Lock-In', 'Vendor SaaS', '100% Self-Hosted'],
                  ['Model Choice', 'Cloud Catalog', 'Single Provider', 'Any Model (11 + Local)'],
                  ['Key Custody', 'Cloud Managed', 'Vendor Held', 'Customer Exclusive'],
                  ['Courtroom Replay', 'Log Excerpts', 'Black Box Logs', 'Bit-Exact Replay'],
                ].map(([label, hyper, model, nxpi]) => (
                  <div key={label} className="grid grid-cols-4 gap-4 py-3.5 items-center">
                    <div className="font-bold text-slate-900 text-xs">{label}</div>
                    <div className="text-slate-500 text-xs">{hyper}</div>
                    <div className="text-slate-500 text-xs">{model}</div>
                    <div className="font-bold text-emerald-700 text-xs flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{nxpi}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <BackToOverview />
        </div>
      </section>


      {/* ════════════════════════════════════════════════════
          DETAIL 2: GOVERNED RUN — Ten Stages
          ════════════════════════════════════════════════════ */}
      <section id="detail-governed-run" className="w-full py-24 sm:py-32 border-t-2 border-slate-200 bg-[#f8fafc] relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>DEEP DIVE // CHAIN OF CUSTODY</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08] max-w-4xl mb-6">
            From request to replay: ten stages, one chain of custody.
          </h2>

          <p className="text-lg sm:text-xl text-slate-700 leading-relaxed font-normal max-w-3xl mb-12">
            Every chat turn, workflow, schedule, and agent-to-agent task shares this lifecycle. 
            Select any stage to inspect its verification telemetry.
          </p>

          {/* 10-Stage Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 mb-8">
            {runStages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStage(idx)}
                  className={`p-3 rounded-xl border text-left transition-all duration-200 flex flex-col justify-between h-20 ${
                    isActive
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md ring-2 ring-emerald-600/30'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>
                    {stage.id}
                  </span>
                  <span className="text-[11px] font-bold leading-tight line-clamp-2">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Detail */}
          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold">
                    STAGE {runStages[activeStage].id} OF 10
                  </span>
                  <span className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                    {runStages[activeStage].actor}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {runStages[activeStage].title}: {runStages[activeStage].subtitle}
                </h3>
              </div>
              <span className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-mono font-bold self-start">
                STATUS: {runStages[activeStage].status}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6">
              <div className="lg:col-span-7 space-y-4">
                <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">EXECUTION MECHANISM</div>
                <p className="text-base text-slate-700 leading-relaxed font-medium">
                  {runStages[activeStage].mechanism}
                </p>
              </div>

              <div className="lg:col-span-5 p-5 rounded-xl bg-slate-900 text-emerald-400 font-mono text-xs space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-slate-400 text-[10px]">
                  <span>CRYPTOGRAPHIC TELEMETRY</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </div>
                <div className="text-slate-200 leading-relaxed break-all text-[11px]">
                  {runStages[activeStage].telemetry}
                </div>
              </div>
            </div>
          </div>

          <BackToOverview />
        </div>
      </section>


      {/* ════════════════════════════════════════════════════
          DETAIL 3: ARCHITECTURE — Six Moats
          ════════════════════════════════════════════════════ */}
      <section id="detail-architecture" className="w-full py-24 sm:py-32 border-t-2 border-slate-200 bg-white relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>DEEP DIVE // ARCHITECTURAL MOATS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08] max-w-4xl mb-6">
            Six properties that are built in, not bolted on.
          </h2>

          <p className="text-lg sm:text-xl text-slate-700 leading-relaxed font-normal max-w-3xl mb-12">
            What resists replication is making approvals, replay, audit, and evaluations share one substrate.
          </p>

          {/* Moats Interactive Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2.5">
              {moats.map((moat, idx) => {
                const isSelected = activeMoat === idx;
                return (
                  <button
                    key={moat.title}
                    onClick={() => setActiveMoat(idx)}
                    className={`w-full p-4 rounded-xl border text-left transition-all duration-200 flex items-center justify-between ${
                      isSelected
                        ? 'bg-slate-50 border-emerald-600 shadow-md ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="text-[10px] font-mono font-bold text-emerald-700 uppercase">{moat.badge}</div>
                      <div className="text-sm font-bold text-slate-900 mt-0.5">{moat.title}</div>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-emerald-700 translate-x-1' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold uppercase">
                  MOAT 0{activeMoat + 1} // VERIFICATION
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900">{moats[activeMoat].title}</h3>
                <p className="text-base text-slate-800 font-semibold leading-relaxed">{moats[activeMoat].summary}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{moats[activeMoat].details}</p>
              </div>
              <div className="pt-4 border-t border-slate-200">
                <span className="text-emerald-800 font-bold font-mono text-[11px] bg-white px-3 py-1.5 rounded-lg border border-slate-200">
                  {moats[activeMoat].metrics}
                </span>
              </div>
            </div>
          </div>

          <BackToOverview />
        </div>
      </section>


      {/* ════════════════════════════════════════════════════
          DETAIL 4: ENGINEERING FACTS
          ════════════════════════════════════════════════════ */}
      <section id="detail-engineering" className="w-full py-24 sm:py-32 border-t-2 border-slate-200 bg-[#f8fafc] relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>DEEP DIVE // ENGINEERING FACTS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08] max-w-4xl mb-6">
            Numbers you can check in an afternoon.
          </h2>

          <p className="text-lg sm:text-xl text-slate-700 leading-relaxed font-normal max-w-3xl mb-12">
            Audited facts from our automated test suite and architecture register.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { value: '562', label: 'API Routes Under One Policy', desc: 'Every route sits behind the same centralized cryptographic authorization check.', color: 'text-slate-900' },
              { value: '0', label: 'Handler-Level Permission Checks', desc: 'Zero chance of an engineer forgetting an authorization gate.', color: 'text-emerald-700' },
              { value: '164', label: 'Architecture Decisions (ADRs)', desc: 'Every trade-off and protocol boundary is documented for auditability.', color: 'text-slate-900' },
              { value: '40,000+', label: 'Automated Test Suites', desc: 'Route boundaries, regression evaluation, concurrency deadlocks, and HMAC chains.', color: 'text-slate-900' },
              { value: '11 / 63', label: 'Model Providers & Catalog', desc: 'Native support for 11 providers across 63 cataloged models.', color: 'text-blue-700' },
              { value: '52', label: 'Workflow Node Kinds', desc: 'Pre-built nodes for agents, schedules, branches, approval gates, and MCP tools.', color: 'text-slate-900' },
            ].map((metric) => (
              <div key={metric.label} className="p-7 rounded-2xl bg-white border border-slate-200 space-y-2">
                <div className={`text-4xl sm:text-5xl font-black font-mono tracking-tight ${metric.color}`}>
                  {metric.value}
                </div>
                <div className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">{metric.label}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{metric.desc}</p>
              </div>
            ))}
          </div>

          <BackToOverview />
        </div>
      </section>


      {/* ════════════════════════════════════════════════════
          DETAIL 5: REGULATED INDUSTRIES
          ════════════════════════════════════════════════════ */}
      <section id="detail-industries" className="w-full py-24 sm:py-32 border-t-2 border-slate-200 bg-white relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>DEEP DIVE // REGULATED INDUSTRIES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08] max-w-4xl mb-6">
            Built for functions a risk committee has already blocked.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mt-12">
            <div className="lg:col-span-5 space-y-2.5">
              {Object.entries(industries).map(([key, ind]) => {
                const isSelected = activeIndustry === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveIndustry(key)}
                    className={`w-full p-4 rounded-xl border text-left transition-all duration-200 flex items-center justify-between ${
                      isSelected
                        ? 'bg-slate-50 border-emerald-600 shadow-md ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="text-[10px] font-mono font-bold text-emerald-700 uppercase">{ind.tag}</div>
                      <div className="text-sm font-bold text-slate-900 mt-0.5">{ind.name}</div>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-emerald-700 translate-x-1' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 p-7 sm:p-10 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
              <div className="space-y-3">
                <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold uppercase">
                  {industries[activeIndustry].tag}
                </span>
                <h3 className="text-2xl font-extrabold text-slate-900">{industries[activeIndustry].name}</h3>
              </div>

              <div className="space-y-2 p-4 rounded-xl bg-white border border-slate-200">
                <div className="text-[10px] font-mono font-bold text-rose-700 uppercase flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>The Risk Committee Blocker:</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{industries[activeIndustry].challenge}</p>
              </div>

              <div className="space-y-2 p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
                <div className="text-[10px] font-mono font-bold text-emerald-800 uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>The NXπ Mechanism:</span>
                </div>
                <p className="text-sm text-slate-800 font-medium leading-relaxed">{industries[activeIndustry].solution}</p>
              </div>

              <button
                onClick={onBriefingClick}
                className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition shadow-sm flex items-center gap-2"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Request {industries[activeIndustry].name.split(' ')[0]} Blueprint</span>
              </button>
            </div>
          </div>

          <BackToOverview />
        </div>
      </section>


      {/* ════════════════════════════════════════════════════
          DETAIL 6: AUDIENCE PERSPECTIVES
          ════════════════════════════════════════════════════ */}
      <section id="detail-perspectives" className="w-full py-24 sm:py-32 border-t-2 border-slate-200 bg-[#f8fafc] relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>DEEP DIVE // PERSPECTIVES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.08] max-w-4xl mb-6">
            Different readers need different evidence.
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-8 mt-10">
            {[
              { key: 'ciso', label: 'CISOs & Architects' },
              { key: 'cxo', label: 'Enterprise Buyers' },
              { key: 'developer', label: 'Platform Developers' },
              { key: 'legal', label: 'General Counsel' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActivePersona(key)}
                className={`p-3.5 rounded-xl border text-left transition font-mono text-[11px] font-bold ${
                  activePersona === key
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-10 shadow-sm space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase">{personas[activePersona].badge}</span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">{personas[activePersona].role}</h3>
              </div>
              <button
                onClick={onBriefingClick}
                className="px-5 py-2.5 rounded-xl text-xs font-mono font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition shadow-sm self-start sm:self-auto"
              >
                {personas[activePersona].ctaText}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {personas[activePersona].points.map((pt, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium leading-relaxed">{pt}</span>
                </div>
              ))}
            </div>
          </div>

          <BackToOverview />
        </div>
      </section>


      {/* ════════════════════════════════════════════════════
          DETAIL 7: BRIEFING CTA
          ════════════════════════════════════════════════════ */}
      <section id="detail-briefing" className="w-full py-24 sm:py-32 border-t-2 border-slate-200 bg-white relative scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="p-8 sm:p-14 rounded-2xl bg-gradient-to-br from-white via-emerald-50/30 to-slate-50 border border-slate-200 shadow-sm space-y-6">
            
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>CONFIDENTIAL ENTERPRISE CONSULTATION</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                See every agent action authorised, approved, audited and replayed.
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                A 90-minute architecture briefing on your stack, or a technical evaluation on your infrastructure. No slides-only sessions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                onClick={onBriefingClick}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
              >
                <Lock className="w-4 h-4 text-emerald-100" />
                <span>Book an Architecture Briefing</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('detail-governed-run');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl font-bold text-sm text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 text-emerald-700" />
                <span>Walk Through a Governed Run</span>
              </button>
            </div>

            <div className="pt-4 border-t border-slate-200/80 font-mono text-[10px] text-slate-500">
              Operating Enclaves: Zurich • Frankfurt • New York • Tokyo • Singapore • 100% Self-Hosted
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

/* ═══════════════════════════════════════════════════
   Shared "Back to overview" navigation link
   Appears at the bottom of every detail section
   ═══════════════════════════════════════════════════ */
function BackToOverview() {
  return (
    <div className="mt-12 pt-6 border-t border-slate-200 flex items-center justify-between">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-emerald-700 transition group"
      >
        <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        <span>Back to overview</span>
      </button>
      <span className="text-[10px] font-mono text-slate-400">NXπ by Negentrophi</span>
    </div>
  );
}
