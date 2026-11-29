export const PLATFORM_SOLUTIONS = [
  {
    id: 'coding-gateway',
    index: '01',
    badge: 'Developer Tooling',
    navLabel: '01. Coding Gateway',
    title: 'Governed Coding Gateway for Claude Code and Cursor',
    subtitle: 'Centralized enterprise controls for developer AI seats.',
    shortDesc: "Point Claude Code, Cursor, or any developer AI tool at NXπ's coding endpoints with an organization API key. Inherits model policy, quotas, PII masking, cost attribution, and audit chains.",
    stat: '0 Personal Keys',
    statLabel: 'Developer Seats Governed',
    targetSection: 'detail-control-plane',
    actionText: 'Explain solution & architecture',
    problem: 'Thousands of developer seats on personal or team keys, billed and governed by the model vendor, with no organisation budget, data-loss control or audit.',
    solution: "Point Claude Code, Cursor or any Anthropic- or OpenAI-compatible tool at NXπ's coding endpoints with an organisation API key. Every call inherits model policy, quotas, PII masking, cost attribution and the audit chain.",
    governance: [
      {
        title: 'Scoped Organization Keys',
        desc: 'Issue organization API keys with explicit llm:invoke scope, time-bound expiry, and team association.'
      },
      {
        title: 'Per-Key Budgets & Ceilings',
        desc: 'Hard and soft spending caps per developer, team, or repository with automatic cutoff on overruns.'
      },
      {
        title: 'Team Model Allow-Lists',
        desc: 'Restrict permitted models per team (e.g. Claude 3.5 Sonnet for frontend, Claude Opus for core backend).'
      },
      {
        title: 'Cost Attribution Stream',
        desc: 'Every token billed is tied to key ID, developer identity, and cost center in the immutable audit stream.'
      }
    ],
    governanceBullets: [
      'Organisation API keys with llm:invoke scope and expiry',
      'Per-key budgets and organisation ceilings',
      'Model allow-lists per team',
      'Cost attribution per key in the audit stream'
    ],
    systems: [
      'Anthropic Messages API',
      'OpenAI Chat Completions API',
      'Cursor IDE & Composer',
      'Claude Code CLI & Extension',
      'GitHub Copilot & Open Proxies'
    ],
    complianceFrameworks: [
      'SOC 2 Type II (CC6.1 - Logical Access Controls)',
      'ISO 27001 (A.9.4.2 - Secure Log-on Procedures)',
      'EU AI Act Article 14 (Human Oversight & Seat Governance)',
      'FinOps Token Cost Allocation Standard'
    ],
    codeSnippetTitle: 'Developer Setup (One-Line Environment Pointing)',
    terminalSnippet: `# 1. Configure developer environment to route through NXπ Sovereign Gateway
export ANTHROPIC_BASE_URL="https://nxpi.internal.corp/v1"
export ANTHROPIC_API_KEY="nxpi_org_sec_948a3c2e1f"

# 2. Launch Claude Code or Cursor seamlessly
claude

# Under the hood, NXπ intercepts and enforces:
# - Identity federation via corporate Okta / Entra IdP
# - Automatic PII masking & proprietary IP redacting
# - $500 monthly budget ceiling per engineering squad
# - Real-time audit telemetry written to corporate SIEM`
  },
  {
    id: 'guardrails',
    index: '02',
    badge: 'Security & Compliance',
    navLabel: '02. Runtime Guardrails',
    title: 'Enterprise Runtime Guardrails',
    subtitle: 'Sub-millisecond prompt injection defense, PII redaction, and hallucination bounds.',
    shortDesc: 'Deterministic pre- and post-execution guardrails intercepting adversarial jailbreaks, redacting sensitive corporate data, and bounding model output within cryptographic thresholds.',
    stat: '< 2.8 ms',
    statLabel: 'Evaluation Latency',
    targetSection: 'detail-architecture',
    actionText: 'Explain solution & architecture',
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
    index: '03',
    badge: 'Autonomous Workflows',
    navLabel: '03. Govern & Audit',
    title: 'Govern and Audit of Agents, Workflows & Connected Applications',
    subtitle: 'End-to-end cryptographic provenance across multi-agent systems and enterprise tools.',
    shortDesc: 'Full lifecycle governance for autonomous agents, multi-step workflows, and connected enterprise tools. Dual-key approvals for high-stakes actions with immutable, bit-for-bit replayable audit trails.',
    stat: '100% Provenance',
    statLabel: 'Dual-Key Cryptographic Chain',
    targetSection: 'detail-governed-run',
    actionText: 'Explain solution & architecture',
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
  }
];
