import React from 'react';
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
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
        <div className="lg:col-span-7 rounded-lg bg-slate-950 text-slate-200 border border-slate-800 p-5 flex flex-col justify-between font-mono text-xs">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-white" />
              <span className="text-white font-semibold">.env • Managed Developer Tool Gateway</span>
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

        <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-2.5">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
            Developer Governance Inherited
          </div>
          {[
            'Scoped, hashed org API keys with required expiry & overlap rotation.',
            'Key scopes re-checked against holder permissions on every call.',
            'API-key subjects can never auto-approve risky actions.',
            'Per-team model allow-lists, per-key budgets & cost attribution.',
            'Claude Code plugins & Cursor skills import under evaluation gates.'
          ].map((item) => (
            <div key={item} className="text-xs text-slate-700 leading-snug border-b border-slate-100 pb-1.5 last:border-b-0">
              • {item}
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
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            {
              tag: 'SEPARATION OF DUTIES',
              title: 'Requester Can Never Approve',
              desc: 'Self-approval of routed tasks is refused and recorded; org-wide grant-path separation toggles clean compliance.',
              Icon: ShieldCheck
            },
            {
              tag: 'EDIT BEFORE APPROVE',
              title: 'Amend, Reassign, Request Changes',
              desc: 'Approvers edit agent tool arguments live before execution, send runs back for changes, reassign, or nudge owners.',
              Icon: Users
            },
            {
              tag: 'SLA ESCALATION',
              title: 'Time-Bound Approval Ladders',
              desc: 'Unanswered decisions escalate automatically to senior approver tiers so critical operations never stall silently.',
              Icon: Activity
            },
            {
              tag: 'BREAK-GLASS REVIEW',
              title: 'Emergency Access With Owner Audit',
              desc: 'Emergency bypasses are time-boxed, mirrored to the security event stream, and trigger automatic owner reviews.',
              Icon: ShieldAlert
            }
          ].map(({ tag, title, desc, Icon }) => (
            <div key={tag} className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between space-y-2">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-800">
                    {tag}
                  </span>
                  <Icon className="w-4 h-4 text-slate-700" />
                </div>
                <div className="text-sm font-bold text-slate-900 mb-1">{title}</div>
                <p className="text-xs text-slate-600 leading-snug">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 rounded-lg bg-slate-950 text-white border border-slate-800 p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400">
                Single Decision Queue
              </span>
              <FileCheck2 className="w-4 h-4 text-white" />
            </div>
            <div className="text-base font-bold text-white mb-2">Every Parked Decision Uses One Receipt</div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              High-consequence runs pause cleanly with full memory state intact until an authorised reviewer commits a signed verdict.
            </p>
          </div>
          <div className="space-y-2 text-xs font-mono">
            {[
              '1. High-Risk Tool Calls Parked Inline',
              '2. Workflow Approval & Review Nodes',
              '3. Agent, Skill & Prompt Publish Gates',
              '4. Shared Knowledge Filing Reviews'
            ].map((item) => (
              <div key={item} className="rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-slate-200">
                {item}
              </div>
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
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch my-auto">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {[
            {
              tag: 'RBAC POLICY',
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
              tag: 'MFA & STEP-UP',
              title: 'TOTP & Conditional Rules',
              desc: 'TOTP and email OTP plus role, IP range, and trusted-device conditional access with step-up for sensitive ops.',
              Icon: Lock
            },
            {
              tag: 'ACCESS GOVERNANCE',
              title: 'JIT Elevation & Review Campaigns',
              desc: 'Time-boxed privilege activation, DB-enforced reviewer separation, one-click revocation, and CSV compliance export.',
              Icon: KeyRound
            }
          ].map(({ tag, title, desc, Icon }) => (
            <div key={tag} className="rounded-lg border border-slate-200 bg-white p-4 flex flex-col justify-between space-y-2">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-800">
                    {tag}
                  </span>
                  <Icon className="w-4 h-4 text-slate-700" />
                </div>
                <div className="text-sm font-bold text-slate-900 mb-1">{title}</div>
                <p className="text-xs text-slate-600 leading-snug">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 rounded-lg bg-slate-950 text-white border border-slate-800 p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400">
                Agent Identity Ceiling
              </span>
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="text-base font-bold text-white mb-2">Signed Principal Down To Depth 3</div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Auditors read effective permissions without a truth table. Subagents inherit a subsetted user token capped strictly at Depth 3.
            </p>
          </div>
          <div className="space-y-2 text-xs font-mono">
            {[
              'Depth 1 Supervisor → Full User Scopes',
              'Depth 2 Worker → Scoped Subset Only',
              'Depth 3 Tool Node → 4 Budget Ceilings'
            ].map((row) => (
              <div key={row} className="rounded-lg bg-slate-900 border border-slate-800 px-3 py-2 text-slate-200">
                {row}
              </div>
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
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 my-auto">
        {[
          {
            tag: 'SAME TRANSACTION',
            title: 'Transactional Outbox',
            desc: 'Audit events enqueue atomically with every business and governance change—proving zero dropped records under load.',
            Icon: Database
          },
          {
            tag: 'APPEND-ONLY TRIGGER',
            title: 'Immutable DB Custody',
            desc: 'Database triggers block UPDATE and DELETE operations on audit records and reject unsigned or mis-chained inserts.',
            Icon: Lock
          },
          {
            tag: 'DUAL LOG STREAM',
            title: 'Separate Security Event Log',
            desc: 'Prompt attacks, DLP hits, access denials, break-glass ops, and chain breaks record apart from business logs.',
            Icon: ShieldAlert
          },
          {
            tag: 'NIGHTLY VERIFY',
            title: 'HMAC Proof & SIEM Export',
            desc: 'Scheduled verification checks mathematical chain continuity nightly; streams structured JSON & AWS CloudWatch logs.',
            Icon: Hash,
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
              <div className={`text-sm font-bold mb-1.5 ${dark ? 'text-white' : 'text-slate-900'}`}>{title}</div>
              <p className={`text-xs leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>{desc}</p>
            </div>
            <div className={`pt-2.5 border-t text-[10px] font-mono ${dark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'}`}>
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
      <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch my-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-lg bg-slate-900 text-white">
                MODEL FLEXIBILITY
              </span>
              <GitBranch className="w-4 h-4 text-slate-700" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">11 Adapters · 63 Models + Local</h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              Route across Anthropic, OpenAI, Azure, AWS Bedrock, Google Vertex, Groq, Ollama, OpenRouter &amp; xAI—plus 11 embeddings (in-process ONNX bge/e5) and 8 failover policies.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
            {['Cloud Models', 'Ollama Local', '8 Failover Rules', 'Policy Breakage Preview'].map((t) => (
              <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-800">
                TOKEN ECONOMICS
              </span>
              <Layers className="w-4 h-4 text-slate-700" />
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">Direct Provider Spend &amp; Quotas</h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              Every request is catalog-priced transparently—driving cheaper routine-model routing, local ONNX embeddings (0 token cost), per-user quotas &amp; org budget reservations.
            </p>
          </div>
          <div className="space-y-1.5 pt-2 border-t border-slate-100 text-[11px] font-mono">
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

        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-5 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-200">
                USAGE DASHBOARD
              </span>
              <Activity className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Hardware, Compute &amp; Cost Telemetry</h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              OpenTelemetry GenAI attribution tracks model latency, local Ollama GPU/ONNX host utilization, Redis queue health, and department token burn live.
            </p>
          </div>
          <div className="space-y-2 pt-2 border-t border-slate-800 text-[11px] font-mono">
            {[
              { label: 'Local Ollama + ONNX Compute', pct: 64 },
              { label: 'Org Monthly Token Budget Used', pct: 48 }
            ].map((bar) => (
              <div key={bar.label} className="space-y-1">
                <div className="flex justify-between text-slate-300">
                  <span>{bar.label}</span>
                  <span>{bar.pct}%</span>
                </div>
                <div className="w-full h-1.5 rounded-lg bg-slate-800 overflow-hidden">
                  <div className="h-full bg-white rounded-lg" style={{ width: `${bar.pct}%` }} />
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
    renderBottom: () => (
      <div className="w-full grid grid-cols-1 lg:grid-cols-[275px_1fr] gap-5 items-stretch my-auto">
        <div className="rounded-lg bg-slate-950 text-white border border-slate-800 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <Network className="w-5 h-5 text-white" />
              <KeyRound className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-1">
              MCP &amp; Protocol Mesh
            </div>
            <div className="text-lg font-bold mb-2">Bidirectional Governance</div>
            <p className="text-xs text-slate-300 leading-relaxed">
              MCP client health monitoring &amp; URL guard, OAuth 2.1 dynamic client registration, A2A inbound/outbound runs, plus Anthropic/OpenAI/Cursor/CrewAI skill imports.
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-800 space-y-1.5 text-[11px] font-mono text-slate-300">
            <div>✓ MCP Client (stdio &amp; remote)</div>
            <div>✓ MCP OAuth 2.1 Server (RFC 8414)</div>
            <div>✓ Outbound Calls Park HITL</div>
          </div>
        </div>

        <div className="rounded-lg bg-white border border-slate-200 p-5 flex flex-col justify-between">
          <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500 mb-3">
            Connected Business Applications Managed Through NXπ
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-auto">
            {[
              { name: 'MCP Tools & Skills', scope: 'Health & URL Guard' },
              { name: 'Jira & Confluence', scope: 'Issue & Knowledge Sync' },
              { name: 'Salesforce & ServiceNow', scope: 'Scoped CRM & ITSM' },
              { name: 'Google Drive & SharePoint', scope: 'ACL-Filtered Docs' },
              { name: 'Slack & MS Teams', scope: 'Channel Ops (Teams Preview)' },
              { name: 'GitHub & Notion', scope: 'Code & Docs Scopes' },
              { name: 'S3, Azure Blob & SQL', scope: 'Data Store Connectors' },
              { name: 'SAP & Custom APIs', scope: 'SAP Preview · Webhooks' }
            ].map((item) => (
              <div key={item.name} className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                <div className="text-xs font-bold text-slate-900 mb-0.5">{item.name}</div>
                <div className="text-[11px] font-mono text-slate-500">{item.scope}</div>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
            <span>Credentials stay vaulted; every connector call crosses the single PDP</span>
            <span className="text-slate-900 font-bold">14 Built-In</span>
          </div>
        </div>
      </div>
    )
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
      <div className="w-full space-y-4 my-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {[
            {
              tag: 'REPLAY & SAGAS',
              title: 'Atomic Checkpoints & Replay',
              desc: 'Chat turns, workflows (52 nodes w/ saga compensation) & coding calls resume under one ID and replay recorded or live.',
              Icon: Workflow
            },
            {
              tag: 'RELEASE EVAL GATES',
              title: '7 Automated Graders + Drift',
              desc: 'Agents, skills & model changes cannot ship until suites pass; online production runs sample for drift and IDOR gates.',
              Icon: Cpu
            },
            {
              tag: 'DB RLS + SINGLE ACL',
              title: 'Tenant Frames & Shrinking Pool',
              desc: '46 forced RLS tables + single-function BM25/pgvector retrieval ACL; cross-tenant exception lists can only shrink.',
              Icon: Database
            }
          ].map(({ tag, title, desc, Icon }) => (
            <div key={tag} className="rounded-lg border border-slate-200 bg-white p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-lg bg-slate-900 text-white">
                  {tag}
                </span>
                <Icon className="w-4 h-4 text-slate-600" />
              </div>
              <div className="text-sm font-bold text-slate-900">{title}</div>
              <p className="text-xs text-slate-600 leading-snug">{desc}</p>
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-white border border-slate-200 px-4 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700">
            <Layers className="w-4 h-4" />
            <span>6 Isolated Memory Scopes + Engineering Invariants:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Working', 'Thread', 'User', 'Team', 'Org', 'Agent', '90 Specs', '40,000+ Tests'].map((s) => (
              <span
                key={s}
                className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-800 font-semibold"
              >
                {s}
              </span>
            ))}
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
