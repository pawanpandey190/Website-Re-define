import React from 'react';
import {
  CheckCircle2,
  Globe,
  Layers,
  Lock,
  Server,
  Terminal,
  Users
} from 'lucide-react';
import SolutionShowcaseCarousel, {
  OrganizationIsolationVisual,
  ProductivityComparisonVisual,
  RoleAccountabilityVisual,
  ScalabilityMetricsVisual,
  ShowcaseStatStrip
} from './SolutionShowcaseCarousel';
import { PILLAR_BENEFITS } from '../data/pillarBenefitsData';

const deployBenefits = PILLAR_BENEFITS['deployment-strategy'];

const DEPLOY_ROLE_DETAILS = {
  PLATFORM: 'Single container image with Azure Bicep IaC or Linux package, OpenTelemetry metrics, and rollback support.',
  IDENTITY: 'Federates cleanly with SAML, OIDC, LDAP, and SCIM using keys hosted strictly inside your vault.',
  RISK: 'Exports signed audit custody chains directly to SIEM without exposing customer payloads to Negentrophi.',
  TEAMS: 'Launches inside a pre-cleared corporate enclave with unified quotas, approvals, and provider failover.'
};

const DEPLOYMENT_SLIDES = [
  {
    id: 'deploy-boundary',
    buttonLabel: 'Architecture',
    isFeature: true,
    headline: 'Your infrastructure, your directory, and your keys.',
    description:
      'One container image operates entirely inside your enclave—connecting inbound users and coding tools to controlled model and SIEM egress.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '1', label: 'Unified Container Image' },
          { metric: '2', label: 'Production Installers' },
          { metric: '0 SaaS', label: 'Shared Cloud Exposure' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase text-slate-500">Zone 01 • Inbound</span>
            <Users className="w-4 h-4 text-slate-900" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Callers &amp; Directory</h3>
          <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <li>• Interactive chat &amp; visual workflows</li>
            <li>• Claude Code &amp; Cursor via org keys</li>
            <li>• Bi-directional MCP &amp; A2A connections</li>
            <li>• SAML, OIDC, LDAP &amp; SCIM identity sync</li>
          </ul>
        </div>

        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase text-slate-400">Zone 02 • Your Enclave</span>
            <Server className="w-4 h-4 text-white" />
          </div>
          <h3 className="text-base font-bold text-white">NXπ Core Stack</h3>
          <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
            <li>• Policy PDP, AI Gateway, Agents &amp; Audit Chain</li>
            <li>• Local Ollama, embeddings &amp; optional no-net runner</li>
            <li>• PostgreSQL 17 with forced RLS + vector store</li>
            <li>• Redis queues, rate limits &amp; object storage</li>
          </ul>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase text-slate-500">Zone 03 • Egress</span>
            <Globe className="w-4 h-4 text-slate-900" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Models &amp; SIEM Stream</h3>
          <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <li>• 11 cloud/local model adapters w/ your API keys</li>
            <li>• 14 enterprise connectors inside your VPC</li>
            <li>• Signed append-only custody log to Splunk, Sentinel, or Datadog</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 'deploy-organization',
    buttonLabel: 'Organization',
    isFeature: false,
    headline: 'Zero vendor access and strict regional enclave isolation.',
    description:
      'Eliminate multi-tenant SaaS risk and cloud lock-in by running under your own subscription, region pinning policy, and provider keys.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '0%', label: 'Vendor Data Access' },
          { metric: '100%', label: 'Customer Enclave' },
          { metric: 'Pinned', label: 'Data Residency' }
        ]}
      />
    ),
    renderBottom: () => (
      <OrganizationIsolationVisual
        organization={deployBenefits.organization}
        footerNote="Sovereign Customer Boundary"
      />
    )
  },
  {
    id: 'deploy-topologies',
    buttonLabel: 'Topologies',
    isFeature: true,
    headline: 'Azure Bicep estate as code or single-VM Linux package today.',
    description:
      'Deploy declaratively with Azure zone redundancy and WAF, or operate an air-gap-ready single-VM Docker bundle with local rollback.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Bicep', label: 'Azure Estate IaC' },
          { metric: 'Single-VM', label: 'Linux Docker Package' },
          { metric: 'K8s', label: 'Helm Roadmap Next' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Server className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-slate-900 text-white">
                Available
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Azure Estate As Code</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Container Apps, PostgreSQL 17, Redis, Blob storage, Key Vault, and Front Door WAF declared in Bicep with zone redundancy.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Pinned to your designated Azure region
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Lock className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-slate-900 text-white">
                Available
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Single-VM Package</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Runs on any Linux Docker host with bundled TLS, DB, cache, pinned images, health-gated updates, rollback, and point-in-time recovery.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Pairs directly with local Ollama for air-gapped zones
          </p>
        </div>

        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Layers className="w-5 h-5 text-slate-500" />
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700">
                Planned
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-700 mb-1.5">Kubernetes, AWS &amp; GCP</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Helm chart splitting web, worker, and scheduler pods plus multi-cloud installers and formal residency attestation.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            On roadmap after Azure &amp; Linux installers
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'deploy-role',
    buttonLabel: 'Role Value',
    isFeature: false,
    headline: 'Built for platform engineers, IAM architects, risk, and delivery teams.',
    description:
      'Each operational team works inside its own tooling—IaC deployment, IdP directory sync, SIEM export, and pre-approved AI workspaces.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '4', label: 'Infrastructure Roles' },
          { metric: 'OTel', label: 'Telemetry & Rollback' },
          { metric: 'Instant', label: 'Team Onboarding' }
        ]}
      />
    ),
    renderBottom: () => (
      <RoleAccountabilityVisual
        cards={deployBenefits.role.cards}
        roleDetails={DEPLOY_ROLE_DETAILS}
      />
    )
  },
  {
    id: 'deploy-journey',
    buttonLabel: 'Rollout Steps',
    isFeature: true,
    headline: 'Four structured steps from ninety-minute briefing to scale.',
    description:
      'Every engagement follows explicit written exit criteria and concludes with a replayable production run signed by your named approver.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '90 min', label: 'Architecture Review' },
          { metric: '4 Steps', label: 'Turnkey Rollout' },
          { metric: 'Signed', label: 'Production Proof' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-auto">
        {[
          {
            step: 'STEP 01',
            title: 'Architecture Briefing',
            desc: 'Ninety-minute review of policy model, runs, approvals, and control register gaps with your architects.'
          },
          {
            step: 'STEP 02',
            title: 'Technical Evaluation',
            desc: 'One real enterprise process wired to your IdP on your infrastructure under written exit criteria.'
          },
          {
            step: 'STEP 03',
            title: 'First Governed Process',
            desc: 'Live policies, models, and approvers completing a real run you can replay end-to-end.'
          },
          {
            step: 'STEP 04',
            title: 'Scale Across Teams',
            desc: 'Additional business units onboard inside the same installation under unified PDP and budgets.',
            dark: true
          }
        ].map((item) => (
          <div
            key={item.step}
            className={`rounded-lg p-5 border flex flex-col justify-between space-y-3 ${
              item.dark ? 'bg-slate-950 text-white border-slate-800' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div>
              <span
                className={`inline-block text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg mb-3 ${
                  item.dark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {item.step}
              </span>
              <h3 className={`text-base font-bold mb-2 ${item.dark ? 'text-white' : 'text-slate-900'}`}>
                {item.title}
              </h3>
              <p className={`text-xs leading-relaxed ${item.dark ? 'text-slate-300' : 'text-slate-600'}`}>
                {item.desc}
              </p>
            </div>
            <div className={`pt-3 border-t text-[10px] font-mono ${item.dark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
              Verifiable exit milestone
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'deploy-productivity',
    buttonLabel: 'Productivity',
    isFeature: false,
    headline: 'Go from initial briefing to sovereign production without rewrites.',
    description:
      'Declarative installers and pre-integrated directory connectors replace quarters of bespoke platform assembly with a predictable four-step launch.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '4 Steps', label: 'Briefing To Scale' },
          { metric: '1', label: 'Unified Container' },
          { metric: '2', label: 'Certified Installers' }
        ]}
      />
    ),
    renderBottom: () => (
      <ProductivityComparisonVisual
        productivity={deployBenefits.productivity}
        beforeDetail="Custom Kubernetes glue, secrets plumbing, and multi-team security reviews delay pilots."
        afterDetail="Deploy inside your Azure subscription or Linux VM with native IdP federation ready."
      />
    )
  },
  {
    id: 'deploy-positioning',
    buttonLabel: 'Positioning',
    isFeature: true,
    headline: 'An independent control plane, answerable only to your estate.',
    description:
      'Negentrophi sells no models, no cloud hosting, and no inference tokens—governing any vendor cleanly inside your boundary.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Neutral', label: 'Provider Agnostic' },
          { metric: 'In-Path', label: 'Active Enforcement' },
          { metric: 'Open', label: 'MCP & A2A Protocols' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 my-auto">
        {[
          {
            title: 'vs. Cloud-Provider Platforms',
            tradeoff: 'Governance stops at that single cloud and favors native models.',
            nxpi: 'Runs on your infra and governs every provider through one gateway.'
          },
          {
            title: 'vs. Model-Vendor Assistants',
            tradeoff: 'Hosted externally around one proprietary model family.',
            nxpi: 'Their models execute inside your policy, spend limits, and ledger.'
          },
          {
            title: 'vs. Open-Source Builders',
            tradeoff: 'Approvals, tenant RLS, and audit integrity left for your team to code.',
            nxpi: 'Production control plane ready when risk committees inspect controls.'
          },
          {
            title: 'vs. Hosted Governance Overlays',
            tradeoff: 'Monitor passively out-of-band on someone else’s cloud infrastructure.',
            nxpi: 'Enforces hard gates inline inside the request path on your servers.'
          }
        ].map((row) => (
          <div key={row.title} className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-2.5">
            <div className="text-sm font-bold text-slate-900">{row.title}</div>
            <div className="text-xs text-slate-500">
              <strong className="text-slate-600">Typical limit:</strong> {row.tradeoff}
            </div>
            <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-900">
              With NXπ: {row.nxpi}
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'deploy-scalability',
    buttonLabel: 'Scalability',
    isFeature: false,
    headline: 'Expand from one department VM to multi-org zone-HA clusters.',
    description:
      'PostgreSQL row-level isolation scales seamlessly from a single enclave installation to multiple business divisions under unified policies.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'RLS', label: 'Multi-Org Isolation' },
          { metric: 'Zone-HA', label: 'Azure Production' },
          { metric: 'Air-Gap', label: 'Ollama Local Ready' }
        ]}
      />
    ),
    renderBottom: () => (
      <ScalabilityMetricsVisual
        scalability={deployBenefits.scalability}
        note="Clean promotion path from air-gapped Linux VM to redundant Azure Bicep production"
      />
    )
  },
  {
    id: 'deploy-blueprint',
    buttonLabel: 'Blueprint',
    isFeature: true,
    headline: 'Declarative estate-as-code with explicit default boundaries.',
    description:
      'Provision Container Apps, PostgreSQL 17, Redis, Key Vault, and WAF deterministically while reviewing every opt-in security toggle upfront.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '5 Rules', label: 'Sovereign Core' },
          { metric: 'Bicep', label: 'Declarative Spec' },
          { metric: 'Explicit', label: 'Opt-In Defaults' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
        <div className="lg:col-span-7 rounded-lg bg-slate-950 text-slate-200 border border-slate-800 p-5 flex flex-col justify-between font-mono text-xs">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-white" />
              <span className="text-white font-semibold">azure/main.bicep • Production Profile</span>
            </div>
            <span>Central India • Zone-HA</span>
          </div>
          <pre className="leading-relaxed overflow-x-auto whitespace-pre-wrap text-[11px] sm:text-xs text-slate-300">
{`az deployment group create \\
  --resource-group nxpi-prod-enclave \\
  --template-file ./infra/azure/main.bicep \\
  --parameters region=centralindia \\
               forcedRls=true \\
               auditChainHmac=enabled \\
               sharedSaas=false`}
          </pre>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
            Zero shared vendor control plane; all provider keys stay inside customer Key Vault
          </div>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-2.5">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
            Five Sovereign Principles
          </div>
          {[
            'One control plane for models, agents, workflows & IDEs.',
            'In-path PDP, #HITL approval queue, and HMAC chain.',
            'Named human approver—never self-approved execution.',
            'Deterministic trace replay with human decisions intact.',
            'Security toggles (PII/DLP/lockout) documented transparently.'
          ].map((rule) => (
            <div key={rule} className="flex items-start gap-2.5 text-xs text-slate-700 leading-snug">
              <CheckCircle2 className="w-3.5 h-3.5 text-slate-900 shrink-0 mt-0.5" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }
];

export const DeploymentShowcaseCarousel = () => (
  <SolutionShowcaseCarousel slides={DEPLOYMENT_SLIDES} />
);
