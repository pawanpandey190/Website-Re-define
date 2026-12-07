/*
 * Concise Visual-First Data for the 4 Core Dimensions Across NXπ Pillars:
 *   1. Organization-Wise
 *   2. Role-Wise
 *   3. Productivity-Wise
 *   4. Scalability
 *
 * Ultra-short scan labels paired with bespoke SVG schematics (zero prose walls).
 */

export const PILLAR_BENEFITS = {
  guardrails: {
    eyebrow: '01 • Runtime Guardrails Impact',
    headline: 'Protection, visibility, and speed across every layer.',
    organization: {
      title: 'Organization-Wise',
      tag: 'Single Boundary',
      centerMetric: '100%',
      centerLabel: 'In-Path Inspection',
      flowFrom: ['Personal Keys', 'Rogue Prompts', 'Ungoverned Tools'],
      flowTo: ['Scoped Org Keys', 'PII Masked Pre-Egress', '56-Control Evidence']
    },
    role: {
      title: 'Role-Wise',
      tag: 'Every Leader Equipped',
      cards: [
        { role: 'CISO', title: 'In-Path Blocking', stat: '0 Inline Checks' },
        { role: 'CFO', title: 'Hard Spend Brake', stat: 'Zero Markup' },
        { role: 'CIO', title: '11 Providers Unified', stat: '1 Gateway' },
        { role: 'RISK', title: 'DPDP & EU AI Map', stat: 'Gaps Shown' }
      ]
    },
    productivity: {
      title: 'Productivity-Wise',
      tag: 'Enforce Once at Gateway',
      beforeLabel: 'Custom regex & checks per app',
      afterLabel: '1 Boundary → All Runtime Checks',
      metrics: [
        { value: '11', label: 'PII Entity Detectors' },
        { value: '5 + 5', label: 'Injection & Jailbreak Scans' },
        { value: '0', label: 'App Code Rewrites' }
      ]
    },
    scalability: {
      title: 'Scalability',
      tag: 'Grow Safely',
      bars: [
        { name: 'Model Adapters', value: '11', pct: 68 },
        { name: 'Catalogued Models', value: '63', pct: 95 },
        { name: 'Quota Cascade Tiers', value: '4 Tiers', pct: 82 }
      ],
      chips: ['Cloud + Local Ollama', 'Auto Model Succession', 'Velocity Ceilings']
    }
  },

  'govern-audit': {
    eyebrow: '02 • Governance & Audit Impact',
    headline: 'Accountable agents from executive approval to replayable proof.',
    organization: {
      title: 'Organization-Wise',
      tag: 'Enforced Isolation',
      centerMetric: '46',
      centerLabel: 'Forced RLS DB Tables',
      flowFrom: ['Black-Box Agents', 'Self-Approved Edits', 'Cross-Dept Leaks'],
      flowTo: ['Signed Execution', 'Dual-Actor HITL', 'Nightly HMAC Proof']
    },
    role: {
      title: 'Role-Wise',
      tag: 'Clear Authority',
      cards: [
        { role: 'CEO', title: 'Defensible Outcomes', stat: 'Human Signed' },
        { role: 'CTO', title: 'Zero Audit Plumbing', stat: 'Native Replay' },
        { role: 'OPS', title: '1 Decision Queue', stat: 'Edit & Reassign' },
        { role: 'AUDIT', title: 'Tamper-Evident Chain', stat: 'Verified Nightly' }
      ]
    },
    productivity: {
      title: 'Productivity-Wise',
      tag: 'Zero Decision Latency',
      beforeLabel: 'Manual reviews slow runs',
      afterLabel: 'Checks Inside Every Run',
      metrics: [
        { value: '52', label: 'Workflow Node Kinds' },
        { value: '14', label: 'Ready Connectors' },
        { value: '7', label: 'Auto Eval Graders' }
      ]
    },
    scalability: {
      title: 'Scalability',
      tag: 'Architecture That Holds',
      bars: [
        { name: 'Gated API Routes', value: '562', pct: 96 },
        { name: 'Agent Sub-Depth', value: 'Depth 3', pct: 74 },
        { name: 'Memory Scopes', value: '6 Scopes', pct: 85 }
      ],
      chips: ['42 Boundary Rules', '1.4:1 Test Ratio', 'MCP & A2A Open']
    }
  },

  'deployment-strategy': {
    eyebrow: '03 • Sovereign Deployment Impact',
    headline: 'Your infrastructure, zero SaaS exposure, built to scale.',
    organization: {
      title: 'Organization-Wise',
      tag: 'Zero Shared SaaS',
      centerMetric: '0%',
      centerLabel: 'Vendor Data Access',
      flowFrom: ['Multi-Tenant SaaS', 'Cloud Lock-In', 'Data Transit Risk'],
      flowTo: ['Your Enclave Only', 'Region Pinned', 'Your Provider Keys']
    },
    role: {
      title: 'Role-Wise',
      tag: 'Aligned Teams',
      cards: [
        { role: 'PLATFORM', title: '1 Image, 2 Installers', stat: 'OTel + Rollback' },
        { role: 'IDENTITY', title: 'Your IdP & Keys', stat: 'SAML · OIDC · SCIM' },
        { role: 'RISK', title: 'Custody Audit Stream', stat: 'Exportable Chain' },
        { role: 'TEAMS', title: 'Pre-Cleared Boundary', stat: 'Instant Launch' }
      ]
    },
    productivity: {
      title: 'Productivity-Wise',
      tag: 'Turnkey Rollout',
      beforeLabel: 'Multi-quarter infra setup',
      afterLabel: '90m Briefing → Go Live',
      metrics: [
        { value: '4 Steps', label: 'Briefing to Scale' },
        { value: '1', label: 'Unified Container' },
        { value: '2', label: 'Certified Installers' }
      ]
    },
    scalability: {
      title: 'Scalability',
      tag: 'Single Install → Multi-Org',
      bars: [
        { name: 'Multi-Org Isolation', value: 'RLS', pct: 92 },
        { name: 'Azure Production HA', value: 'Zone-HA', pct: 88 },
        { name: 'Roadmap Targets', value: 'K8s / AWS / GCP', pct: 70 }
      ],
      chips: ['Azure Bicep IaC', 'Single-VM Linux', 'Air-Gap Ollama Ready']
    }
  }
};
