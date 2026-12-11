import React, { useState } from 'react';
import {
  Activity,
  Bot,
  Code2,
  Cpu,
  Database,
  FileCheck2,
  GitBranch,
  Hash,
  KeyRound,
  Layers,
  Lock,
  Network,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
  Workflow
} from 'lucide-react';
import GovernanceArchitectureDiagram from './GovernanceArchitectureDiagram';
import SolutionShowcaseCarousel, {
  ProductivityComparisonVisual,
  RoleAccountabilityVisual,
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

const CONNECTED_SYSTEMS = [
  {
    name: 'MCP Tools & Skills',
    scope: 'Health & URL Guard',
    detail: 'MCP client monitoring across stdio & remote endpoints, URL validation, plus Anthropic, OpenAI, Cursor & CrewAI skill imports gated by policy.'
  },
  {
    name: 'Jira & Confluence',
    scope: 'Issue & Knowledge Sync',
    detail: 'Connects engineering backlogs and technical wikis cleanly with read/write HITL approvals and per-project RBAC scopes.'
  },
  {
    name: 'Salesforce & ServiceNow',
    scope: 'Scoped CRM & ITSM',
    detail: 'Executes record lookups and incident mutations through vaulted credentials, pausing customer-facing writes for human review when configured.'
  },
  {
    name: 'Google Drive & SharePoint',
    scope: 'ACL-Filtered Docs',
    detail: 'Retrieves enterprise files through single-ACL knowledge boundaries so users only surface chunks matching their identity claims.'
  },
  {
    name: 'Slack & MS Teams',
    scope: 'Channel Ops (Teams Preview)',
    detail: 'Bridges Slack channels today and Teams preview channels for HITL reviewer alerts and governed workflow triggers.'
  },
  {
    name: 'GitHub & Notion',
    scope: 'Code & Docs Scopes',
    detail: 'Reads pull requests, commits, and workspace pages through expiring org API keys mapped to individual identity scopes.'
  },
  {
    name: 'S3, Azure Blob & SQL',
    scope: 'Data Store Connectors',
    detail: 'Provides controlled enterprise data retrieval with full query attribution, token accounting, and outbound parameter audit records.'
  },
  {
    name: 'SAP & Custom APIs',
    scope: 'SAP Preview · 88 Webhooks',
    detail: 'Routes OData/API actions through 88 signed webhook event definitions alongside MCP OAuth 2.1 Server (RFC 8414) + A2A v0.3.0 tasks.'
  }
];

const McpAppsInteractiveVisual = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = CONNECTED_SYSTEMS[selectedIdx];

  return (
    <div className="w-full border border-slate-200 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 my-auto bg-white">
      {/* Left: Dark Protocol Mesh Panel */}
      <div className="lg:col-span-4 bg-slate-950 text-white p-6 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              MCP &amp; Protocol Mesh
            </span>
            <Network className="w-4 h-4 text-white" />
          </div>
          <div className="text-lg font-bold mb-2">Bidirectional Governance</div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Operate MCP clients &amp; OAuth 2.1/PKCE servers, A2A v0.3.0 tasks, 14 built-in connectors (+ SAP/Teams preview), and 88 signed webhooks under policy.
          </p>
        </div>
        <div className="pt-4 border-t border-slate-800 space-y-2 text-xs text-slate-300">
          <div>✓ MCP Client (stdio &amp; remote URL guard)</div>
          <div>✓ MCP OAuth 2.1 Server (RFC 8414 + PKCE)</div>
          <div>✓ Outbound Connector Calls Park HITL</div>
        </div>
      </div>

      {/* Right: Interactive Connector Directory + Live Spec Detail */}
      <div className="lg:col-span-8 flex flex-col justify-between">
        <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between text-xs">
          <span className="font-bold uppercase tracking-wider text-slate-500">
            14 Managed Enterprise Connectors &amp; Protocols
          </span>
          <span className="font-semibold text-slate-900">Select to inspect</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y divide-slate-200 border-b border-slate-200">
          {CONNECTED_SYSTEMS.map((item, idx) => {
            const active = idx === selectedIdx;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`p-3.5 text-left transition-colors cursor-pointer ${
                  active ? 'bg-slate-900 text-white' : 'bg-white hover:bg-slate-50 text-slate-900'
                }`}
              >
                <div className="text-xs font-bold truncate">{item.name}</div>
                <div className={`text-[11px] truncate mt-0.5 ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                  {item.scope}
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-5 flex flex-col justify-between gap-2 bg-slate-50/40 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-slate-900">{current.name}</span>
            <span className="text-[11px] font-semibold text-slate-500">{current.scope}</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">{current.detail}</p>
        </div>
      </div>
    </div>
  );
};

const GOVERNANCE_SLIDES = [
  {
    id: 'control-plane',
    buttonLabel: 'Auditable Plane',
    isFeature: true,
    headline: 'Auditable and explainable control across every prompt, agent, and tool.',
    description:
      'Every inbound prompt, workflow step, and tool call clears 562 policy routes, HITL human approval, HMAC-SHA256 chaining, and full bit-for-bit run replay.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '562', label: 'Gated API Routes' },
          { metric: 'HMAC', label: 'Tamper-Evident Chain' },
          { metric: 'Replay', label: 'Bit-For-Bit Proof' }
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
    id: 'govern-coding-gateway',
    buttonLabel: 'Coding Gateway',
    isFeature: true,
    headline: 'Govern Claude Code, Cursor, and developer tools under one gateway.',
    description:
      'Serve the Anthropic Messages and OpenAI Chat Completions APIs directly from NXπ—binding every IDE request to expiring org keys, team model policies, quotas, and audit logs.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'Claude Code', label: '/api/llm/v1/messages' },
          { metric: 'Cursor', label: '/v1/chat/completions' },
          { metric: 'llm:invoke', label: 'Holder-Bound Org Keys' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 my-auto bg-white">
        <div className="lg:col-span-7 bg-slate-950 text-slate-200 p-6 flex flex-col justify-between text-xs">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-white" />
              <span className="text-white font-semibold">.env · Managed Developer Tool Gateway</span>
            </div>
            <span>Anthropic &amp; OpenAI Compatible</span>
          </div>
          <pre className="leading-relaxed overflow-x-auto whitespace-pre-wrap text-[11px] sm:text-xs text-slate-300">
{`# Claude Code (Anthropic Messages API + count_tokens)
ANTHROPIC_BASE_URL=https://<your-nxpi-host>/api/llm/v1
ANTHROPIC_API_KEY=<organisation_api_key_llm_invoke>

# Cursor & OpenAI-Compatible Coding Tools
OPENAI_BASE_URL=https://<your-nxpi-host>/api/llm/v1
OPENAI_API_KEY=<organisation_api_key_llm_invoke>`}
          </pre>
          <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-slate-400">
            Eliminates developer seats billed &amp; governed externally on personal vendor keys
          </div>
        </div>

        <div className="lg:col-span-5 p-6 divide-y divide-slate-100 flex flex-col justify-center">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 pb-3">
            Developer Governance Inherited
          </div>
          {[
            'Scoped, hashed org API keys with required expiry & overlap rotation.',
            'Key scopes re-checked against holder permissions on every call.',
            'API-key subjects can never auto-approve risky actions.',
            'Per-team model allow-lists, per-key budgets & cost attribution.',
            'Claude Code plugins & Cursor skills import under evaluation gates.'
          ].map((item) => (
            <div key={item} className="text-xs text-slate-700 leading-relaxed py-2.5">
              {item}
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'human-oversight-hitl',
    buttonLabel: 'HITL Oversight',
    isFeature: true,
    headline: 'One unified decision queue with strict separation of duties.',
    description:
      'Tool approvals, workflow steps, agent publishes, and knowledge reviews park in one queue—where a requester can never self-approve their own routed task.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '1 Queue', label: 'Unified HITL Receipt' },
          { metric: '0 Self', label: 'Approvals Permitted' },
          { metric: 'SLA Auto', label: 'Escalation Ladders' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 my-auto bg-white">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-x divide-slate-200">
          {[
            {
              tag: 'Separation of Duties',
              title: 'Requester Can Never Approve',
              desc: 'Self-approval of routed tasks is refused and recorded; org-wide grant-path separation toggles clean compliance.',
              Icon: ShieldCheck
            },
            {
              tag: 'Edit Before Approve',
              title: 'Amend, Reassign, Request Changes',
              desc: 'Approvers edit agent tool arguments live before execution, send runs back for changes, reassign, or nudge owners.',
              Icon: Users
            },
            {
              tag: 'SLA Escalation',
              title: 'Time-Bound Approval Ladders',
              desc: 'Unanswered decisions escalate automatically to senior approver tiers so critical operations never stall silently.',
              Icon: Activity
            },
            {
              tag: 'Break-Glass Review',
              title: 'Emergency Access With Owner Audit',
              desc: 'Emergency bypasses are time-boxed, mirrored to the security event stream, and trigger automatic owner reviews.',
              Icon: ShieldAlert
            }
          ].map(({ tag, title, desc, Icon }) => (
            <div key={tag} className="p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{tag}</span>
                <Icon className="w-4 h-4 text-slate-700" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 mb-1">{title}</div>
                <p className="text-xs text-slate-600 leading-snug">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-slate-950 text-white p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Single Decision Queue
              </span>
              <FileCheck2 className="w-4 h-4 text-white" />
            </div>
            <div className="text-base font-bold text-white mb-2">Every Parked Decision Uses One Receipt</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              High-consequence runs pause cleanly with full memory state intact until an authorised reviewer commits a signed verdict.
            </p>
          </div>
          <div className="divide-y divide-slate-800 border-t border-slate-800 text-xs text-slate-200">
            {[
              'High-Risk Tool Calls Parked Inline',
              'Workflow Approval & Review Nodes',
              'Agent, Skill & Prompt Publish Gates',
              'Shared Knowledge Filing Reviews'
            ].map((item) => (
              <div key={item} className="py-2.5">{item}</div>
            ))}
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'rbac-sso-mfa',
    buttonLabel: 'RBAC · SSO · MFA',
    isFeature: true,
    headline: 'Fine-grained RBAC, enterprise SSO, and MFA step-up controls.',
    description:
      'One policy decision point authorizes 562 routes (zero handler checks, down from 108)—enforcing narrowing-only RBAC, SAML/OIDC/LDAP/SCIM, TOTP MFA, JIT elevation, and Depth-3 agents.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '0 Checks', label: 'Inline Handler Leaks' },
          { metric: 'SSO + SCIM', label: 'SAML · OIDC · LDAP' },
          { metric: 'MFA + JIT', label: 'Step-Up & Access Review' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 my-auto bg-white">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-x divide-slate-200">
          {[
            {
              tag: 'RBAC Policy',
              title: 'Narrowing-Only Permissions',
              desc: 'Single PDP evaluates roles, narrowing org policies, and separation of duties before the request body is ever read.',
              Icon: ShieldCheck
            },
            {
              tag: 'SSO & SCIM',
              title: 'SAML 2.0, OIDC & LDAP',
              desc: 'Signed SAML assertions + OIDC presets for Okta, Entra, Auth0, Keycloak, OneLogin, Ping & Google with nested groups.',
              Icon: UserCheck
            },
            {
              tag: 'MFA & Step-Up',
              title: 'TOTP & Conditional Rules',
              desc: 'TOTP and email OTP plus role, IP range, and trusted-device conditional access with step-up for sensitive ops.',
              Icon: Lock
            },
            {
              tag: 'Access Governance',
              title: 'JIT Elevation & Review Campaigns',
              desc: 'Time-boxed privilege activation, DB-enforced reviewer separation, one-click revocation, and CSV compliance export.',
              Icon: KeyRound
            }
          ].map(({ tag, title, desc, Icon }) => (
            <div key={tag} className="p-5 flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{tag}</span>
                <Icon className="w-4 h-4 text-slate-700" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 mb-1">{title}</div>
                <p className="text-xs text-slate-600 leading-snug">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 bg-slate-950 text-white p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Agent Identity Ceiling
              </span>
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="text-base font-bold text-white mb-2">Signed Principal Down To Depth 3</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Auditors read effective permissions without a truth table. Subagents inherit a subsetted user token capped strictly at Depth 3.
            </p>
          </div>
          <div className="divide-y divide-slate-800 border-t border-slate-800 text-xs text-slate-200">
            {[
              'Depth 1 Supervisor → Full User Scopes',
              'Depth 2 Worker → Scoped Subset Only',
              'Depth 3 Tool Node → 4 Budget Ceilings'
            ].map((row) => (
              <div key={row} className="py-2.5">{row}</div>
            ))}
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'audit-outbox-custody',
    buttonLabel: 'Audit & Outbox',
    isFeature: true,
    headline: 'Tamper-evident audit chain committed in the exact business transaction.',
    description:
      'Audit records queue via a transactional outbox inside the same database transaction, lock against updates via triggers, isolate security alerts separately, and verify nightly.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'HMAC', label: 'SHA-256 Chain Link' },
          { metric: 'DB Trigger', label: 'Refuses Edit/Delete' },
          { metric: 'Nightly', label: 'Chain Verification' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-200 my-auto bg-white">
        {[
          {
            tag: 'Same Transaction',
            title: 'Transactional Outbox',
            desc: 'Audit events enqueue atomically with every business and governance change—proving zero dropped records under load.',
            Icon: Database
          },
          {
            tag: 'Append-Only Trigger',
            title: 'Immutable DB Custody',
            desc: 'Database triggers block UPDATE and DELETE operations on audit records and reject unsigned or mis-chained inserts.',
            Icon: Lock
          },
          {
            tag: 'Dual Log Stream',
            title: 'Separate Security Event Log',
            desc: 'Prompt attacks, DLP hits, access denials, break-glass ops, and chain breaks record apart from business logs.',
            Icon: ShieldAlert
          },
          {
            tag: 'Nightly Verify',
            title: 'HMAC Proof & SIEM Export',
            desc: 'Scheduled verification checks mathematical chain continuity nightly; streams structured JSON & AWS CloudWatch logs.',
            Icon: Hash,
            dark: true
          }
        ].map(({ tag, title, desc, Icon, dark }) => (
          <div
            key={tag}
            className={`p-6 flex flex-col justify-between gap-4 ${
              dark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-[11px] font-bold uppercase tracking-wider ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {tag}
                </span>
                <Icon className={`w-4 h-4 ${dark ? 'text-white' : 'text-slate-600'}`} />
              </div>
              <div className={`text-sm font-bold mb-2 ${dark ? 'text-white' : 'text-slate-900'}`}>{title}</div>
              <p className={`text-xs leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{desc}</p>
            </div>
            <div className={`pt-3 border-t text-[11px] font-medium ${dark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
              Verifiable Chain Of Custody
            </div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'models-hardware-tokens',
    buttonLabel: 'Models & Usage',
    isFeature: true,
    headline: 'Model choice flexibility, token economics, and live hardware telemetry.',
    description:
      'Switch freely across 11 chat and 11 embedding adapters (63 models + local Ollama/ONNX) with 0% inference markup—tracking live hardware, budgets, and OTel usage dashboards.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '63', label: 'Catalogued Models' },
          { metric: '0%', label: 'Inference Token Markup' },
          { metric: 'OTel', label: 'Hardware & Cost Stream' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 my-auto bg-white">
        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Model Flexibility</span>
              <GitBranch className="w-4 h-4 text-slate-700" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">11 Adapters · 63 Models + Local</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Route across Anthropic, OpenAI, Azure, AWS Bedrock, Google Vertex, Groq, Ollama, OpenRouter &amp; xAI—plus 11 embeddings (in-process ONNX bge/e5) and 8 failover policies.
            </p>
          </div>
          <div className="pt-3 border-t border-slate-100 text-xs font-medium text-slate-700">
            Cloud Models  ·  Ollama Local  ·  8 Failover Rules  ·  Policy Breakage Preview
          </div>
        </div>

        <div className="p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Token Economics</span>
              <Layers className="w-4 h-4 text-slate-700" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Direct Provider Spend &amp; Quotas</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every request is catalog-priced transparently—driving cheaper routine-model routing, local ONNX embeddings (0 token cost), per-user quotas &amp; org budget reservations.
            </p>
          </div>
          <div className="space-y-1.5 pt-3 border-t border-slate-100 text-xs">
            <div className="flex justify-between text-slate-700">
              <span>Step / Token / Cost Caps</span>
              <span className="font-bold text-slate-900">Hard Stop</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>Negentrophi Inference Margin</span>
              <span className="font-bold text-slate-900">0.0%</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-950 text-white p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Usage Dashboard</span>
              <Activity className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Hardware, Compute &amp; Cost Telemetry</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              OpenTelemetry GenAI attribution tracks model latency, local Ollama GPU/ONNX host utilization, Redis queue health, and department token burn live.
            </p>
          </div>
          <div className="space-y-2.5 pt-3 border-t border-slate-800 text-xs">
            {[
              { label: 'Local Ollama + ONNX Compute', pct: 64 },
              { label: 'Org Monthly Token Budget Used', pct: 48 }
            ].map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-slate-300">
                  <span>{bar.label}</span>
                  <span>{bar.pct}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 overflow-hidden">
                  <div className="h-full bg-white" style={{ width: `${bar.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'mcp-connectors-vault',
    buttonLabel: 'MCP & Apps',
    isFeature: true,
    headline: 'Manage MCP servers, connected applications, and A2A agent mesh.',
    description:
      'Operate MCP clients & OAuth 2.1/PKCE servers, A2A v0.3.0 tasks, 14 enterprise connectors (+ SAP/Teams preview), 88 webhooks, and imported skills under policy.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: 'OAuth 2.1', label: 'MCP Server + PKCE' },
          { metric: '14 Apps', label: 'Enterprise Connectors' },
          { metric: '88 Events', label: 'Signed Webhooks' }
        ]}
      />
    ),
    renderBottom: () => <McpAppsInteractiveVisual />
  },
  {
    id: 'continuous-readiness',
    buttonLabel: 'Productivity',
    isFeature: true,
    headline: 'Continuous audit readiness without slowing down teams.',
    description:
      'Inline workflow evaluations and automated evidence generation replace manual spreadsheet reviews across every governed run.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '52', label: 'Workflow Node Kinds' },
          { metric: '14', label: 'Ready Connectors' },
          { metric: '7', label: 'Auto Eval Graders' }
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
    id: 'replay-isolation-discipline',
    buttonLabel: 'Replay & RLS',
    isFeature: true,
    headline: 'Reconstructable runs, 7 eval graders, 46 RLS tables & shrinking exceptions.',
    description:
      'Every run checkpoints step-by-step for live or recorded replay months later, runs workflow sagas behind 7 graders, enforces 46 PostgreSQL RLS tables, and verifies 42 boundary rules.',
    renderTopRight: () => (
      <ShowcaseStatStrip
        stats={[
          { metric: '46 Tables', label: 'Forced DB Row Security' },
          { metric: '42 Rules', label: 'Shrinking Allow-Lists' },
          { metric: '164 ADRs', label: '1.4:1 Test Ratio' }
        ]}
      />
    ),
    renderBottom: () => (
      <div className="w-full border border-slate-200 divide-y divide-slate-200 my-auto bg-white">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          {[
            {
              tag: 'Replay & Sagas',
              title: 'Atomic Checkpoints & Replay',
              desc: 'Chat turns, workflows (52 nodes w/ saga compensation) & coding calls resume under one ID and replay recorded or live.',
              Icon: Workflow
            },
            {
              tag: 'Release Eval Gates',
              title: '7 Automated Graders + Drift',
              desc: 'Agents, skills & model changes cannot ship until suites pass; online production runs sample for drift and IDOR gates.',
              Icon: Cpu
            },
            {
              tag: 'DB RLS + Single ACL',
              title: 'Tenant Frames & Shrinking Pool',
              desc: '46 forced RLS tables + single-function BM25/pgvector retrieval ACL; cross-tenant exception lists can only shrink.',
              Icon: Database
            }
          ].map(({ tag, title, desc, Icon }) => (
            <div key={tag} className="p-6 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{tag}</span>
                <Icon className="w-4 h-4 text-slate-600" />
              </div>
              <div className="text-sm font-bold text-slate-900">{title}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 bg-slate-50/60 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-bold uppercase tracking-wider text-slate-800">
            <Layers className="w-4 h-4" />
            <span>6 Isolated Memory Scopes + Engineering Proof</span>
          </div>
          <div className="font-medium text-slate-600">
            Working  ·  Thread  ·  User  ·  Team  ·  Org  ·  Agent  ·  90 Specs  ·  40,000+ Tests
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'role-accountability',
    buttonLabel: 'Stakeholder View',
    isFeature: true,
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
  }
];

export const GovernanceFeaturesBenefitsCarousel = () => (
  <SolutionShowcaseCarousel slides={GOVERNANCE_SLIDES} />
);
