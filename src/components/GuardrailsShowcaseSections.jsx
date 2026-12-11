import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Database,
  Gauge,
  Globe,
  Hash,
  Lock,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';
import SolutionShowcaseCarousel, {
  ProductivityComparisonVisual,
  RoleAccountabilityVisual,
  ShowcaseStatStrip
} from './SolutionShowcaseCarousel';
import { PILLAR_BENEFITS } from '../data/pillarBenefitsData';

const guardrailsBenefits = PILLAR_BENEFITS.guardrails;

const GUARDRAILS_ROLE_DETAILS = {
  CISO: 'Every prompt, tool argument, and generated output passes fail-closed inline threat & PII inspection.',
  CFO: 'Hard spend brakes, token velocity ceilings, and infinite-loop circuit breakers prevent runaway inference bills.',
  CIO: 'Protect every application pre-egress cleanly without custom wrapper plumbing across teams.',
  RISK: 'Explicit Built, Partial, and Not Claimed statuses mapped transparently across 56 regulatory controls.'
};

const PIPELINE_STAGES = [
  {
    id: 'threshold',
    stage: 'Inbound',
    title: 'Threshold & Moderation Check',
    summary: 'Validates org policy load and input moderation before inference; middleware fails closed if configuration is unavailable.',
    guarantees: 'Per-org sensitivity thresholds · Fail-closed policy boot · Zero unvalidated pass-through'
  },
  {
    id: 'injection',
    stage: 'Inbound',
    title: 'Injection & Jailbreak Filter',
    summary: 'Evaluates prompts and retrieved tool strings across 5 injection classes and 5 jailbreak patterns prior to model egress.',
    guarantees: 'System override block · Instruction smuggling · Persona spoofing · Canary leak prevention'
  },
  {
    id: 'pii-dlp',
    stage: 'Pre-Egress',
    title: '11-Type PII & Tool DLP Scrub',
    summary: 'Rewrites Verhoeff-checked Aadhaar, PAN, GSTIN, cards, IBAN, SSN, email, phone, and secrets synthetically pre-egress.',
    guarantees: '11 synthetic detectors · Tool argument DLP · Strict HIPAA high-confidence PHI blocking'
  },
  {
    id: 'brakes',
    stage: 'Runtime',
    title: 'Rate, Spend & Loop Caps',
    summary: 'Enforces Redis token-velocity throttles, hard budget reservations, and max-tool-calls per run to stop recursion.',
    guarantees: 'Sliding-window tokens/min cap · Hard cost ceiling · Bounded tool retry loops'
  },
  {
    id: 'schema',
    stage: 'Post-Run',
    title: 'JSON Schema Output Gate',
    summary: 'Validates generated payloads against strict schemas and rejects unauthorized keys or drifted structures cleanly.',
    guarantees: 'Typed schema conformance · Unauthorized key rejection · Output DLP scan'
  },
  {
    id: 'sandbox',
    stage: 'Execution',
    title: 'Isolated No-Net Code Sandbox',
    summary: 'Runs agent-generated code inside a read-only container with zero outbound network routing; disables execution if absent.',
    guarantees: 'Read-only filesystem · Network egress disabled · Zero host execution fallback'
  }
];

