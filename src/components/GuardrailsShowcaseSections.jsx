import React from 'react';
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
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">01 • Inbound Gates</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-[10px] font-mono font-bold">
                Pre-Egress
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-3">Request Sanitization</h3>
            <div className="flex flex-wrap gap-1.5">
              {['5 Injection Classes', '5 Jailbreak Scans', '11-Type PII Rewrite', 'Input Moderation', 'Confidence Thresholds'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500">
            Blocks hostile prompts prior to external model egress
          </div>
        </div>

        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">02 • Runtime Limits</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-white text-slate-950 text-[10px] font-mono font-bold">
                Circuit Breaker
              </span>
            </div>
            <h3 className="text-base font-bold text-white mb-3">Fixed Safety Sequence</h3>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {['1. Threshold Check', '2. Injection Filter', '3. PII / DLP Rewrite', '4. Rate & Loop Cap', '5. JSON Schema', '6. Isolated Sandbox'].map((step) => (
                <div
                  key={step}
                  className="px-2.5 py-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200"
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
          <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400">
            Exception noted: OpenAI Realtime voice calls provider directly today
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">03 • Output Gates</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-[10px] font-mono font-bold">
                Tripwires
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-3">Post-Execution Containment</h3>
            <div className="flex flex-wrap gap-1.5">
              {['JSON Schema Reject', 'Unauthorized Key Block', 'Tool Output DLP', 'HIPAA High-Conf Block', 'No-Net Sandbox'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="pt-3 border-t border-slate-100 text-[11px] font-mono text-slate-500">
            Middleware fails closed if guardrail policy cannot load
          </div>
        </div>
      </div>
    )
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
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <ShieldAlert className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                Available
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Direct &amp; Indirect Injections</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Screens user turns and retrieved external tool results against system-override patterns, instruction smuggling, and canary prompt leaks.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Limit: Pattern-based heuristics, not a learned ML classifier
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Shield className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                Tunable
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">5 Jailbreak Techniques Blocked</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Detects persona spoofing, roleplay circumvention, encoding obfuscation, policy extraction, and delimiter abuse prior to inference.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Strict block mode tunable via confidence threshold
          </p>
        </div>

        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <AlertTriangle className="w-5 h-5 text-white" />
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-800 text-slate-200">
                Strict Reject
              </span>
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">Schema &amp; Output Tripwires</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Post-execution JSON schema validators enforce structured outputs, reject unauthorized keys, and catch tampered tool call parameters.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-800">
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
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
              Tool-Traffic DLP Scanning
            </span>
            <ShieldCheck className="w-4 h-4 text-slate-900" />
          </div>
          {[
            { name: 'Inbound Argument Inspection', detail: 'Detects sensitive credentials or regulated identifiers inside outgoing tool parameters.' },
            { name: 'Returned Payload Scanning', detail: 'Inspects tool outputs before model context ingestion across enterprise integrations.' },
            { name: 'HIPAA Blocking Profile', detail: 'Automatically blocks high-confidence PHI matches under HIPAA compliance mode (logs elsewhere).' }
          ].map((item) => (
            <div key={item.name} className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5">
              <div className="text-xs font-bold text-slate-900">{item.name}</div>
              <div className="text-[11px] text-slate-600">{item.detail}</div>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
              Isolated Code Runner Sandbox
            </span>
            <Server className="w-4 h-4 text-white" />
          </div>
          {[
            { name: 'Read-Only Container Root', detail: 'Generated code runs ephemerally inside a locked container filesystem.' },
            { name: 'Zero Outbound Network Route', detail: 'Container network interface disabled—blocking SSRF and lateral network calls.' },
            { name: 'Safe Unavailable Default', detail: 'If the runner component is omitted, code execution disables cleanly rather than hitting the host.' }
          ].map((item) => (
            <div key={item.name} className="rounded-lg bg-slate-900 border border-slate-800 px-3.5 py-2.5">
              <div className="text-xs font-bold text-white">{item.name}</div>
              <div className="text-[11px] text-slate-300">{item.detail}</div>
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
      <div className="w-full space-y-4 my-auto">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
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
            <div key={item.code} className="rounded-lg border border-slate-200 bg-white p-3">
              <div className="text-[11px] font-mono font-bold text-slate-900">{item.code}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{item.rule}</div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2 text-slate-900 font-bold">
            <Globe className="w-4 h-4" />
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
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Lock className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                Available
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Versioned AES-256-GCM Vault</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Provider API keys, OAuth tokens, connector secrets, and webhook signing secrets are encrypted at rest with versioned rotation procedures.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Content stores use host disk/DB encryption (no customer HSM)
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Database className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                DPA Sweeps
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Per-Store Retention Policies</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Configurable org retention windows cover chats, attachments, working memory, voice audio, and sampled decision logs cleanly.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Off by default; operator configures DPA schedules per store
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <CheckCircle2 className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                DPA Erasure
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Admin Erasure &amp; Memory Purge</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Removes database records, deletes attached blob objects, purges scoped user memory cleanly, and anonymizes linked audit keys.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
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
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 my-auto">
        {[
          {
            metric: 'RATE LIMITING',
            title: 'Redis Token Velocity Caps',
            desc: 'Sliding-window throttles halt runaway loops and automated floods before provider rate penalties trigger.',
            badge: 'Redis Enforced'
          },
          {
            metric: 'RUNAWAY GUARD',
            title: 'Max Tool Calls Per Run',
            desc: 'Stops infinite tool retry loops cleanly after policy-defined invocation thresholds.',
            badge: 'Circuit Breaker'
          },
          {
            metric: 'PRE-FLIGHT CAP',
            title: 'Hard Budget Reservations',
            desc: 'Pre-allocates spend quota prior to model invocation and stops requests at 100% exhaustion.',
            badge: 'Zero Overage',
            dark: true
          }
        ].map((card) => (
          <div
            key={card.metric}
            className={`rounded-lg p-5 border flex flex-col justify-between space-y-3 ${
              card.dark ? 'bg-slate-950 text-white border-slate-800' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg ${
                    card.dark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {card.metric}
                </span>
                <Gauge className={`w-4 h-4 ${card.dark ? 'text-white' : 'text-slate-600'}`} />
              </div>
              <h3 className={`text-base font-bold mb-1.5 ${card.dark ? 'text-white' : 'text-slate-900'}`}>{card.title}</h3>
              <p className={`text-xs leading-relaxed ${card.dark ? 'text-slate-300' : 'text-slate-600'}`}>{card.desc}</p>
            </div>
            <div className={`pt-3 border-t text-[11px] font-mono ${card.dark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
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
          { metric: '8 Policies', label: 'Automatic Protection' },
          { metric: '1 Key', label: 'Instant Onboarding' },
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
      <div className="w-full space-y-4 my-auto">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { name: 'SOC 2', total: '9 Controls', breakdown: '1 In Place · 7 Partial · 1 Gap (Type I planned in 6m)' },
            { name: 'GDPR & DPA', total: '11 Controls', breakdown: '6 Partial · 5 Gap (retention, masking & isolation)' },
            { name: 'DPDP (India)', total: '20 Controls', breakdown: '1 In Place · 6 Partial · 13 Not Built (~55 eng-wks)' },
            { name: 'HIPAA', total: '13 Controls', breakdown: '1 In Place · 8 Partial · 4 Gap (tool DLP block mode)' },
            { name: 'PCI DSS', total: '3 Controls', breakdown: '1 Partial · 2 Out of Scope (not a CDE)' }
          ].map((fw) => (
            <div key={fw.name} className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between">
              <div>
                <div className="text-sm font-bold text-slate-900 mb-1">{fw.name}</div>
                <div className="text-xs font-mono font-bold text-slate-700 mb-2">{fw.total}</div>
              </div>
              <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-100 leading-snug">
                {fw.breakdown}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2 text-slate-900 font-bold">
            <Hash className="w-4 h-4" />
            <span>Disclosure: Available never means switched on; OWASP Web/LLM self-assessments exist, external pen test &amp; SOC 2 planned</span>
          </div>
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
