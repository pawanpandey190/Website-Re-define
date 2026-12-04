import React from 'react';
import {
  Bot,
  Database,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Network,
  UserCheck,
  Workflow
} from 'lucide-react';
import GovernanceArchitectureDiagram from './GovernanceArchitectureDiagram';
import SolutionShowcaseCarousel, {
  OrganizationIsolationVisual,
  ProductivityComparisonVisual,
  RoleAccountabilityVisual,
  ScalabilityMetricsVisual,
  ShowcaseStatStrip
} from './SolutionShowcaseCarousel';
import { PILLAR_BENEFITS } from '../data/pillarBenefitsData';

const governBenefits = PILLAR_BENEFITS['govern-audit'];

const GOVERN_ROLE_DETAILS = {
  CEO: 'Every high-impact AI decision carries verified human authorization.',
  CTO: 'Deterministic trace replay without maintaining custom middleware.',
  OPS: 'Review, edit parameters, approve, or reassign in one central queue.',
  AUDIT: 'Nightly cryptographic verification ensures untampered compliance records.'
};

const GOVERNANCE_SLIDES = [
  {
    id: 'control-plane',
    buttonLabel: 'Control Plane',
    isFeature: true,
    headline: 'One deterministic control plane before any model executes.',
    description:
      'Every inbound prompt, delegation, and external tool call traverses 562 policy routes, inline PII inspection, and an HMAC-chained audit log.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '562', label: 'Gated API Routes' },
          { metric: '8', label: 'Core Controls' },
          { metric: '100%', label: 'HMAC Chained Traces' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full h-full flex flex-col">
        <GovernanceArchitectureDiagram diagramOnly />
      </div>
    )
  },
  {
    id: 'zero-leak-org',
    buttonLabel: 'Organization',
    isFeature: false,
    headline: 'Pass enterprise procurement and security audits out of the box.',
    description:
      'Structural tenant isolation blocks shadow AI, self-approved actions, and cross-department data leakage across the entire organization.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '0', label: 'Cross-Tenant Bleed' },
          { metric: 'Dual', label: 'Actor #HITL Sign-Off' },
          { metric: 'Nightly', label: 'Cryptographic Proof' }
        ]}
      />
    ),
    renderBottom: () => (
      <OrganizationIsolationVisual
        organization={governBenefits.organization}
        footerNote="Verified Enterprise Posture"
      />
    )
  },
  {
    id: 'bounded-agents',
    buttonLabel: 'Agents',
    isFeature: true,
    headline: 'Role-bound autonomous agents with hard execution ceilings.',
    description:
      'Agents inherit signed user identity, bounded depth-3 delegation, and four deterministic budgets for tokens, cost, latency, and recursion.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Depth 3', label: 'Max Subagent Chain' },
          { metric: '4', label: 'Runtime Budgets' },
          { metric: 'Signed', label: 'Inherited Principal' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch my-auto">
        <div className="lg:col-span-7 rounded-lg bg-white border border-slate-200 p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-slate-600">
              <UserCheck className="w-4 h-4 text-slate-900" />
              <span>Bounded Multi-Agent Delegation Tree</span>
            </div>
            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-900 text-white">
              DEPTH 4 DENIED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-auto">
            {[
              { depth: 'DEPTH 1', title: 'Supervisor Agent', perm: 'Signed JWT + Role Scope', status: 'ACTIVE' },
              { depth: 'DEPTH 2', title: 'Domain Worker', perm: 'Subset Permissions Only', status: 'SCOPED' },
              { depth: 'DEPTH 3', title: 'Leaf Tool Executor', perm: 'Max Recursion Ceiling', status: 'BOUNDED' }
            ].map((node) => (
              <div
                key={node.depth}
                className="rounded-lg border border-slate-200 bg-slate-50 p-4 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                    {node.depth}
                  </span>
                  <Bot className="w-4 h-4 text-slate-700" />
                </div>
                <div className="text-sm font-bold text-slate-900 mb-1">{node.title}</div>
                <div className="text-xs text-slate-600 mb-3">{node.perm}</div>
                <div className="pt-2 border-t border-slate-200 text-[10px] font-mono font-bold text-slate-700">
                  {node.status}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>Child agents never escalate above parent privileges</span>
            <span className="text-slate-900 font-bold">Depth &gt; 3 → Aborted</span>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-lg bg-slate-950 text-white border border-slate-800 p-6 flex flex-col justify-between">
          <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 mb-4">
            4 Enforced Execution Budgets
          </div>
          <div className="space-y-3.5 my-auto">
            {[
              { label: 'Token Ceiling', value: '128K / run', pct: 72 },
              { label: 'Hard Cost Cap', value: '$2.50 max', pct: 58 },
              { label: 'Latency Timeout SLA', value: '18,000 ms', pct: 64 },
              { label: 'Subagent Depth Limit', value: 'Depth 3 / 3', pct: 100 }
            ].map((b) => (
              <div key={b.label} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-200 font-semibold">{b.label}</span>
                  <span className="text-slate-400">{b.value}</span>
                </div>
                <div className="w-full h-2 rounded-lg bg-slate-800 overflow-hidden">
                  <div className="h-full bg-white rounded-lg" style={{ width: `${b.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400">
            Circuit-breaker halts execution before budget breach
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'role-accountability',
    buttonLabel: 'Role Value',
    isFeature: false,
    headline: 'Verifiable governance for leadership, security, and operations.',
    description:
      'CEOs sign off with confidence, CTOs skip custom plumbing, Ops acts in one queue, and Auditors replay signed execution traces.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '4', label: 'Stakeholder Views' },
          { metric: '1', label: 'Unified Action Queue' },
          { metric: 'Nightly', label: 'Audit Chain Check' }
        ]}
      />
    ),
    renderBottom: () => (
      <RoleAccountabilityVisual
        cards={governBenefits.role.cards}
        roleDetails={GOVERN_ROLE_DETAILS}
      />
    )
  },
  {
    id: 'visual-workflows',
    buttonLabel: 'Workflows',
    isFeature: true,
    headline: 'Visual workflow orchestration verified inline by seven graders.',
    description:
      'Fifty-two typed execution blocks pair automated policy evaluation with human approval checkpoints before downstream execution.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '52', label: 'Typed Node Blocks' },
          { metric: '7', label: 'Auto Eval Graders' },
          { metric: '88', label: 'Webhook Triggers' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full space-y-5 my-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { tag: '88 TRIGGERS', title: 'Webhook / Schedule Ingest', desc: 'Payload signature verified before DAG initialization.' },
            { tag: '52 NODES', title: 'Typed Execution Blocks', desc: 'Deterministic branching across tools, models, and memory.' },
            { tag: '7 GRADERS', title: 'Inline Policy & PII Evals', desc: 'Real-time safety, schema, groundedness, and compliance checks.' },
            { tag: '#HITL GATE', title: 'Human Approval & Ledger', desc: 'Dual-actor sign-off freezes execution until approved.' }
          ].map((stage, idx) => (
            <div
              key={stage.tag}
              className={`rounded-lg p-5 border flex flex-col justify-between ${
                idx === 3 ? 'bg-slate-950 text-white border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg ${
                      idx === 3 ? 'bg-white text-slate-950' : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {stage.tag}
                  </span>
                  <GitBranch className="w-4 h-4 text-slate-400" />
                </div>
                <div className={`text-sm font-bold mb-1.5 ${idx === 3 ? 'text-white' : 'text-slate-900'}`}>
                  {stage.title}
                </div>
                <p className={`text-xs leading-relaxed ${idx === 3 ? 'text-slate-300' : 'text-slate-600'}`}>
                  {stage.desc}
                </p>
              </div>
              <div
                className={`mt-4 pt-3 border-t text-[10px] font-mono font-bold uppercase ${
                  idx === 3 ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'
                }`}
              >
                {idx === 3 ? 'Signed Commit Ready' : 'Passes Trace Hash →'}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-white border border-slate-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700">
            <Workflow className="w-4 h-4" />
            <span>Active Inline Graders:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['PII Redaction', 'Schema Valid', 'Policy Compliance', 'Grounded Cite', 'Cost Guard', 'Latency Bound', 'Drift Check'].map((g) => (
              <span
                key={g}
                className="text-[11px] font-mono px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 font-medium"
              >
                ✓ {g}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'continuous-readiness',
    buttonLabel: 'Productivity',
    isFeature: false,
    headline: 'Continuous audit readiness without slowing down teams.',
    description:
      'Inline compliance scoring turns weeks of manual security review tickets into instant verifiable proof on every production run.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '52', label: 'Node Automations' },
          { metric: '14', label: 'Ready Connectors' },
          { metric: '7', label: 'Inline Graders' }
        ]}
      />
    ),
    renderBottom: () => (
      <ProductivityComparisonVisual
        productivity={governBenefits.productivity}
        beforeDetail="Teams wait days for manual security tickets & post-hoc log reviews."
        afterDetail="Verified evidence generated inline on every workflow node & connector call."
      />
    )
  },
  {
    id: 'encrypted-connectors',
    buttonLabel: 'Connectors',
    isFeature: true,
    headline: 'Fourteen enterprise connectors inside a zero-leak vault.',
    description:
      'MCP servers, A2A agents, databases, ERP, and workspace suites run solely on short-lived scoped tokens without exposing secrets.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '14', label: 'Enterprise Connectors' },
          { metric: '88', label: 'Signed Webhooks' },
          { metric: 'MCP/A2A', label: 'Open Standards' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 lg:grid-cols-[270px_1fr] gap-5 items-stretch my-auto">
        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <Network className="w-6 h-6 text-white" />
              <KeyRound className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-1">
              NXπ Credential Vault
            </div>
            <div className="text-xl font-bold mb-3">Short-Lived Scoped Proxy</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              API secrets stay inside encrypted storage. Agents receive ephemeral permissions bound directly to user identity.
            </p>
          </div>
          <div className="mt-5 pt-4 border-t border-slate-800 space-y-2 text-[11px] font-mono text-slate-300">
            <div>✓ OIDC &amp; SCIM Token Sync</div>
            <div>✓ Open MCP &amp; A2A Spec</div>
            <div>✓ Per-Route Payload Signing</div>
          </div>
        </div>

        <div className="rounded-lg bg-white border border-slate-200 p-6 flex flex-col justify-between">
          <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500 mb-3">
            14 Governed Connectors &amp; Open Protocols
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-auto">
            {[
              { name: 'MCP Tools', scope: 'Scoped Server RPC' },
              { name: 'A2A Protocol', scope: 'Remote Agent Handshake' },
              { name: 'PostgreSQL', scope: 'Forced RLS Queries' },
              { name: 'Snowflake', scope: 'Warehouse Read Guard' },
              { name: 'SAP & ERP', scope: 'Financial Action Gate' },
              { name: 'Salesforce', scope: 'CRM Record Controls' },
              { name: 'Google Workspace', scope: 'Drive · Mail · Calendar' },
              { name: 'GitHub & Jira', scope: 'Repo · PR · Ticket Ops' }
            ].map((item) => (
              <div key={item.name} className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                <div className="text-xs font-bold text-slate-900 mb-1">{item.name}</div>
                <div className="text-[11px] font-mono text-slate-500">{item.scope}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>Plus Slack, MS Teams, webhooks, &amp; custom REST/GraphQL adapters</span>
            <span className="text-slate-900 font-bold">14 Built-In</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'safe-scale',
    buttonLabel: 'Scalability',
    isFeature: false,
    headline: 'Scale from pilot agents to organization-wide AI safely.',
    description:
      'Centralized policy inheritance automatically safeguards every new business unit, connector, and specialized subagent from day one.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '562', label: 'Gated API Routes' },
          { metric: '42', label: 'Boundary Rules' },
          { metric: 'Depth 3', label: 'Agent Hierarchy' }
        ]}
      />
    ),
    renderBottom: () => (
      <ScalabilityMetricsVisual
        scalability={governBenefits.scalability}
        note="Enforced uniformly across every onboarded department and environment"
      />
    )
  },
  {
    id: 'memory-partitions',
    buttonLabel: 'Memory',
    isFeature: true,
    headline: 'Six isolated memory scopes across forty-six forced RLS tables.',
    description:
      'Policies, tenant graphs, department data, role clearances, and session state remain structurally separated at the PostgreSQL layer.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '6', label: 'Isolated Scopes' },
          { metric: '46', label: 'Forced RLS Tables' },
          { metric: '100%', label: 'Org-Scoped Queries' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full space-y-4 my-auto">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500">
            <Database className="w-4 h-4 text-slate-700" />
            <span>Hard-Partitioned Enterprise Memory Tiers</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-900 font-bold">
            <Layers className="w-3.5 h-3.5" />
            <span>PostgreSQL org_id + role_id Row Barrier</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {[
            { tier: 'SCOPE 01', name: 'Global Policy Memory', desc: 'Read-only compliance rules & approved guardrails.' },
            { tier: 'SCOPE 02', name: 'Tenant Knowledge Graph', desc: 'Isolated vector & relational corpus bound by org_id.' },
            { tier: 'SCOPE 03', name: 'Department Context', desc: 'Strict Finance, Legal, HR, and Engineering partitions.' },
            { tier: 'SCOPE 04', name: 'Role Clearance Tier', desc: 'Dynamic retrieval filtering matching user RBAC level.' },
            { tier: 'SCOPE 05', name: 'Agent Working State', desc: 'Signed scratchpad checkpoints scoped to depth 3.' },
            { tier: 'SCOPE 06', name: 'Ephemeral Session Buffer', desc: 'Auto-purged working memory with zero retention.' }
          ].map((scope) => (
            <div
              key={scope.tier}
              className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                    {scope.tier}
                  </span>
                  <Lock className="w-3.5 h-3.5 text-slate-400" />
                </div>
                <div className="text-sm font-bold text-slate-900 mb-1">{scope.name}</div>
                <div className="text-xs text-slate-600 leading-relaxed">{scope.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }
];

export const GovernanceFeaturesBenefitsCarousel = () => (
  <SolutionShowcaseCarousel slides={GOVERNANCE_SLIDES} />
);