const SafetyPipelineInteractiveVisual = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = PIPELINE_STAGES[selectedIdx];

  return (
    <div className="w-full space-y-6 my-auto">
      {/* Horizontal Connected Pipeline Rail */}
      <div className="border border-slate-200 bg-white">
        <div className="px-5 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-slate-900">
            Interactive In-Path Execution Order
          </span>
          <span className="text-slate-500">Click any gate to inspect deterministic behavior</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {PIPELINE_STAGES.map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`p-4 text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                  active ? 'bg-slate-950 text-white' : 'bg-white text-slate-900 hover:bg-slate-50'
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-wider ${active ? 'text-slate-400' : 'text-slate-400'}`}>
                  {item.stage}
                </span>
                <span className="text-xs font-bold leading-snug">{item.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hairline Detail Readout + Inbound/Output Spec Table */}
      <div className="border border-slate-200 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 bg-white">
        <div className="lg:col-span-7 p-6 flex flex-col justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Selected Gate · {current.stage}
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{current.title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{current.summary}</p>
          </div>
          <div className="pt-3 border-t border-slate-100 text-xs font-medium text-slate-800">
            {current.guarantees}
          </div>
        </div>

        <div className="lg:col-span-5 p-6 divide-y divide-slate-100 flex flex-col justify-center">
          <div className="pb-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Execution Boundary</div>
            <div className="text-xs text-slate-700 leading-relaxed">
              Applies uniformly across text, image prompts, RAG payloads, and tool invocations without app code rewrites.
            </div>
          </div>
          <div className="pt-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">Explicit Exception</div>
            <div className="text-xs text-slate-600 leading-relaxed">
              OpenAI Realtime voice sessions stream directly to provider endpoints today.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const GUARDRAILS_SLIDES = [
  {
    id: 'guardrails-pipeline',
    buttonLabel: 'Safety Pipeline',
    isFeature: true,
    headline: 'Pre- and post-execution inspection before tokens leave or act.',
    description:
      'Every text, image, and tool call passes deterministic threat, PII, DLP, schema, and circuit-breaker checks in order—neutralizing risk inside the request path.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Fail-Closed', label: 'Middleware Guarantee' },
          { metric: 'Pre + Post', label: 'Prompt & Output Gates' },
          { metric: '0 Rewrites', label: 'Drop-In Enforcement' }
        ]}
      />
    ),
    renderBottom: () => <SafetyPipelineInteractiveVisual />
  },
  {
    id: 'guardrails-injection-defense',
    buttonLabel: 'Injection Defense',
    isFeature: true,
    headline: 'Fail-closed prompt injection and recursive jailbreak screening.',
    description:
      'Deterministic WASM and heuristic detectors scan prompts and tool outputs across five injection classes and five jailbreak patterns with org-tunable thresholds.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '5 + 5', label: 'Injection & Jailbreak Classes' },
          { metric: 'Confidence', label: 'Per-Org Thresholds' },
          { metric: 'Fail-Closed', label: 'Strict Enforcement' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 my-auto bg-white">
        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Available</span>
              <ShieldAlert className="w-4 h-4 text-slate-900" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Direct &amp; Indirect Injections</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Screens user turns and retrieved external tool results against system-override patterns, instruction smuggling, and canary prompt leaks.
            </p>
          </div>
          <p className="text-[11px] text-slate-500 pt-3 border-t border-slate-100">
            Limit: Pattern-based heuristics, not a learned ML classifier
          </p>
        </div>

        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Tunable</span>
              <Shield className="w-4 h-4 text-slate-900" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">5 Jailbreak Techniques Blocked</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Detects persona spoofing, roleplay circumvention, encoding obfuscation, policy extraction, and delimiter abuse prior to inference.
            </p>
          </div>
          <p className="text-[11px] text-slate-500 pt-3 border-t border-slate-100">
            Strict block mode tunable via org confidence threshold
          </p>
        </div>

        <div className="bg-slate-950 text-white p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Strict Reject</span>
              <AlertTriangle className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Schema &amp; Output Tripwires</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Post-execution JSON schema validators enforce structured outputs, reject unauthorized keys, and catch tampered tool call parameters.
            </p>
          </div>
          <p className="text-[11px] text-slate-400 pt-3 border-t border-slate-800">
            Fails closed whenever settings or schemas fail validation
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'guardrails-dlp-runner',
    buttonLabel: 'Tool DLP & Sandbox',
    isFeature: true,
    headline: 'Scan tool payloads cleanly and isolate agent-generated code.',
    description:
      'Tool inputs and responses are inspected for confidential leakage with strict blocking under HIPAA mode, while generated code runs inside a zero-network container.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'HIPAA Block', label: 'High-Conf Tool DLP' },
          { metric: 'No-Network', label: 'Read-Only Runner' },
          { metric: '0 Host Exec', label: 'Fails Closed Safely' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200 my-auto bg-white">
        <div className="p-6 divide-y divide-slate-100">
          <div className="flex items-center justify-between pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900">Tool-Traffic DLP Scanning</span>
            <ShieldCheck className="w-4 h-4 text-slate-900" />
          </div>
          {[
            { name: 'Inbound Argument Inspection', detail: 'Detects sensitive credentials or regulated identifiers inside outgoing tool parameters.' },
            { name: 'Returned Payload Scanning', detail: 'Inspects tool outputs before model context ingestion across enterprise integrations.' },
            { name: 'HIPAA Blocking Profile', detail: 'Automatically blocks high-confidence PHI matches under HIPAA compliance mode (logs elsewhere).' }
          ].map((item) => (
            <div key={item.name} className="py-3.5">
              <div className="text-xs font-bold text-slate-900 mb-0.5">{item.name}</div>
              <div className="text-xs text-slate-600 leading-relaxed">{item.detail}</div>
            </div>
          ))}
        </div>

        <div className="bg-slate-950 text-white p-6 divide-y divide-slate-800">
          <div className="flex items-center justify-between pb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Isolated Code Runner Sandbox</span>
            <Server className="w-4 h-4 text-white" />
          </div>
          {[
            { name: 'Read-Only Container Root', detail: 'Generated code runs ephemerally inside a locked container filesystem.' },
            { name: 'Zero Outbound Network Route', detail: 'Container network interface disabled—blocking SSRF and lateral network calls.' },
            { name: 'Safe Unavailable Default', detail: 'If the runner component is omitted, code execution disables cleanly rather than hitting the host.' }
          ].map((item) => (
            <div key={item.name} className="py-3.5">
              <div className="text-xs font-bold text-white mb-0.5">{item.name}</div>
              <div className="text-xs text-slate-300 leading-relaxed">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'guardrails-pii-masking',
    buttonLabel: '11-Type PII Mask',
    isFeature: true,
    headline: 'Eleven PII and secret detectors scrubbing prompts prior to egress.',
    description:
      'Rewrites Aadhaar (Verhoeff-checked), PAN, GSTIN, cards, IBAN, SSN, email, phone, IP, and credentials synthetically before payloads reach external model endpoints.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '11 Detectors', label: 'Synthetic Token Rewrite' },
          { metric: 'Verhoeff', label: 'Aadhaar Checksum' },
          { metric: 'Pre-Egress', label: 'Prompt Scrubber' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 divide-y divide-slate-200 my-auto bg-white">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y divide-slate-200">
          {[
            { code: 'IN-AADHAAR', rule: 'Verhoeff validated' },
            { code: 'IN-PAN', rule: 'Tax ID regex + context' },
            { code: 'IN-GSTIN', rule: '15-char checksum' },
            { code: 'CREDIT CARDS', rule: 'Luhn validated' },
            { code: 'IBAN / SWIFT', rule: 'Banking accounts' },
            { code: 'US-SSN', rule: 'National identity' },
            { code: 'EMAIL & PHONE', rule: 'Contact redaction' },
            { code: 'IP ADDRESS', rule: 'Infra masking' },
            { code: 'AWS SECRETS', rule: 'Key pattern block' },
            { code: 'OAUTH TOKENS', rule: 'Bearer detection' },
            { code: 'REPO SECRETS', rule: 'Source credentials' },
            { code: 'CUSTOM REGEX', rule: 'Org policies' }
          ].map((item) => (
            <div key={item.code} className="p-4">
              <div className="text-xs font-bold text-slate-900">{item.code}</div>
              <div className="text-[11px] text-slate-500 mt-1">{item.rule}</div>
            </div>
          ))}
        </div>

        <div className="px-5 py-3.5 bg-slate-50/60 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-900 font-semibold">
            <Globe className="w-4 h-4 shrink-0" />
            <span>Status: Partial — Off by default until switched on per org; masks user prompts before model call</span>
          </div>
          <span className="text-slate-500">Stored history, files &amp; exports rely on retention policy</span>
        </div>
      </div>
    )
  },
  {
    id: 'guardrails-crypto-dpa',
    buttonLabel: 'Crypto & DPA',
    isFeature: true,
    headline: 'AES-256-GCM credential vaulting and Data Processing retention sweeps.',
    description:
      'Connector secrets, provider keys, and webhooks encrypt with versioned AES-256-GCM keys while scheduled per-store retention and admin erasure enforce DPA obligations.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'AES-256', label: 'GCM Secret Vault' },
          { metric: '5 Stores', label: 'DPA Retention Sweeps' },
          { metric: 'Audited', label: 'Org Data Erasure' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 my-auto bg-white">
        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Available</span>
              <Lock className="w-4 h-4 text-slate-900" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Versioned AES-256-GCM Vault</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Provider API keys, OAuth tokens, connector secrets, and webhook signing secrets are encrypted at rest with versioned rotation procedures.
            </p>
          </div>
          <p className="text-[11px] text-slate-500 pt-3 border-t border-slate-100">
            Content stores use host disk/DB encryption (no customer HSM)
          </p>
        </div>

        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">DPA Sweeps</span>
              <Database className="w-4 h-4 text-slate-900" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Per-Store Retention Policies</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Configurable org retention windows cover chats, attachments, working memory, voice audio, and sampled decision logs cleanly.
            </p>
          </div>
          <p className="text-[11px] text-slate-500 pt-3 border-t border-slate-100">
            Off by default; operator configures DPA schedules per store
          </p>
        </div>

        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">DPA Erasure</span>
              <CheckCircle2 className="w-4 h-4 text-slate-900" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Admin Erasure &amp; Memory Purge</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Removes database records, deletes attached blob objects, purges scoped user memory cleanly, and anonymizes linked audit keys.
            </p>
          </div>
          <p className="text-[11px] text-slate-500 pt-3 border-t border-slate-100">
            Administrator-driven deletion; export omits select internal stores
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'guardrails-brakes',
    buttonLabel: 'Rate & Loop Brakes',
    isFeature: true,
    headline: 'Token velocity throttles, spend brakes, and infinite-loop cutoffs.',
    description:
      'Prevent runaway recursion, prompt-flood bursts, and unbudgeted token consumption using per-minute ceiling caps and strict hop limits inside every execution.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Velocity', label: 'Tokens / Min Ceiling' },
          { metric: 'Loop Guard', label: 'Tool-Hop Cutoffs' },
          { metric: 'Hard Stop', label: 'Per-User & Org Cap' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 my-auto bg-white">
        {[
          {
            metric: 'Rate Limiting',
            title: 'Redis Token Velocity Caps',
            desc: 'Sliding-window throttles halt runaway loops and automated floods before provider rate penalties trigger.',
            badge: 'Redis Enforced'
          },
          {
            metric: 'Runaway Guard',
            title: 'Max Tool Calls Per Run',
            desc: 'Stops infinite tool retry loops cleanly after policy-defined invocation thresholds.',
            badge: 'Circuit Breaker'
          },
          {
            metric: 'Pre-Flight Cap',
            title: 'Hard Budget Reservations',
            desc: 'Pre-allocates spend quota prior to model invocation and stops requests at 100% exhaustion.',
            badge: 'Zero Overage',
            dark: true
          }
        ].map((card) => (
          <div
            key={card.metric}
            className={`p-6 flex flex-col justify-between gap-4 ${
              card.dark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[11px] font-bold uppercase tracking-wider ${card.dark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {card.metric}
                </span>
                <Gauge className={`w-4 h-4 ${card.dark ? 'text-white' : 'text-slate-600'}`} />
              </div>
              <h3 className={`text-base font-bold mb-2 ${card.dark ? 'text-white' : 'text-slate-900'}`}>{card.title}</h3>
              <p className={`text-xs leading-relaxed ${card.dark ? 'text-slate-300' : 'text-slate-600'}`}>{card.desc}</p>
            </div>
            <div className={`pt-3 border-t text-[11px] font-medium ${card.dark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
              {card.badge}
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'guardrails-productivity',
    buttonLabel: 'Productivity',
    isFeature: true,
    headline: 'Eliminate brittle per-app safety wrappers without rewriting code.',
    description:
      'Replace custom regex scripts, secret injectors, and manual compliance boilerplate across individual apps with one centralized runtime guardrail layer.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '11', label: 'PII Entity Detectors' },
          { metric: '1 Gate', label: 'Unified Safety Path' },
          { metric: '0', label: 'App Code Rewrites' }
        ]}
      />
    ),
    renderBottom: () => (
      <ProductivityComparisonVisual
        productivity={guardrailsBenefits.productivity}
        beforeDetail="Teams re-implement PII regexes, spend brakes, and injection checks per microservice."
        afterDetail="Every endpoint inherits injection scanning, PII scrubbing, and hard brakes automatically."
      />
    )
  },
  {
    id: 'guardrails-compliance',
    buttonLabel: 'SOC 2 · DPDP · GDPR',
    isFeature: true,
    headline: '56 controls mapped honestly across SOC 2, DPDP (India), GDPR, DPA, HIPAA & PCI.',
    description:
      'Every guardrail links transparently to Built, Partial, and Not Claimed statuses—with opt-in defaults stated upfront and 0 overstated compliance badges.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '56', label: 'Mapped Controls' },
          { metric: '5 + DPA', label: 'Regulatory Scopes' },
          { metric: 'Explicit', label: 'Opt-In Defaults' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 divide-y divide-slate-200 my-auto bg-white">
        <div className="grid grid-cols-1 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          {[
            { name: 'SOC 2', total: '9 Controls', breakdown: '1 In Place · 7 Partial · 1 Gap (Type I planned in 6m)' },
            { name: 'GDPR & DPA', total: '11 Controls', breakdown: '6 Partial · 5 Gap (retention, masking & isolation)' },
            { name: 'DPDP (India)', total: '20 Controls', breakdown: '1 In Place · 6 Partial · 13 Not Built (~55 eng-wks)' },
            { name: 'HIPAA', total: '13 Controls', breakdown: '1 In Place · 8 Partial · 4 Gap (tool DLP block mode)' },
            { name: 'PCI DSS', total: '3 Controls', breakdown: '1 Partial · 2 Out of Scope (not a CDE)' }
          ].map((fw) => (
            <div key={fw.name} className="p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-slate-900 mb-0.5">{fw.name}</div>
                <div className="text-xs font-semibold text-slate-700">{fw.total}</div>
              </div>
              <div className="text-[11px] text-slate-500 pt-3 border-t border-slate-100 leading-snug">
                {fw.breakdown}
              </div>
            </div>
          ))}
        </div>

        <div className="px-5 py-3.5 bg-slate-50/60 flex items-center gap-2 text-xs text-slate-900 font-semibold">
          <Hash className="w-4 h-4 shrink-0" />
          <span>Disclosure: Available never means switched on; OWASP Web/LLM self-assessments exist, external pen test &amp; SOC 2 planned</span>
        </div>
      </div>
    )
  },
  {
    id: 'guardrails-stakeholders',
    buttonLabel: 'Stakeholder View',
    isFeature: true,
    headline: 'Runtime safety aligned for CISO, CFO, CIO, and Risk leadership.',
    description:
      'Security gets ordered inspection, Finance enforces zero-markup budgets, IT unifies safety enforcement cleanly, and Risk sees every open control gap honestly.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '4', label: 'Stakeholder Views' },
          { metric: '0%', label: 'Token Cost Markup' },
          { metric: '56', label: 'Control Evidence Map' }
        ]}
      />
    ),
    renderBottom: () => (
      <RoleAccountabilityVisual
        cards={guardrailsBenefits.role.cards}
        roleDetails={GUARDRAILS_ROLE_DETAILS}
      />
    )
  }
];

export const GuardrailsShowcaseCarousel = () => (
  <SolutionShowcaseCarousel slides={GUARDRAILS_SLIDES} />
);
