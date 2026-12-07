import React from 'react';
import {
  CheckCircle2,
  Cloud,
  Database,
  Globe,
  HardDrive,
  Layers,
  Lock,
  MapPin,
  Server,
  Terminal
} from 'lucide-react';
import SolutionShowcaseCarousel, {
  ProductivityComparisonVisual,
  RoleAccountabilityVisual,
  ScalabilityMetricsVisual,
  ShowcaseStatStrip
} from './SolutionShowcaseCarousel';
import { PILLAR_BENEFITS } from '../data/pillarBenefitsData';

const deployBenefits = PILLAR_BENEFITS['deployment-strategy'];

const DEPLOY_ROLE_DETAILS = {
  PLATFORM: 'Run one container image on-prem (Single-VM), inside Azure Bicep cloud, or onboard MSMEs cleanly in NXπ Cloud.',
  IDENTITY: 'SSO, audit export, and branding ship in every deployment edition—never gated as an enterprise upsell.',
  RISK: 'Data stays pinned to deployment infrastructure while provider billing stays 100% under your organisation.',
  TEAMS: 'Start MSME-sized in NXπ Cloud or deploy private infrastructure with clean multi-division scaling.'
};

const DEPLOYMENT_SLIDES = [
  {
    id: 'deploy-architecture',
    buttonLabel: 'Architecture',
    isFeature: true,
    headline: 'Air-gap VMs, private & public cloud estates, and managed MSME hosting.',
    description:
      'One core platform image operates across air-gapped Linux VMs, your private or public cloud estate, or a dedicated workspace hosted in NXπ Managed Cloud.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Air-Gap', label: 'Single-VM & Local AI' },
          { metric: 'Private & Public', label: 'Azure Bicep + K8s Path' },
          { metric: 'Managed Cloud', label: 'Hosted In NXπ Cloud' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase text-slate-500">Air-Gap</span>
            <Server className="w-4 h-4 text-slate-900" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Your Data Center / VM Host</h3>
          <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <li>• Single-VM sourceless Docker host w/ Caddy TLS &amp; pgvector</li>
            <li>• Local Ollama, in-process ONNX bge/e5 &amp; Whisper speech</li>
            <li>• Optional no-net sandbox &amp; pinned container image tags</li>
            <li>• Health-gated updates w/ rollback &amp; pgBackRest PITR</li>
          </ul>
        </div>

        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase text-slate-400">Private &amp; Public Cloud</span>
            <Globe className="w-4 h-4 text-white" />
          </div>
          <h3 className="text-base font-bold text-white">Enterprise Cloud Estate</h3>
          <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
            <li>• Declarative Azure Bicep (Container Apps, PG 17, Redis, Blob)</li>
            <li>• Key Vault secrets &amp; Azure Front Door with WAF protection</li>
            <li>• Zone-redundant production profile (Central India baseline)</li>
            <li>• Kubernetes/Helm, Terraform, AWS &amp; GCP paths on roadmap</li>
          </ul>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase text-slate-500">Managed Cloud</span>
            <Cloud className="w-4 h-4 text-slate-900" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Deployed In NXπ Cloud</h3>
          <ul className="space-y-2 text-xs text-slate-600 leading-relaxed">
            <li>• Managed cloud workspace built for small MSMEs without DevOps</li>
            <li>• Per-tenant isolation inside NXπ Cloud database frames</li>
            <li>• Rapid onboarding without maintaining Linux VMs or Bicep</li>
            <li>• Clean migration path to your cloud or air-gap VM anytime</li>
          </ul>
        </div>
      </div>
    )
  },
  {
    id: 'deploy-topologies',
    buttonLabel: 'Hosting Modes',
    isFeature: true,
    headline: 'Choose air-gap, private & public cloud, or managed NXπ Cloud hosting.',
    description:
      'Run in an air-gapped enclave, deploy into your private or public cloud infrastructure, or launch fast inside NXπ Managed Cloud for small MSMEs.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Air-Gap', label: 'Zero External Egress' },
          { metric: 'Private & Public', label: 'Your Cloud Account' },
          { metric: 'Managed Cloud', label: 'Turnkey For MSMEs' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Lock className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-slate-900 text-white">
                Air-Gap
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Single-VM Linux Package</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Documented for isolated Linux VMs and portable across any Docker host with Caddy TLS, Redis, pgBackRest PITR &amp; rollback safety.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Zero external APIs required with local Ollama + ONNX/Whisper
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Server className="w-5 h-5 text-slate-900" />
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-slate-900 text-white">
                Private &amp; Public Cloud
              </span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1.5">Azure Estate As Code (Bicep)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Container Apps, PG 17, Key Vault &amp; Front Door WAF in your private or public cloud VPC/VNet; K8s Helm, AWS &amp; GCP paths on roadmap.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-100">
            Note: Data-tier creds today are key-based; upload WAF in progress
          </p>
        </div>

        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Cloud className="w-5 h-5 text-white" />
              <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200">
                Managed Cloud
              </span>
            </div>
            <h3 className="text-base font-bold text-white mb-1.5">Managed NXπ Cloud Workspace</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Designed for small MSMEs without DevOps teams—providing a turnkey cloud enclave with enterprise security &amp; cost visibility out of the box.
            </p>
          </div>
          <p className="text-[11px] font-mono text-slate-400 pt-3 border-t border-slate-800">
            Export and migrate seamlessly to your own infra anytime
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'deploy-azure-bicep',
    buttonLabel: 'Azure Bicep Spec',
    isFeature: true,
    headline: 'Declarative Azure estate-as-code with zone-redundant production profile.',
    description:
      'Every infrastructure resource—compute, relational DB, vector storage, cache, secrets vault, and WAF ingress—provisions cleanly from version-controlled Bicep templates.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'PG 17', label: 'Database + pgvector' },
          { metric: 'Zone-HA', label: 'Production Profile' },
          { metric: 'Central IN', label: 'Reference Estate' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
        <div className="lg:col-span-7 rounded-lg bg-slate-950 text-slate-200 border border-slate-800 p-5 flex flex-col justify-between font-mono text-xs">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-white" />
              <span className="text-white font-semibold">infra/main.bicep • Production Estate</span>
            </div>
            <span>Azure Resource Stack</span>
          </div>
          <pre className="leading-relaxed overflow-x-auto whitespace-pre-wrap text-[11px] sm:text-xs text-slate-300">
{`az deployment sub create \\
  --location centralindia \\
  --template-file infra/main.bicep \\
  --parameters orgName="enterprise-corp" \\
               environment="production" \\
               enableZoneRedundancy=true`}
          </pre>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
            Provisions Container Apps, PG 17, Redis, Blob, Key Vault &amp; Front Door WAF
          </div>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-2.5">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
            Explicit Infra Limits &amp; Roadmap
          </div>
          {[
            'Front Door ingress check does not yet cover the blob upload path.',
            'Data-tier credentials use rotating keys rather than Managed Identity.',
            'Base container images are tag-pinned (signed SBOM/digest on roadmap).',
            'First roadmap target: Kubernetes + Helm chart splitting web/worker/scheduler.'
          ].map((note) => (
            <div key={note} className="text-xs text-slate-700 leading-snug border-b border-slate-100 pb-1.5 last:border-b-0">
              • {note}
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'deploy-onprem-airgap',
    buttonLabel: 'On-Prem & Air-Gap',
    isFeature: true,
    headline: 'Sourceless Linux VM operations with health-gated updates and recovery.',
    description:
      'Package everything needed for branch enclaves or bare-metal servers—with automated Caddy TLS, point-in-time Postgres recovery, and local Ollama + Whisper feasibility.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Caddy TLS', label: 'Bundled Ingress' },
          { metric: 'pgBackRest', label: 'Point-In-Time Recovery' },
          { metric: 'Local AI', label: 'Ollama · ONNX · Whisper' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 my-auto">
        {[
          {
            tag: 'UPDATE SAFETY',
            title: 'Pinned Tags & Rollback',
            desc: 'Pinned container digests/tags run behind pre-traffic health checks with one-command rollback if any migration fails.',
            Icon: HardDrive
          },
          {
            tag: 'DATABASE BACKUP',
            title: 'pgBackRest PITR & Storage',
            desc: 'Automated point-in-time recovery protects relational ledgers and pgvector corpora inside local volume targets.',
            Icon: Database
          },
          {
            tag: 'LOCAL INFERENCE',
            title: 'Zero External API Option',
            desc: 'Local Ollama weights, in-process ONNX embeddings, and local Whisper speech work completely off-grid (air-gap guide in roadmap).',
            Icon: Server,
            dark: true
          }
        ].map(({ tag, title, desc, Icon, dark }) => (
          <div
            key={tag}
            className={`rounded-lg p-5 border flex flex-col justify-between space-y-3 ${
              dark ? 'bg-slate-950 text-white border-slate-800' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg ${
                    dark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {tag}
                </span>
                <Icon className={`w-4 h-4 ${dark ? 'text-white' : 'text-slate-600'}`} />
              </div>
              <div className={`text-base font-bold mb-1.5 ${dark ? 'text-white' : 'text-slate-900'}`}>{title}</div>
              <p className={`text-xs leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{desc}</p>
            </div>
            <div className={`pt-2.5 border-t text-[10px] font-mono ${dark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
              Operated 100% by your infra team
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'deploy-residency',
    buttonLabel: 'Data Residency',
    isFeature: true,
    headline: 'Residency stays where you deploy the estate and endpoints.',
    description:
      'Self-hosted infrastructure ensures data remains in your chosen geography—never crossing borders unless you explicitly wire an out-of-region external model.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Your Region', label: 'Compute & Storage' },
          { metric: 'Local Option', label: '0-Byte External Egress' },
          { metric: 'Roadmap', label: 'UI Attestation Pinning' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
              How Residency Works Today
            </span>
            <MapPin className="w-4 h-4 text-slate-900" />
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Residency is a deployment infrastructure decision rather than a software lock: deploying your Azure estate in Central India (or any cloud/on-prem site) pins Postgres, Redis, and Blob stores physically there.
          </p>
          <div className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-[11px] font-mono text-slate-700">
            Local Ollama + ONNX + Whisper keeps model payloads at 0 bytes cross-border.
          </div>
        </div>

        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
              Product Control On Roadmap
            </span>
            <Globe className="w-4 h-4 text-white" />
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Scheduled next: per-deployment allow-listed external provider regions and storage locations enforced in runtime config and formally attested inside the admin console.
          </p>
          <div className="rounded-lg bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-[11px] font-mono text-slate-300">
            Until shipped, residency is stated honestly as a deployment boundary choice.
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'deploy-licensing-model',
    buttonLabel: 'Control Licensing',
    isFeature: true,
    headline: 'Annual software licensing structured for control across 4 editions.',
    description:
      'Structured around platform licence, governed seats, and optional agent capacity via offline invoicing—no in-product payment gateway and SSO/branding included in every edition.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Annual', label: 'Offline Invoicing' },
          { metric: '4 Editions', label: 'Dev · Biz · Ent · Gov' },
          { metric: 'Included', label: 'SSO, Audit & Branding' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 my-auto">
        {[
          { tag: 'DEVELOPER (PROPOSED)', title: 'Evaluation Seat Pack', desc: 'Small evaluation seat count carrying full governance features.' },
          { tag: 'BUSINESS & MSME', title: 'Single Deploy / NXπ Cloud', desc: 'Production support tuned for single-enclave teams & small MSMEs.' },
          { tag: 'ENTERPRISE', title: 'Multi-Env & Source Escrow', desc: 'Multiple environments, compliance modes, plus proposed source escrow.' },
          { tag: 'SOVEREIGN', title: 'Air-Gap & 24×7 Support', desc: 'Dedicated security review & planned air-gap installation guide.', dark: true }
        ].map((ed) => (
          <div
            key={ed.tag}
            className={`rounded-lg p-5 border flex flex-col justify-between space-y-2 ${
              ed.dark ? 'bg-slate-950 text-white border-slate-800' : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            <div>
              <div className={`text-[10px] font-mono font-bold uppercase mb-2 ${ed.dark ? 'text-slate-400' : 'text-slate-500'}`}>
                {ed.tag}
              </div>
              <div className={`text-sm font-bold mb-1.5 ${ed.dark ? 'text-white' : 'text-slate-900'}`}>{ed.title}</div>
              <p className={`text-xs leading-snug ${ed.dark ? 'text-slate-300' : 'text-slate-600'}`}>{ed.desc}</p>
            </div>
            <div className={`pt-2.5 border-t text-[10px] font-mono ${ed.dark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
              Terms set post-consultation
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'deploy-productivity',
    buttonLabel: 'Productivity',
    isFeature: true,
    headline: 'Go from initial discovery to production infrastructure cleanly.',
    description:
      'Small MSMEs launch rapidly inside NXπ Cloud without DevOps setup, while enterprises deploy one container across Azure Bicep or Single-VM Linux cleanly.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '4 Steps', label: 'Discovery To Scale' },
          { metric: '1 Image', label: 'Unified Container' },
          { metric: 'MSME + Ent', label: 'Portable Tiers' }
        ]}
      />
    ),
    renderBottom: () => (
      <ProductivityComparisonVisual
        productivity={deployBenefits.productivity}
        beforeDetail="Custom infrastructure glue, secrets tooling, and multi-team provisioning stall rollouts."
        afterDetail="Launch fast in NXπ Cloud for MSMEs or self-host on-prem / Azure Bicep cleanly."
      />
    )
  },
  {
    id: 'deploy-rollout-steps',
    buttonLabel: '4-Step Rollout',
    isFeature: true,
    headline: 'Four steps: one process deployed properly before org-wide scale.',
    description:
      'Begin with discovery on a single blocked process, verify inside your Azure estate, Linux VM, or MSME workspace, then onboard teams by configuration—never a second install.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '1 Process', label: 'Focused Evaluation' },
          { metric: '1 Install', label: 'Multi-Org Expansion' },
          { metric: 'No Dates', label: 'Honest Dependencies' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-auto">
        {[
          {
            step: '01 • DISCOVERY',
            title: 'Map One Blocked Process',
            desc: 'Document the systems touched, sensitive data boundaries, approvers, and exact auditor questions before deploying.'
          },
          {
            step: '02 • EVALUATE',
            title: 'Run On Target Infrastructure',
            desc: 'Install on Azure Bicep, Single-VM Linux, or MSME Cloud wired to your IdP and keys with explicit acceptance gates.'
          },
          {
            step: '03 • PRODUCTION',
            title: 'Go Live & Review Controls',
            desc: 'Enable nightly sweeps, approval floors, and walk InfoSec openly through the control register status page.'
          },
          {
            step: '04 • EXPAND',
            title: 'Onboard Teams By Config',
            desc: 'Add additional departments and organisations cleanly inside the existing deployment without separate clusters.',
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
              <h3 className={`text-sm font-bold mb-2 ${item.dark ? 'text-white' : 'text-slate-900'}`}>
                {item.title}
              </h3>
              <p className={`text-xs leading-relaxed ${item.dark ? 'text-slate-300' : 'text-slate-600'}`}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'deploy-stakeholders',
    buttonLabel: 'Stakeholder View',
    isFeature: true,
    headline: 'Infrastructure clarity for Platform, Identity, Risk, and MSME teams.',
    description:
      'Every edition keeps directory federation, honest control disclosures, and portable hosting open—spanning MSME Cloud up through air-gap Linux VMs.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '4', label: 'Stakeholder Views' },
          { metric: 'On-Prem · Cloud', label: '+ Small MSME Option' },
          { metric: 'Zero Lock', label: 'Portable Substrate' }
        ]}
      />
    ),
    renderBottom: () => (
      <RoleAccountabilityVisual
        cards={deployBenefits.role.cards}
        roleDetails={DEPLOY_ROLE_DETAILS}
      />
    )
  }
];

export const DeploymentShowcaseCarousel = () => (
  <SolutionShowcaseCarousel slides={DEPLOYMENT_SLIDES} />
);
