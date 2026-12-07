export const PLATFORM_SOLUTIONS = [
  {
    id: 'guardrails',
    index: '01',
    badge: 'Security & Compliance',
    navLabel: '01. Runtime Guardrails',
    title: 'Enterprise Runtime Guardrails',
    subtitle: 'Pre-egress PII masking, DLP, DPA & compliance.',
    shortDesc: 'Enforces real-time safety before prompts or data leave your boundary—combining 11-type PII redaction, injection & jailbreak blocking, no-net tool sandboxing, BYOK encryption, and mapped SOC 2, DPDP, GDPR & DPA readiness.',
    tileCapabilities: [
      { label: 'PII, Tool DLP & Encryption', value: 'Synthetically masks Aadhaar, PAN, cards & secrets pre-egress with AES-256-GCM BYOK security.' },
      { label: 'SOC 2, DPDP, GDPR & DPA', value: 'Provides 56 mapped regulatory controls, contractual DPA retention/erasure, and non-claim clarity.' },
      { label: 'Threat, Sandbox & Spend Brakes', value: 'Detects prompt injections & jailbreaks, executes tools in no-net sandboxes, and caps runaway loops.' }
    ],
    stat: '< 2.8 ms',
    statLabel: 'Evaluation Latency',
    targetSection: 'detail-architecture',
    actionText: 'Explore',
    problem: 'Raw model API calls are vulnerable to prompt injection, recursive jailbreaks, unauthorized system prompt extraction, and unintended PII or confidential IP leakage directly into public training loops.',
    solution: 'NXπ intercepts inbound prompts and outbound completions in real time using local WASM and deterministic regex/vector diodes. High-entropy prompts, jailbreaks, and sensitive PII are neutralized before tokens ever leave the customer enclave.',
    governance: [
      {
        title: 'Adversarial Injection Defense',
        desc: 'Sub-3ms heuristics intercepting direct and indirect prompt injections, canary leaks, and recursive jailbreaks.'
      },
      {
        title: 'Zero-Retention Synthetic PII Masking',
        desc: 'Automatic detection and reversible token substitution for SSNs, credit cards, medical records, and secrets.'
      },
      {
        title: 'Dynamic Rate & Velocity Caps',
        desc: 'Rate limits, token velocity throttles, and circuit breakers preventing runaway agent recursion.'
      },
      {
        title: 'Strict Schema & Output Tripwires',
        desc: 'Deterministic post-execution JSON schema validation rejecting drifted or unconstrained agent outputs.'
      }
    ],
    governanceBullets: [
      'Sub-3ms adversarial prompt & indirect injection defense',
      'Synthetic zero-retention PII/PHI masking & token de-identification',
      'Dynamic token velocity caps & infinite-loop circuit breakers',
      'Strict schema validation & output hallucination tripwires',
      'Automated refusal on unauthorized tool parameter tampering'
    ],
    systems: [
      'Model Context Protocol (MCP) Tool Invocations',
      'Inbound Webhooks & User Prompts',
      'RAG Vector Search Retrievals',
      'OpenAI, Anthropic & Bedrock Endpoints',
      'Self-Hosted Llama & Ollama Enclaves'
    ],
    complianceFrameworks: [
      'EU AI Act Article 15 (Accuracy, Robustness & Cybersecurity)',
      'HIPAA Safe Harbor (45 CFR § 164.514 - De-identification)',
      'PCI-DSS v4.0 (Req 3 - Account Data Protection)',
      'OWASP Top 10 for LLM Applications (LLM01, LLM02, LLM06)'
    ],
    codeSnippetTitle: 'Declarative WASM Guardrail Policy',
    terminalSnippet: `# /etc/nxpi/guardrails.policy.yaml
version: "2.4"
enclave: "corporate-onprem-alpha"

inbound_gates:
  adversarial_injection:
    mode: "strict_block"
    confidence_threshold: 0.94
  pii_masking:
    enabled: true
    action: "synthetic_tokenize" # Replaced before hitting model provider
    entities: ["ssn", "credit_card", "iban", "aws_secret", "source_code_credentials"]

outbound_gates:
  schema_validation:
    enforce_json_schema: true
    reject_on_unauthorized_keys: true
  circuit_breaker:
    max_tokens_per_minute: 150000
    max_tool_calls_per_run: 8`
  },
  {
    id: 'govern-audit',
    index: '02',
    badge: 'Autonomous Workflows',
    navLabel: '02. Govern & Audit',
    title: 'Governance & Audit Control Plane',
    subtitle: 'Coding gateway, auditable AI, MCP & model telemetry.',
    shortDesc: 'Acts as your auditable enterprise control plane across Claude Code, Cursor, agents, workflows, and connected MCP servers—uniting RBAC/SSO/MFA, HITL approvals, model routing flexibility, token economics, hardware telemetry, and HMAC replay.',
    tileCapabilities: [
      { label: 'Identity, HITL & Coding Gateway', value: 'Enforces RBAC, SSO, MFA & human approval queues across apps, Claude Code & Cursor keys.' },
      { label: 'Auditable & Explainable Chains', value: 'Seals every step via HMAC-SHA256 outbox across 562 PDP routes and 46 RLS tables for full replay.' },
      { label: 'Models, MCP & Telemetry UI', value: 'Switches 63+ cloud or local Ollama models with OAuth MCP servers, token budgets & hardware usage.' }
    ],
    stat: '100% Provenance',
    statLabel: 'Dual-Key Cryptographic Chain',
    targetSection: 'detail-governed-run',
    actionText: 'Explore',
    problem: 'Autonomous agents executing multi-step actions across SAP, Salesforce, databases, and APIs act as untracked black boxes. CISOs and auditors cannot inspect why an agent executed a transaction, who authorized it, or verify chain-of-custody.',
    solution: 'NXπ inserts a sovereign policy control plane between autonomous agent runtimes (LangGraph, CrewAI, AutoGen, custom agents) and backend enterprise applications. High-consequence mutations pause for cryptographic dual approval, while every agent decision is written to an HMAC-signed audit ledger.',
    governance: [
      {
        title: 'Cryptographic Dual-Key Approval',
        desc: 'High-value transactions (e.g. ERP purchase orders >$10k, production DB writes) park for cryptographic human-in-the-loop sign-off.'
      },
      {
        title: 'HMAC-SHA256 Signed Audit Ledger',
        desc: 'Every tool invocation, context snapshot, and reasoning trace is hashed and chained into an immutable tamper-evident log.'
      },
      {
        title: 'PostgreSQL Row-Level Security (RLS)',
        desc: 'Tenant isolation enforced at the database kernel level, preventing cross-tenant or cross-department model data leaks.'
      },
      {
        title: 'Air-Gapped Customer-Held Keys',
        desc: 'All cryptographic signing keys are held inside customer HSM/KMS enclaves; zero vendor telemetry or backdoor access.'
      }
    ],
    governanceBullets: [
      'Cryptographic Dual-Key Approval for financial & data mutations',
      'HMAC-SHA256 signed immutable audit stream per agent hop',
      'PostgreSQL Row-Level Security (RLS) & tenant isolation',
      'Bit-for-bit replayable decision trees for regulatory audits',
      'Air-gap ready customer-held keys with zero cloud telemetry'
    ],
    systems: [
      'SAP S/4HANA, Salesforce & ServiceNow Workflows',
      'LangGraph, CrewAI, AutoGen & Semantic Kernel',
      'PostgreSQL, Snowflake, Databricks & BigQuery Repositories',
      'Enterprise IdP (Okta, Entra ID, PingIdentity)',
      'Enterprise SIEM (Splunk, Datadog, Microsoft Sentinel)'
    ],
    complianceFrameworks: [
      'EU AI Act Article 14 & Article 12 (Automatic Logging & Human Oversight)',
      'SOX Section 404 (Management Assessment of Internal Controls)',
      'FINRA Rule 3110 (Supervision & Chain of Custody)',
      'NIST AI Risk Management Framework (Govern 1.2, Measure 2.3)'
    ],
    codeSnippetTitle: 'Governed Multi-Agent Execution & Dual-Approval Gate',
    terminalSnippet: `# NXπ Policy Gate: Intercepting High-Consequence Agent Action
{
  "workflow_id": "wf_finance_procurement_982",
  "agent_identity": "agent:sap_po_creator@corp.internal",
  "tool_invocation": {
    "system": "sap_s4hana",
    "operation": "CREATE_PURCHASE_ORDER",
    "payload_amount_usd": 48250.00
  },
  "policy_evaluation": {
    "status": "PARKED_AWAITING_DUAL_APPROVAL",
    "gate_reason": "PO exceeds automatic execution threshold ($10,000.00)",
    "required_signers": ["ROLE_CFO_DELEGATE", "ROLE_PROCUREMENT_DIRECTOR"],
    "hmac_tamper_seal": "sha256:7e98a3b21c45d0f8..."
  }
}`
  },
  {
    id: 'deployment-strategy',
    index: '03',
    badge: 'Infrastructure & Sovereignty',
    navLabel: '03. Deployment Strategy',
    title: 'Deployment Strategy',
    subtitle: 'Air-gap, private & public cloud, or managed NXπ Cloud.',
    shortDesc: 'Deploys one consistent container architecture wherever your policies require—isolated air-gapped on-premise VMs, private or public cloud infrastructure, or turnkey managed cloud hosting inside NXπ Cloud for MSMEs.',
    tileCapabilities: [
      { label: 'Air-Gap', value: 'Isolated Single-VM Linux Docker runtime with local Ollama models, pgBackRest PITR & zero external egress.' },
      { label: 'Private & Public Cloud', value: 'Declarative Azure Bicep IaC (Container Apps, PG 17, Key Vault) in your VPC/VNet + K8s, AWS & GCP path.' },
      { label: 'Managed Cloud', value: 'Turnkey workspace hosted inside NXπ Cloud so small MSMEs launch fast under annual control-plane licensing.' }
    ],
    stat: '100% Self-Hosted',
    statLabel: 'In Customer Boundary',
    targetSection: 'detail-architecture',
    actionText: 'Explore',
    problem: 'Cloud-provider agent platforms lock governance inside one cloud, model-vendor assistants limit enterprises to one model family on vendor infrastructure, and hosted governance overlays sit beside the request path on someone else\'s SaaS.',
    solution: 'NXπ is installed inside your infrastructure boundary — one container image, two installers, with zero shared SaaS option. Negentrophi sells no models, no cloud, and no inference, running strictly under your identity provider and your encrypted provider keys.',
    governance: [
      {
        title: 'Azure Estate as Code (Bicep)',
        desc: 'Available today: Container Apps, PostgreSQL 17, Redis, Blob storage, Key Vault, and Front Door with WAF — defined in code and zone-redundant in production.'
      },
      {
        title: 'Single-VM Turnkey Docker Package',
        desc: 'Available today: Runs on any Linux Docker host you operate with TLS, database, cache, pinned versions, health-gated updates with rollback, and point-in-time recovery.'
      },
      {
        title: 'Independent & Provider-Neutral',
        desc: 'Your directory (SAML, OIDC, LDAP, SCIM) and your encrypted model provider keys govern all 11 adapters and local Ollama inference without cloud lock-in.'
      },
      {
        title: 'Kubernetes, AWS & GCP Roadmap',
        desc: 'Planned next: Kubernetes/Helm distribution splitting web, worker, and scheduler, AWS and GCP deployment paths, and formal residency attestation.'
      }
    ],
    governanceBullets: [
      'Self-hosted only: Azure estate as code or single-VM Linux Docker host package',
      'One customer per installation with multi-org RLS isolation inside your boundary',
      'Residency is where you deploy (e.g. Central India Bicep region pinning)',
      'Customer directory federation (SAML, OIDC, LDAP, SCIM) & scoped expiring machine keys',
      'Optional isolated code runner with no network route + local Ollama inference'
    ],
    systems: [
      'Azure Container Apps (Bicep IaC)',
      'Single-VM Linux Docker Host',
      'PostgreSQL 17 (Forced RLS & Vector Search)',
      'Redis Cache & Rate Limits',
      'Local Ollama / vLLM & Private GPUs'
    ],
    complianceFrameworks: [
      'DPDP Act (India) Control Register Mapping (May 2027 Enforcement)',
      'EU AI Act High-Risk Controls Readiness (December 2027)',
      'SOC 2 & ISO 27001 / 42001 Roadmap (SOC 2 Type I & External Pen Test Planned)',
      'Sovereign Data Residency by Deployment Boundary'
    ],
    codeSnippetTitle: 'Declarative Azure Bicep Estate-as-Code Deployment',
    terminalSnippet: `# 1. Provision sovereign NXπ estate inside your Azure subscription (Available)
az deployment sub create \\
  --location centralindia \\
  --template-file infra/main.bicep \\
  --parameters \\
    orgName="enterprise-corp" \\
    environment="production" \\
    enableZoneRedundancy=true

# Provisions one customer-owned boundary containing:
# ✓ Azure Container Apps (1 image, health-gated updates)
# ✓ Zone-redundant PostgreSQL 17 (forced RLS on tenant tables) & Redis
# ✓ Blob Storage, Key Vault (provider & webhook secrets) & Front Door WAF
# ✓ Optional Single-VM Linux Docker package for isolated/air-gapped hosts`
  }
];
