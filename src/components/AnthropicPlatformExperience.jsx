import React, { useState } from 'react';
import { 
  Shield, Lock, Terminal, Cpu, Database, Server, RefreshCw, 
  Layers, ArrowRight, Play, Eye, FileCheck2, Scale, Users, 
  Activity, Sparkles, Network, Key, AlertTriangle, ChevronRight, 
  Binary, ExternalLink, CheckCircle2, ShieldCheck, Zap
} from 'lucide-react';

export default function AnthropicPlatformExperience({ onBriefingClick }) {
  // State for interactive chapters
  const [activeStage, setActiveStage] = useState(2); // Stage 03 Policy Decision by default
  const [activeMoat, setActiveMoat] = useState(0); // Moat 1
  const [activeIndustry, setActiveIndustry] = useState('banking');
  const [activePersona, setActivePersona] = useState('ciso');

  // Chapter 2: The 10-Stage Governed Run Lifecycle Data
  const runStages = [
    {
      id: '01',
      title: 'User Request',
      subtitle: 'Inbound Intent & Origin Validation',
      actor: 'Enterprise User / Agent-to-Agent',
      mechanism: 'Inbound chat turn, schedule trigger, or A2A task token is validated at ingress gateway.',
      telemetry: 'INGRESS_GATEWAY // PROTOCOL: gRPC / TLS 1.3 // ORIGIN: corporate-sso',
      status: 'VERIFIED'
    },
    {
      id: '02',
      title: 'Identity Verification',
      subtitle: 'Federated IdP & Role Authentication',
      actor: 'Corporate Identity Provider (Okta / Entra)',
      mechanism: 'JWT claims decoded; role-based tenant boundaries and department entitlements locked.',
      telemetry: 'AUTH_TOKEN // SUB: uid_9924 // TENANT: eu-sovereign-ch // SCOPES: [read, exec_tool]',
      status: 'AUTHENTICATED'
    },
    {
      id: '03',
      title: 'Policy Decision',
      subtitle: 'Pre-Execution Cryptographic Gate',
      actor: 'NXπ Policy Engine (Request Path)',
      mechanism: 'Single centralized decision point checks data residency, budget limits, PII masking, and route authorization.',
      telemetry: 'POLICY_EVAL // LATENCY: 0.28ms // RULE_SET: eu-ai-act-art14 // VERDICT: ALLOW_WITH_SYNTHETIC_MASK',
      status: 'GOVERNED'
    },
    {
      id: '04',
      title: 'Agent Execution',
      subtitle: 'Isolated Compute & Reasoning Trace',
      actor: 'Sovereign LLM / Fine-Tuned Weights',
      mechanism: 'Model inference executes in isolated memory enclave under customer-held cryptographic keys.',
      telemetry: 'MODEL_EXEC // PROVIDER: local-deepseek-r1 // MEMORY_LOCK: AMD_SEV_SNP // EGRESS: 0.00 B',
      status: 'EXECUTING'
    },
    {
      id: '05',
      title: 'Tool Invocation',
      subtitle: 'Model Context Protocol (MCP) Boundary',
      actor: 'Database / Internal API / Connector',
      mechanism: 'Agent calls internal tools via MCP. Parameters sanitized; SQL queries bounded to row-level security.',
      telemetry: 'MCP_BRIDGE // TOOL: query_settlement_ledger // RLS_POLICY: strict_tenant_bound // ROWS: 14',
      status: 'INTERCEPTED'
    },
    {
      id: '06',
      title: 'Human Approval',
      subtitle: 'Separation of Duties & Parked Queue',
      actor: 'Named Approver (Cannot Be Requester)',
      mechanism: 'High-consequence actions automatically park. A designated supervisor must sign with cryptographic approval.',
      telemetry: 'APPROVAL_GATE // REQUIRED_ROLE: RiskOfficer_L4 // APPROVER: jane.doe@corp // SIGN: ECDSA_P256',
      status: 'APPROVED'
    },
    {
      id: '07',
      title: 'Evaluation Gate',
      subtitle: 'Automated Deterministic Safety Checks',
      actor: 'NXπ Evaluation Suite',
      mechanism: 'Model output is scored against hallucination thresholds, prompt leak markers, and statutory compliance suites.',
      telemetry: 'EVAL_SUITE // TESTS_RUN: 48 // REGRESSION_SCORE: 100% // PII_LEAK_CHECK: PASS',
      status: 'PASSED'
    },
    {
      id: '08',
      title: 'Completion',
      subtitle: 'Sanitized Governed Output Payload',
      actor: 'Egress Sanitizer',
      mechanism: 'Replaces internal entity IDs with synthetic references and delivers validated answer to the user.',
      telemetry: 'OUTPUT_PAYLOAD // TOKENS: 412 // DURATION: 1.14s // INTEGRITY_SEAL: SHA256_e8910b',
      status: 'DELIVERED'
    },
    {
      id: '09',
      title: 'Tamper-Evident Audit',
      subtitle: 'HMAC Chain & Transactional Outbox',
      actor: 'WORM Cryptographic Ledger',
      mechanism: 'All execution inputs, model weights hash, human approval signature, and tool logs are cryptographically chained.',
      telemetry: 'AUDIT_RECORD // BLOCK_ID: 109841 // PREV_HASH: a7f89c... // CURRENT_HASH: b3910e...',
      status: 'CHAINED'
    },
    {
      id: '10',
      title: 'Run Replay',
      subtitle: 'Deterministic Reconstruction Months Later',
      actor: 'Statutory Regulator / Internal Auditor',
      mechanism: 'Decision can be deterministically replayed step-by-step with original inputs and approval evidence attached.',
      telemetry: 'REPLAY_ENGINE // DETERMINISM_MATCH: 100% // EU_AI_ACT_DOSSIER: READY_FOR_EXPORT',
      status: 'REPLAYABLE'
    }
  ];

  // Chapter 3: Six Built-in Moats Data
  const moats = [
    {
      title: 'Centralised policy enforcement',
      badge: 'ONE DECISION POINT',
      summary: 'One decision point for routes, screens, tools, jobs, MCP and Agent-to-Agent (A2A).',
      details: 'Instead of scattering access rules across 100+ separate handlers, every single operation passes through one immutable policy interceptor. Handler-level permission checks have been reduced to zero, eliminating authorization bypass surfaces.',
      metrics: '562 API routes • 0 handler-level checks • Sub-0.3ms latency'
    },
    {
      title: 'Runs as reconstructable units of record',
      badge: 'PERSISTENT UNIT OF RECORD',
      summary: 'Checkpoint, park, resume under one ID; replay recorded or live.',
      details: 'Every agent execution is serialized as an atomic state machine. When an agent requests a $500,000 transaction, the execution parks, saves its exact memory state, and waits for human approval before resuming under the exact same session identity.',
      metrics: '100% State Checkpointing • Zero Deadlocks • Live State Resume'
    },
    {
      title: 'Human oversight & separation of duties',
      badge: 'DUAL-CONTROL ENFORCEMENT',
      summary: 'A named approver who cannot be the requester, in one unified queue.',
      details: 'Strict mathematical segregation of duties enforced by cryptographic key verification. The user prompting the agent can never approve their own high-risk actions. Approvals require cryptographic digital signatures tied to corporate identity.',
      metrics: 'Named Approver Required • Mutual Exclusion • Single Unified Queue'
    },
    {
      title: 'Evaluation-driven release governance',
      badge: 'AUTOMATED SAFETY GATES',
      summary: 'No version reaches other people until its automated test suite passes.',
      details: 'Prompt updates, model weight fine-tunes, and tool connectors are treated as mission-critical code. Automated regression suites test agents against hallucination, prompt injection, and enterprise policies before deployment.',
      metrics: '40,000+ Automated Tests • Pre-Deployment Gates • Zero Regression'
    },
    {
      title: 'Database-enforced isolation',
      badge: 'HARDWARE ROW-LEVEL SECURITY',
      summary: 'Forced row-level security with a privileged allow-list that can only shrink.',
      details: 'Tenant isolation is enforced directly in the database engine via PostgreSQL Row-Level Security (RLS) and cryptographic schema segregation. A compromised agent can never access records outside its explicit row boundary.',
      metrics: 'Kernel-Enforced RLS • Privileged Allow-List • Cryptographic Schemas'
    },
    {
      title: 'Tamper-evident audit evidence',
      badge: 'HMAC CRYPTOGRAPHIC CHAIN',
      summary: 'HMAC chain, transactional outbox, and nightly verification.',
      details: 'Every prompt, model token, tool invocation, and human sign-off is hashed into an append-only HMAC chain. Nightly automated audits verify hash integrity against write-once-read-many (WORM) storage for courtroom readiness.',
      metrics: 'HMAC Hash Chain • WORM Storage • Nightly Merkle Verification'
    }
  ];

  // Chapter 5: Regulated Industries Data
  const industries = {
    banking: {
      name: 'Banking & Capital Markets',
      tag: 'FINMA • SEC REG FD • BASEL III',
      challenge: 'Risk committees block LLMs from automated trade routing, wealth advisory, and credit underwriting due to hallucination liability and strict regulatory disclosure mandates.',
      solution: 'NXπ forces dual-control human approval for trade execution, mathematically proves zero model memory leakage, and generates SEC-compliant deterministic inference replays on demand.'
    },
    insurance: {
      name: 'Insurance & Actuarial',
      tag: 'CLAIMS AUTOMATION • SOLVENCY II',
      challenge: 'Automating high-volume claims decisions with third-party foundation models creates catastrophic legal liability if algorithmic bias or denial decisions cannot be explained in court.',
      solution: 'Every claim decision is serialized into a tamper-evident audit record with attached actuarial policy rules and the named adjuster’s cryptographic approval signature.'
    },
    healthcare: {
      name: 'Healthcare & Life Sciences',
      tag: 'HIPAA • CLINICAL PROTOCOLS • FDA SAMD',
      challenge: 'Clinical reasoning agents touching patient electronic health records (EHR) cannot risk exposing PHI to cloud providers or having weights retrained on patient data.',
      solution: 'Real-time synthetic PII masking sanitizes records in under 0.3ms. Open-weight models (DeepSeek, Llama) run completely air-gapped on customer bare-metal clusters.'
    },
    government: {
      name: 'Government & Sovereign Programs',
      tag: 'ITAR • FEDRAMP HIGH • NATIONAL SOVEREIGNTY',
      challenge: 'Extra-territorial data surveillance laws (such as the US CLOUD Act) make public hyperscalers legally untenable for sovereign nations and defense contractors.',
      solution: 'Hardware-enforced continental geofencing guarantees 0.00 bytes cross-border transit, with remote cryptographic attestation proving the OS and kernel are untouched.'
    },
    telecom: {
      name: 'Telecom & Critical Infrastructure',
      tag: 'SCADA ISOLATION • NIS2 DIRECTIVE',
      challenge: 'Automating core network dispatch and power grid switching with AI introduces unprecedented cyberattack vectors and model hijacking risks.',
      solution: 'Physical optical data diodes allow one-way instruction telemetry while making reverse outbound exfiltration physically impossible at the photon layer.'
    }
  };

  // Chapter 6: Audience Perspectives Data
  const personas = {
    ciso: {
      role: 'Chief Information Security Officer & Architects',
      badge: 'SECURITY & SOVEREIGNTY FOCUS',
      points: [
        'Centralized request-path policy decision point (0 handler-level checks).',
        'Physical optical diode isolation and Intel SGX / AMD SEV-SNP memory encryption.',
        'Cryptographic HMAC audit chain with nightly Merkle tree verification.',
        'Strict row-level security (RLS) with an allow-list that can only shrink.'
      ],
      ctaText: 'Review Security Control Register'
    },
    cxo: {
      role: 'Enterprise Buyers & Board Executives',
      badge: 'BUSINESS VALUE & VELOCITY FOCUS',
      points: [
        'Deploy generative AI 4.2x faster by unlocking use cases previously blocked by legal.',
        'Zero vendor lock-in: switch foundation models (Claude, DeepSeek, Llama) freely.',
        'Fiduciary immunity: prove to board and statutory regulators that enterprise IP never leaves.',
        'Self-hosted on your existing Azure estate or Docker VM clusters with your own keys.'
      ],
      ctaText: 'Schedule Executive Consultation'
    },
    developer: {
      role: 'AI Engineers & Platform Developers',
      badge: 'DEVELOPER-FIRST ECOSYSTEM',
      points: [
        'Seamless coding gateway for Cursor, Claude Code, and autonomous coding tools.',
        'First-class support for Model Context Protocol (MCP) servers and Agent-to-Agent (A2A) APIs.',
        '52 workflow node kinds and 562 documented API routes in code.',
        'Open by protocol: bring your own provider keys or run local open-weight models.'
      ],
      ctaText: 'Explore Developer Gateway'
    },
    legal: {
      role: 'General Counsel & Compliance Officers',
      badge: 'REGULATORY COMPLIANCE FOCUS',
      points: [
        'One-click conformity dossier export for EU AI Act Article 14 (Human Oversight).',
        'FINRA and SEC Regulation FD audit trails with tamper-evident HMAC timestamps.',
        'Deterministic inference replay: mathematically reproduce any past decision in court.',
        'GDPR Articles 44–49 cross-border transfer guarantees with 0.00 byte leakage.'
      ],
      ctaText: 'Request Compliance Dossier'
    }
  };

  return (
    <div className="w-full bg-white text-slate-900 font-sans">

      {/* =====================================================================
          CHAPTER 01: WHAT NXπ IS (A Control Plane, Not An Agent Builder)
          Full-width, expansive Anthropic-style editorial canvas
          ===================================================================== */}
      <section 
        id="platform" 
        className="snap-panel w-full py-28 sm:py-36 border-t border-slate-200 bg-[#ffffff] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          {/* Chapter Monospace Index */}
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>CHAPTER 01 // INDEPENDENT AGENTOPS</span>
          </div>

          {/* Editorial Headline */}
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] max-w-4xl mb-8">
            A control plane, not another agent builder.
          </h2>

          {/* Lead Paragraph */}
          <p className="text-xl sm:text-2xl text-slate-700 leading-relaxed font-normal max-w-3xl mb-16">
            Hyperscalers govern agents inside their own cloud. Model vendors govern their own models. Open-source builders leave governance to you. 
            <strong className="text-slate-900 font-bold block mt-2">
              NXπ sits above all of them: self-hosted, provider-neutral, and open by protocol.
            </strong>
          </p>

          {/* Three Fundamental Guarantees (Large Architectural Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            
            {/* Card 1 */}
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-6 hover:border-emerald-400 transition-all shadow-xs">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-emerald-700 shadow-xs">
                  <Database className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 leading-snug">
                  Infrastructure, data, and models stay yours
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Deploy on an Azure estate defined in code or a single VM on any Docker host. Federate your corporate identity provider. Bring your own keys or run open-weight models locally.
                </p>
              </div>
              <div className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100/70 px-3 py-1.5 rounded-xl w-fit">
                SELF-HOSTED ONLY
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-6 hover:border-emerald-400 transition-all shadow-xs">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-emerald-700 shadow-xs">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 leading-snug">
                  Governance is part of execution
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Policy, approval, evaluation, and audit sit directly in the request path rather than in an analytics dashboard added after the fact. A CISO can verify each claim in a technical evaluation.
                </p>
              </div>
              <div className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100/70 px-3 py-1.5 rounded-xl w-fit">
                SUB-0.5MS REQUEST PATH
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-8 sm:p-10 rounded-3xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-6 hover:border-emerald-400 transition-all shadow-xs">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-emerald-700 shadow-xs">
                  <RefreshCw className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 leading-snug">
                  Every governed run can be reconstructed
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  Checkpoints, parked approvals, recorded tool results, and a chained HMAC audit make any algorithmic decision mathematically replayable months later with human evidence attached.
                </p>
              </div>
              <div className="text-xs font-mono font-bold text-emerald-800 bg-emerald-100/70 px-3 py-1.5 rounded-xl w-fit">
                DETERMINISTIC REPLAY
              </div>
            </div>

          </div>

          {/* Architectural Comparison Matrix (High-Contrast, WCAG AAA) */}
          <div className="rounded-3xl bg-slate-50 border-2 border-slate-200 p-8 sm:p-12 overflow-x-auto shadow-xs">
            <div className="min-w-[640px]">
              <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest mb-6">
                ARCHITECTURAL POSITIONING COMPARISON
              </div>
              
              <div className="grid grid-cols-4 gap-4 pb-4 border-b border-slate-200 text-xs font-mono font-bold text-slate-800">
                <div>CAPABILITY</div>
                <div>HYPERSCALER CLOUDS</div>
                <div>MODEL VENDORS</div>
                <div className="text-emerald-800">NXπ CONTROL PLANE</div>
              </div>

              <div className="divide-y divide-slate-200 text-sm">
                <div className="grid grid-cols-4 gap-4 py-4 items-center">
                  <div className="font-bold text-slate-900">Hosting Estate</div>
                  <div className="text-slate-500">Proprietary Cloud Lock-In</div>
                  <div className="text-slate-500">Vendor SaaS Infrastructure</div>
                  <div className="font-bold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>100% Self-Hosted (Azure / Docker)</span>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 py-4 items-center">
                  <div className="font-bold text-slate-900">Model Choice</div>
                  <div className="text-slate-500">Cloud-Restricted Catalog</div>
                  <div className="text-slate-500">Single Provider Only</div>
                  <div className="font-bold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Any Model (11 Providers + Local)</span>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 py-4 items-center">
                  <div className="font-bold text-slate-900">Key Custody</div>
                  <div className="text-slate-500">Cloud Managed Keys</div>
                  <div className="text-slate-500">Vendor Held Keys</div>
                  <div className="font-bold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Customer Exclusive Custody</span>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 py-4 items-center">
                  <div className="font-bold text-slate-900">Courtroom Replay</div>
                  <div className="text-slate-500">Log Excerpts Only</div>
                  <div className="text-slate-500">Black Box API Logs</div>
                  <div className="font-bold text-emerald-700 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Deterministic Bit-Exact Replay</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* =====================================================================
          CHAPTER 02: A GOVERNED RUN (Ten Stages, One Chain of Custody)
          Interactive 10-Stage Lifecycle Journey
          ===================================================================== */}
      <section 
        id="governed-run" 
        className="snap-panel w-full py-28 sm:py-36 border-t border-slate-200 bg-[#f8fafc] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>CHAPTER 02 // CHAIN OF CUSTODY</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] max-w-4xl mb-6">
            From request to replay: ten stages, one chain of custody.
          </h2>

          <p className="text-xl sm:text-2xl text-slate-700 leading-relaxed font-normal max-w-3xl mb-14">
            This is the lifecycle every chat turn, autonomous workflow, schedule, inbound agent-to-agent task, and coding-tool call shares. 
            Select any stage below to inspect its cryptographic verification telemetry.
          </p>

          {/* 10-Stage Horizontal Navigation Carousel / Stepper */}
          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2 mb-8">
            {runStages.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStage(idx)}
                  className={`p-3 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between h-24 ${
                    isActive
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md ring-2 ring-emerald-600/30'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <span className={`text-[11px] font-mono font-bold ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>
                    {stage.id}
                  </span>
                  <span className="text-xs font-bold leading-tight line-clamp-2">
                    {stage.title}
                  </span>
                  <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-white' : 'bg-slate-300'}`} />
                </button>
              );
            })}
          </div>

          {/* Active Stage Detailed Telemetry Console */}
          <div className="rounded-3xl bg-white border-2 border-slate-200 p-8 sm:p-12 shadow-sm">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-md bg-emerald-100 text-emerald-800 text-xs font-mono font-bold">
                    STAGE {runStages[activeStage].id} OF 10
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-500 uppercase">
                    ACTOR: {runStages[activeStage].actor}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2">
                  {runStages[activeStage].title}: {runStages[activeStage].subtitle}
                </h3>
              </div>

              <div className="flex items-center gap-2 self-start lg:self-auto">
                <span className="px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-mono font-bold">
                  STATUS: {runStages[activeStage].status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
              {/* Mechanism Description */}
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
                  EXECUTION MECHANISM
                </div>
                <p className="text-lg text-slate-700 leading-relaxed font-medium">
                  {runStages[activeStage].mechanism}
                </p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-600 space-y-1">
                  <div className="font-bold text-slate-900 mb-1">AUDIT EVIDENCE CAPTURE:</div>
                  <div>• Cryptographic SHA-256 state checkpoint stored in transactional outbox</div>
                  <div>• Sub-millisecond policy evaluation overhead directly in request pipeline</div>
                  <div>• 100% deterministic replay reconstruction supported indefinitely</div>
                </div>
              </div>

              {/* Live Simulated Telemetry Stream */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900 text-emerald-400 font-mono text-xs space-y-3 flex flex-col justify-between shadow-inner">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-slate-400 text-[10px]">
                    <span>LIVE CRYPTOGRAPHIC TELEMETRY</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  </div>
                  <div className="mt-3 text-slate-200 leading-relaxed break-all">
                    {runStages[activeStage].telemetry}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400">
                  Chain verification: HMAC-SHA256 valid // Signed under hardware enclave key
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================================
          CHAPTER 03: WHY IT IS HARD TO COPY (Six Built-in Moats)
          Interactive 6-Moat Architectural System
          ===================================================================== */}
      <section 
        id="architecture" 
        className="snap-panel w-full py-28 sm:py-36 border-t border-slate-200 bg-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>CHAPTER 03 // ARCHITECTURAL MOAT</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] max-w-4xl mb-6">
            Six properties that are built in, not bolted on.
          </h2>

          <p className="text-xl sm:text-2xl text-slate-700 leading-relaxed font-normal max-w-3xl mb-14">
            Most features in this market can be copied in a quarter. What resists replication is making approvals, replay, audit, and evaluations share one substrate.
          </p>

          {/* 6 Moats Interactive Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left 6-Tab Selector */}
            <div className="lg:col-span-5 space-y-3">
              {moats.map((moat, idx) => {
                const isSelected = activeMoat === idx;
                return (
                  <button
                    key={moat.title}
                    onClick={() => setActiveMoat(idx)}
                    className={`w-full p-5 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between ${
                      isSelected
                        ? 'bg-slate-50 border-emerald-600 shadow-md ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-mono font-bold text-emerald-700 uppercase">
                        {moat.badge}
                      </div>
                      <div className="text-base font-bold text-slate-900 mt-1">
                        {moat.title}
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 transition-transform ${isSelected ? 'text-emerald-700 translate-x-1' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Right Moat Detailed Blueprint Card */}
            <div className="lg:col-span-7 p-8 sm:p-12 rounded-3xl bg-slate-50 border-2 border-slate-200 flex flex-col justify-between space-y-8 shadow-sm">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono font-bold uppercase">
                  <span>MOAT 0{activeMoat + 1} // ENGINEERING VERIFICATION</span>
                </div>

                <h3 className="text-3xl font-extrabold text-slate-900">
                  {moats[activeMoat].title}
                </h3>

                <p className="text-lg text-slate-800 font-semibold leading-relaxed">
                  {moats[activeMoat].summary}
                </p>

                <p className="text-base text-slate-600 leading-relaxed font-normal">
                  {moats[activeMoat].details}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                  <span className="text-emerald-800 font-bold bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
                    {moats[activeMoat].metrics}
                  </span>
                  <button
                    onClick={onBriefingClick}
                    className="text-xs font-mono font-bold text-slate-900 hover:text-emerald-700 flex items-center gap-1.5 transition"
                  >
                    <span>Request Control Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================================
          CHAPTER 04: PLATFORM AT A GLANCE (Engineering Facts, Not Hype)
          Verifiable Metrics Counter Grid
          ===================================================================== */}
      <section 
        id="metrics" 
        className="snap-panel w-full py-28 sm:py-36 border-t border-slate-200 bg-[#f8fafc] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>CHAPTER 04 // ENGINEERING FACTS</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] max-w-4xl mb-6">
            Numbers you can check in an afternoon.
          </h2>

          <p className="text-xl sm:text-2xl text-slate-700 leading-relaxed font-normal max-w-3xl mb-16">
            Audited facts from our automated test suite and architecture register. Real engineering, not marketing claims.
          </p>

          {/* 6 Verifiable Metric Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="text-5xl sm:text-6xl font-black text-slate-900 font-mono tracking-tight">
                562
              </div>
              <div className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono">
                API Routes Under One Policy
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every single API route in the entire platform sits behind the same centralized cryptographic authorization check.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="text-5xl sm:text-6xl font-black text-emerald-700 font-mono tracking-tight">
                0
              </div>
              <div className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono">
                Handler-Level Permission Checks
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Down from 108 separate handler-level checks in legacy architectures. Zero chance of an engineer forgetting an authorization gate.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="text-5xl sm:text-6xl font-black text-slate-900 font-mono tracking-tight">
                164
              </div>
              <div className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono">
                Architecture Decisions (ADRs)
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every trade-off, isolation model, and protocol boundary is documented in formal architecture records for enterprise auditability.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="text-5xl sm:text-6xl font-black text-slate-900 font-mono tracking-tight">
                40,000+
              </div>
              <div className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono">
                Automated Test Suites
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Continuous automated testing covering route boundaries, regression evaluation, concurrency deadlocks, and HMAC audit chains.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="text-5xl sm:text-6xl font-black text-blue-700 font-mono tracking-tight">
                11 / 63
              </div>
              <div className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono">
                Model Providers & Catalog
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Native support for 11 providers (DeepSeek, Llama, Anthropic, OpenAI, Mistral, Azure, Bedrock) across 63 cataloged models.
              </p>
            </div>

            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xs space-y-3">
              <div className="text-5xl sm:text-6xl font-black text-slate-900 font-mono tracking-tight">
                52
              </div>
              <div className="text-sm font-bold text-slate-800 uppercase tracking-wider font-mono">
                Workflow Node Kinds
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Pre-built nodes for autonomous agents, schedules, conditional branches, human approval gates, and Model Context Protocol tools.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================================
          CHAPTER 05: WHERE IT APPLIES (Regulated Industries)
          Industry Blueprints Blocked by Risk Committees
          ===================================================================== */}
      <section 
        id="industries" 
        className="snap-panel w-full py-28 sm:py-36 border-t border-slate-200 bg-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>CHAPTER 05 // REGULATED INDUSTRIES</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] max-w-4xl mb-6">
            Built for the functions a risk committee has already blocked.
          </h2>

          <p className="text-xl sm:text-2xl text-slate-700 leading-relaxed font-normal max-w-3xl mb-14">
            Governed architectures engineered from mathematical mechanisms rather than vague marketing stories.
          </p>

          {/* Interactive Industry Switcher */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sector Tabs */}
            <div className="lg:col-span-5 space-y-3">
              {Object.entries(industries).map(([key, ind]) => {
                const isSelected = activeIndustry === key;
                return (
                  <button
                    key={key}
                    onClick={() => setActiveIndustry(key)}
                    className={`w-full p-5 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between ${
                      isSelected
                        ? 'bg-slate-50 border-emerald-600 shadow-md ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-mono font-bold text-emerald-700 uppercase">
                        {ind.tag}
                      </div>
                      <div className="text-base font-bold text-slate-900 mt-1">
                        {ind.name}
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 transition-transform ${isSelected ? 'text-emerald-700 translate-x-1' : 'text-slate-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Selected Industry Blueprint Card */}
            <div className="lg:col-span-7 p-8 sm:p-12 rounded-3xl bg-slate-50 border-2 border-slate-200 space-y-8 shadow-sm">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-md bg-emerald-100 text-emerald-800 text-xs font-mono font-bold uppercase">
                  {industries[activeIndustry].tag}
                </span>
                <h3 className="text-3xl font-extrabold text-slate-900">
                  {industries[activeIndustry].name}
                </h3>
              </div>

              {/* Problem / Risk Blocked */}
              <div className="space-y-2 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="text-xs font-mono font-bold text-rose-700 uppercase flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  <span>The Risk Committee Blocker:</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {industries[activeIndustry].challenge}
                </p>
              </div>

              {/* NXπ Governed Solution */}
              <div className="space-y-2 p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 shadow-xs">
                <div className="text-xs font-mono font-bold text-emerald-800 uppercase flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>The NXπ Sovereign Mechanism:</span>
                </div>
                <p className="text-sm text-slate-800 font-medium leading-relaxed">
                  {industries[activeIndustry].solution}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200">
                <button
                  onClick={onBriefingClick}
                  className="px-6 py-3 rounded-xl text-xs font-mono font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition shadow-sm flex items-center gap-2"
                >
                  <Lock className="w-4 h-4" />
                  <span>Request {industries[activeIndustry].name.split(' ')[0]} Blueprint</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================================
          CHAPTER 06: CHOOSE YOUR PATH (Audience Perspectives)
          Different Readers Need Different Evidence
          ===================================================================== */}
      <section 
        id="perspectives" 
        className="snap-panel w-full py-28 sm:py-36 border-t border-slate-200 bg-[#f8fafc] relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-800 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
            <span>CHAPTER 06 // AUDIENCE PERSPECTIVES</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.05] max-w-4xl mb-6">
            Different readers need different evidence.
          </h2>

          <p className="text-xl sm:text-2xl text-slate-700 leading-relaxed font-normal max-w-3xl mb-14">
            Whether you are evaluating threat models, defending balance sheet liability, or wiring MCP tools in code, here is your path.
          </p>

          {/* 4 Persona Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            <button
              onClick={() => setActivePersona('ciso')}
              className={`p-4 rounded-2xl border text-left transition font-mono text-xs font-bold ${
                activePersona === 'ciso'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              CISOs & Architects
            </button>

            <button
              onClick={() => setActivePersona('cxo')}
              className={`p-4 rounded-2xl border text-left transition font-mono text-xs font-bold ${
                activePersona === 'cxo'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              Enterprise Buyers
            </button>

            <button
              onClick={() => setActivePersona('developer')}
              className={`p-4 rounded-2xl border text-left transition font-mono text-xs font-bold ${
                activePersona === 'developer'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              Platform Developers
            </button>

            <button
              onClick={() => setActivePersona('legal')}
              className={`p-4 rounded-2xl border text-left transition font-mono text-xs font-bold ${
                activePersona === 'legal'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              General Counsel
            </button>
          </div>

          {/* Persona Card */}
          <div className="rounded-3xl bg-white border-2 border-slate-200 p-8 sm:p-12 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-700 uppercase">
                  {personas[activePersona].badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  {personas[activePersona].role}
                </h3>
              </div>

              <button
                onClick={onBriefingClick}
                className="px-6 py-3 rounded-xl text-xs font-mono font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition shadow-sm self-start sm:self-auto"
              >
                {personas[activePersona].ctaText}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {personas[activePersona].points.map((pt, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium leading-relaxed">{pt}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>


      {/* =====================================================================
          CHAPTER 07: ARCHITECTURE BRIEFING (Final Executive CTA)
          Cinematic Invitation: 90-Minute Technical Evaluation
          ===================================================================== */}
      <section 
        id="briefing" 
        className="snap-panel w-full py-28 sm:py-36 border-t border-slate-200 bg-white relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
          <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-br from-white via-emerald-50/30 to-slate-50 border-2 border-slate-200 shadow-md space-y-8">
            
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-mono font-bold uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>CONFIDENTIAL ENTERPRISE CONSULTATION</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                See every agent action authorised, approved, audited and replayed.
              </h2>
              <p className="text-lg text-slate-700 leading-relaxed font-normal">
                A 90-minute architecture briefing on your stack, or a technical evaluation on your infrastructure. No slides-only sessions.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
              <button
                onClick={onBriefingClick}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 transition-all shadow-md shadow-emerald-900/10 flex items-center justify-center gap-2 active:scale-95"
              >
                <Lock className="w-4 h-4 text-emerald-100" />
                <span>Book an Architecture Briefing</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  const elem = document.getElementById('governed-run');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm text-slate-800 hover:text-slate-950 bg-white border border-slate-300 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-xs"
              >
                <Play className="w-4 h-4 text-emerald-700" />
                <span>Walk Through a Governed Run</span>
              </button>
            </div>

            <div className="pt-6 border-t border-slate-200/80 font-mono text-xs text-slate-500">
              Operating Enclaves: Zurich • Frankfurt • New York • Tokyo • Singapore • 100% Self-Hosted
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}