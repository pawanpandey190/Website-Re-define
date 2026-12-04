import React from 'react';
import {
  CheckCircle2,
  Database,
  Globe,
  Hash,
  Key,
  Lock,
  Server,
  Shield,
  Terminal
} from 'lucide-react';
import SolutionShowcaseCarousel, {
  OrganizationIsolationVisual,
  ProductivityComparisonVisual,
  RoleAccountabilityVisual,
  ScalabilityMetricsVisual,
  ShowcaseStatStrip
} from './SolutionShowcaseCarousel';
import { PILLAR_BENEFITS } from '../data/pillarBenefitsData';

const guardrailsBenefits = PILLAR_BENEFITS.guardrails;

const GUARDRAILS_ROLE_DETAILS = {
  CISO: 'Every prompt, channel, and tool call passes ordered inspection with zero unmonitored egress.',
  CFO: 'Hard spend limits and quota ceilings enforce cost predictability with zero token markup.',
  CIO: 'Eleven cloud and local model adapters unified behind one policy gateway and failover engine.',
  RISK: 'Explicit control statuses across 56 framework checks with named open conditions surfaced upfront.'
};

const GUARDRAILS_SLIDES = [
  {
    id: 'guardrails-pipeline',
    buttonLabel: 'Gateway Flow',
    isFeature: true,
    headline: 'Seven entry channels crossing one ordered inspection pipeline.',
    description:
      'Every prompt, IDE session, workflow, and tool call passes identity checks, injection scanning, PII masking, and quota caps before leaving your perimeter.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '7', label: 'Ingress Surfaces' },
          { metric: '1', label: 'Ordered Check Pipeline' },
          { metric: '63', label: 'Catalogued Models' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">01 • Ingress</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-[10px] font-mono font-bold">
                Scoped Keys Only
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-3">7 Customer Surfaces</h3>
            <div className="flex flex-wrap gap-1.5">
              {['Chat & Agents', 'Workflows', 'Claude Code', 'Cursor', 'MCP', 'A2A', '88 Webhooks'].map((tag) => (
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
            Personal API keys disallowed inside enterprise flow
          </div>
        </div>

        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">02 • In-Path Gates</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-white text-slate-950 text-[10px] font-mono font-bold">
                Deterministic
              </span>
            </div>
            <h3 className="text-base font-bold text-white mb-3">Ordered Check Sequence</h3>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {['1. IdP + MFA', '2. Single Policy', '3. Injection Scan', '4. PII / DLP Mask', '5. Hard Spend Cap', '6. 8-Rule Failover'].map((step) => (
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
            Real-time voice excluded today
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase">03 • Containment</span>
              <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-[10px] font-mono font-bold">
                Your Keys
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-3">Controlled Model Egress</h3>
            <div className="flex flex-wrap gap-1.5">
              {['11 Model Adapters', '63 Models', 'Local Ollama', 'No-Net Code Runner', 'AES-256-GCM Keys'].map((tag) => (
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
            Zero cloud vendor lock-in or shared token routing
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'guardrails-organization',
    buttonLabel: 'Organization',
    isFeature: false,
    headline: 'Eliminate personal API keys and shadow prompts across teams.',
    description:
      'One unified perimeter brings PII redaction, scoped org credentials, and 56-framework control evidence to every endpoint immediately.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '100%', label: 'In-Path Inspection' },
          { metric: '0', label: 'Personal Key Bypass' },
          { metric: '56', label: 'Mapped Controls' }
        ]}
      />
    ),
    renderBottom: () => (
      <OrganizationIsolationVisual
        organization={guardrailsBenefits.organization}
        footerNote="Single Boundary Across Enterprise"
      />
    )
  },
  {
    id: 'guardrails-identity',
    buttonLabel: 'Identity & Keys',
    isFeature: true,
    headline: 'Your corporate directory and scoped organisational keys.',
    description:
      'SAML 2.0, OIDC directory presets, TOTP step-up verification, and human-bound hashed API keys keep session access strictly accountable.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'SAML 2.0', label: 'Signed Assertions' },
          { metric: '7 Presets', label: 'OIDC Directories' },
          { metric: 'Overlap', label: 'Key Rotation' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Key className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-slate-900 text-white">
                Available
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">SAML 2.0 &amp; OIDC Federation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Signed SAML assertions plus presets for Okta, Auth0, Keycloak, OneLogin, Ping, Microsoft Entra, and Google.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Limit: No SAML encrypted assertions or single logout
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Shield className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-slate-900 text-white">
                Partial
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Multi-Factor &amp; Step-Up</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              TOTP, backup codes, and email OTP; step-up verification enforced for break-glass ops and dual approvals.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Limit: MFA requirement &amp; lockout ship off by default
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Terminal className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-slate-900 text-white">
                Available
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Organisation API Keys</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Scoped, hashed keys requiring expiry and overlap rotation; permissions re-verified on every decision.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Keys always trace back to a human holder identity
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'guardrails-role',
    buttonLabel: 'Role Value',
    isFeature: false,
    headline: 'Hard guardrails tailored for CISO, CFO, CIO, and Risk teams.',
    description:
      'Security teams get uniform inline blocking, finance enforces zero-markup budgets, and engineering connects eleven providers through one gateway.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '4', label: 'Executive Views' },
          { metric: '0%', label: 'Token Cost Markup' },
          { metric: '1', label: 'Unified Policy Engine' }
        ]}
      />
    ),
    renderBottom: () => (
      <RoleAccountabilityVisual
        cards={guardrailsBenefits.role.cards}
        roleDetails={GUARDRAILS_ROLE_DETAILS}
      />
    )
  },
  {
    id: 'guardrails-pii-crypto',
    buttonLabel: 'PII & Crypto',
    isFeature: true,
    headline: 'Encrypted provider keys, Verhoeff PII masking, and region pinning.',
    description:
      'Credentials use AES-256-GCM application encryption while Aadhaar, PAN, GSTIN, cards, IBAN, and SSN are masked before prompt egress.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'AES-256', label: 'GCM Secret Storage' },
          { metric: 'DPDP', label: 'Aadhaar & PAN Mask' },
          { metric: 'Pinned', label: 'Regional Residency' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Lock className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                Available
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Encrypted At Rest</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Connector credentials, provider keys, OAuth tokens, and webhook secrets are encrypted with versioned keys and rotation.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Limit: Content relies on host disk/DB encryption (no HSM)
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Globe className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                Partial
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Pre-Egress PII Masking</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Detects and masks Aadhaar (Verhoeff), PAN, GSTIN, credit cards, IBAN, SSN, email, and phone prior to external calls.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Covers prompts when enabled; off by default per org
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Server className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                Available
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Retention &amp; Region Pinning</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Configurable org retention schedules with blob erasure; Azure Bicep templates pin storage and compute to your region.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Erasure is admin-driven rather than self-service
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'guardrails-productivity',
    buttonLabel: 'Productivity',
    isFeature: false,
    headline: 'Ship Claude Code, Cursor, and apps with zero custom wrappers.',
    description:
      'Replace per-team API proxy plumbing with one organisational gateway featuring eight automated failover policies from day one.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '8', label: 'Failover Policies' },
          { metric: 'Day 1', label: 'Coding Tool Ready' },
          { metric: '0', label: 'App Code Rewrites' }
        ]}
      />
    ),
    renderBottom: () => (
      <ProductivityComparisonVisual
        productivity={guardrailsBenefits.productivity}
        beforeDetail="Every product team builds brittle rate limits, secret injectors, and audit loggers."
        afterDetail="Teams authenticate once with scoped org keys and inherit guardrails immediately."
      />
    )
  },
  {
    id: 'guardrails-audit-runtime',
    buttonLabel: 'Audit & Runtime',
    isFeature: true,
    headline: 'HMAC audit chains paired with WASM prompt-injection defense.',
    description:
      'Append-only SIEM log streaming combines with deterministic prompt-injection screening and mandatory release evaluation gates.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'HMAC', label: 'SHA-256 Chain' },
          { metric: 'WASM', label: 'Injection Filter' },
          { metric: 'SIEM', label: 'Splunk · Sentinel' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
              Tamper-Evident Audit Chain
            </span>
            <Hash className="w-4 h-4 text-slate-900" />
          </div>
          {[
            { name: 'HMAC-SHA256 Digest Links', detail: 'Each decision event commits the prior record hash.' },
            { name: 'Append-Only SIEM Export', detail: 'At-least-once delivery to Splunk, Datadog, or Sentinel.' },
            { name: 'Nightly Chain Verification', detail: 'Scheduled continuity checks validate ledger integrity.' }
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
              Runtime Defense Controls
            </span>
            <CheckCircle2 className="w-4 h-4 text-white" />
          </div>
          {[
            { name: 'Kernel Policy Gateway', detail: 'Prompts, images, and tools pass local checks; keys stay in enclave.' },
            { name: 'WASM & Vector Injection Scan', detail: 'Detects direct and indirect prompt injections pre-execution.' },
            { name: 'Pre-Release Eval Gate', detail: 'Prompts and tool schemas must clear test suites before promotion.' }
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
    id: 'guardrails-scale',
    buttonLabel: 'Scalability',
    isFeature: false,
    headline: 'Expand across eleven adapters and sixty-three models safely.',
    description:
      'Four cascading quota tiers, local Ollama fallback, and automatic model succession keep traffic resilient under growing demand.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '11', label: 'Model Adapters' },
          { metric: '63', label: 'Catalogued Models' },
          { metric: '4 Tiers', label: 'Quota Cascade' }
        ]}
      />
    ),
    renderBottom: () => (
      <ScalabilityMetricsVisual
        scalability={guardrailsBenefits.scalability}
        note="Automatic failover and velocity limits applied consistently across providers"
      />
    )
  },
  {
    id: 'guardrails-compliance',
    buttonLabel: 'Compliance Map',
    isFeature: true,
    headline: 'Fifty-six mapped framework controls with honest assurance status.',
    description:
      'Track SOC 2, GDPR, HIPAA, PCI DSS, and DPDP (India) readiness transparently across In Place, Partial, and Not Claimed gaps today.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '56', label: 'Mapped Controls' },
          { metric: '5', label: 'Compliance Frameworks' },
          { metric: '0', label: 'Overstated Claims' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full space-y-4 my-auto">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { name: 'SOC 2', total: '9 Controls', breakdown: '1 In Place · 7 Partial · 1 Gap' },
            { name: 'GDPR', total: '11 Controls', breakdown: '0 In Place · 6 Partial · 5 Gap' },
            { name: 'HIPAA', total: '13 Controls', breakdown: '1 In Place · 8 Partial · 4 Gap' },
            { name: 'PCI DSS', total: '3 Controls', breakdown: '1 Partial · 2 Out of Scope' },
            { name: 'DPDP (India)', total: '20 Controls', breakdown: '1 In Place · 6 Partial · 13 Gap' }
          ].map((fw) => (
            <div key={fw.name} className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between">
              <div>
                <div className="text-sm font-bold text-slate-900 mb-1">{fw.name}</div>
                <div className="text-xs font-mono font-bold text-slate-700 mb-2">{fw.total}</div>
              </div>
              <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-100">
                {fw.breakdown}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2 text-slate-900 font-bold">
            <Database className="w-4 h-4" />
            <span>Aggregate Register: 3 In Place · 28 Partial · 23 Not Claimed · 2 Out of Scope</span>
          </div>
          <span className="text-slate-500">SOC 2 &amp; external pen-test on active roadmap</span>
        </div>
      </div>
    )
  }
];

export const GuardrailsShowcaseCarousel = () => (
  <SolutionShowcaseCarousel slides={GUARDRAILS_SLIDES} />
);
