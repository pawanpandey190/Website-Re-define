import React, { useEffect, useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  Lock, 
  ShieldCheck, 
  AlertTriangle, 
  Layers, 
  Terminal, 
  CheckCircle2, 
  Check, 
  Copy,
  ChevronRight,
  Shield,
  FileCheck,
  Server,
  Key,
  Database,
  Globe,
  Hash,
  Cpu,
  HelpCircle,
  FileText
} from 'lucide-react';
import { PLATFORM_SOLUTIONS } from '../data/platformSolutions';

/*
 * SolutionExplainabilityPage — Dedicated Enterprise Explainability Page
 * 
 * When user clicks on the "Enterprise runtime guardrails" tile (or any of the 3 tiles),
 * this page opens with full architectural data.
 * For "Enterprise runtime guardrails", it incorporates the complete data from
 * https://website-1-3plw.onrender.com/security, formatted in the exact colors, font sizes,
 * and monochrome executive palette of the website's first page.
 */
export default function SolutionExplainabilityPage({ 
  initialSolutionId = 'guardrails', 
  onBackHome, 
  onBriefingClick,
  onExploreArchitecture 
}) {
  const [selectedId, setSelectedId] = useState(initialSolutionId);
  const [copied, setCopied] = useState(false);

  // Sync state if prop changes
  useEffect(() => {
    if (initialSolutionId) {
      setSelectedId(initialSolutionId);
    }
  }, [initialSolutionId]);

  // Scroll to top when solution changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [selectedId]);

  const activeSolution = PLATFORM_SOLUTIONS.find(s => s.id === selectedId) || PLATFORM_SOLUTIONS[0];

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentIndex = PLATFORM_SOLUTIONS.findIndex(s => s.id === selectedId);
  const nextSolution = PLATFORM_SOLUTIONS[(currentIndex + 1) % PLATFORM_SOLUTIONS.length];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      
      {/* ═══════════════════════════════════════════════════════════
          TOP STICKY SUB-HEADER WITH SOLUTION SWITCHER
          ═══════════════════════════════════════════════════════════ */}
      <header className="sticky top-20 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md py-3.5 shadow-xs">
        <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 flex flex-wrap items-center justify-between gap-4">
          
          {/* Back to Home Button */}
          <button
            onClick={onBackHome}
            className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700 hover:text-slate-950 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl border border-slate-300 hover:border-slate-400 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>← Back to Platform Solutions</span>
          </button>

          {/* Quick Solution Switcher Tabs */}
          <nav className="flex items-center gap-2 overflow-x-auto py-1">
            {PLATFORM_SOLUTIONS.map((sol) => (
              <button
                key={sol.id}
                onClick={() => {
                  setSelectedId(sol.id);
                  window.location.hash = `solution-${sol.id}`;
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer whitespace-nowrap ${
                  sol.id === selectedId
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {sol.navLabel}
              </button>
            ))}
          </nav>

          {/* CXO Briefing CTA */}
          <button
            onClick={onBriefingClick}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold text-white bg-slate-900 hover:bg-black transition shadow-xs cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Schedule Briefing</span>
          </button>

        </div>
      </header>

      {/* ═══════════════════════════════════════════════════════════
          CONDITION 1: IF GUARDRAILS -> COMPLETE SECURITY & SOVEREIGNTY DATA
          ═══════════════════════════════════════════════════════════ */}
      {selectedId === 'guardrails' ? (
        <div>
          
          {/* Hero Section (Executive Scale & Synchronized Typography) */}
          <section className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 pt-14 sm:pt-20 pb-14 border-b border-slate-200 bg-slate-50/50">
            <div className="max-w-5xl space-y-6">
              
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-slate-900 text-white font-mono text-xs font-bold">
                  TRUST & SECURITY REGISTER
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                  Current as of 21 November 2026
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.12]">
                Self-hosted, federated to your directory, audited in a chain.
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl">
                NXπ runs on infrastructure you control, signs people in through your identity provider and records every governed action in a chained audit log. It is not yet independently certified.
              </p>

              {/* Status Counters Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-4 border-t border-slate-200">
                <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                  <span className="block text-2xl font-mono font-black text-slate-900">56</span>
                  <span className="text-[11px] font-mono font-semibold text-slate-500 uppercase">Controls Mapped</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                  <span className="block text-2xl font-mono font-black text-slate-900">3</span>
                  <span className="text-[11px] font-mono font-semibold text-slate-500 uppercase">In Place</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                  <span className="block text-2xl font-mono font-black text-slate-700">28</span>
                  <span className="text-[11px] font-mono font-semibold text-slate-500 uppercase">Partial</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200">
                  <span className="block text-2xl font-mono font-black text-slate-500">23</span>
                  <span className="text-[11px] font-mono font-semibold text-slate-500 uppercase">Not Claimed</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 col-span-2 sm:col-span-1">
                  <span className="block text-2xl font-mono font-black text-slate-400">2</span>
                  <span className="text-[11px] font-mono font-semibold text-slate-500 uppercase">Out of Scope</span>
                </div>
              </div>

              {/* Quick Section Anchor Jumper */}
              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-600">
                <span className="text-slate-400 font-semibold mr-1">On this page:</span>
                <a href="#sec-assurance" className="hover:text-slate-900 hover:underline">Assurance</a> •
                <a href="#sec-deployment" className="hover:text-slate-900 hover:underline">Deployment</a> •
                <a href="#sec-identity" className="hover:text-slate-900 hover:underline">Identity</a> •
                <a href="#sec-data" className="hover:text-slate-900 hover:underline">Data Protection</a> •
                <a href="#sec-residency" className="hover:text-slate-900 hover:underline">Residency</a> •
                <a href="#sec-audit" className="hover:text-slate-900 hover:underline">Audit Chain</a> •
                <a href="#sec-ai-controls" className="hover:text-slate-900 hover:underline">AI Controls</a> •
                <a href="#sec-not-claimed" className="hover:text-slate-900 hover:underline">Honest Boundaries</a> •
                <a href="#sec-frameworks" className="hover:text-slate-900 hover:underline">Frameworks Matrix</a>
              </div>

            </div>
          </section>

          {/* Body Content */}
          <main className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 py-14 sm:py-20">
            <div className="max-w-5xl space-y-20">
              
              {/* 1. INDEPENDENT ASSURANCE */}
              <section id="sec-assurance" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    Independent Assurance
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    No independent certification yet.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                    The items below are the attestations enterprise buyers ask for first, with their exact status today.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">SOC 2 Type I or Type II report</h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-200 text-slate-700">Not claimed</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      No report exists. The control register maps to the SOC 2 trust services criteria and is the evidence base for an engagement planned within the next six months.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">ISO 27001 and ISO 42001</h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-200 text-slate-700">Not claimed</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      Not certified. ISO 27001 is sequenced after SOC 2 on the engineering roadmap.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">External penetration test</h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-200 text-slate-700">Not claimed</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      No external test has been performed. Authorisation was assessed internally against the OWASP Web Security Testing Guide; an internal assessment is not a substitute for an external test.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">Internal readiness assessments</h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Partial</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      Internal self-assessments against the OWASP Web and LLM Top 10 exist, with verification evidence and named open conditions. They are not independent attestations.
                    </p>
                  </div>
                </div>
              </section>

              {/* 2. DEPLOYMENT MODELS */}
              <section id="sec-deployment" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    Deployment Models
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Self-hosted only. Two installers, one image.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                    There is no shared SaaS. You run NXπ on an Azure estate defined in code or on a single VM on any Docker host.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Server className="w-4 h-4 text-slate-900" />
                        <h3 className="font-bold text-base sm:text-lg text-slate-900">Self-hosted only</h3>
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      No shared SaaS. Azure estate as code or a single-VM package on any Docker host. Negentrophi has no access to your deployment.
                    </p>
                  </div>

                  <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-slate-900" />
                        <h3 className="font-bold text-base sm:text-lg text-slate-900">Azure estate as code</h3>
                      </div>
                      <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      Container Apps, PostgreSQL 17, Redis, Blob storage, Key Vault and Front Door with WAF, defined in Bicep. Central India region, zone-redundant in the production profile.
                    </p>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">
                      <strong>Limit:</strong> The Front Door ingress check does not yet cover the storage upload route, and data-tier credentials are key-based rather than managed identity.
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 rounded-2xl bg-slate-50/70 border border-dashed border-slate-300 space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-slate-500" />
                        <h3 className="font-bold text-base sm:text-lg text-slate-700">Kubernetes, Helm, Terraform, AWS, GCP</h3>
                      </div>
                      <span className="text-[10px] font-mono font-semibold uppercase px-2.5 py-0.5 rounded bg-slate-200 text-slate-600">Planned</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      No Kubernetes, Helm or Terraform deployment path exists today. A Helm chart with the web, worker and scheduler split is first on the engineering roadmap.
                    </p>
                  </div>
                </div>
              </section>

              {/* 3. IDENTITY AND ACCESS */}
              <section id="sec-identity" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    Identity and Access
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Your directory, your rules.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                    Enterprise federation and provisioning are available. Session hardening is available; several controls are off until an organisation administrator turns them on.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <Key className="w-4 h-4 text-slate-900" />
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900">SAML 2.0 & OIDC Federation</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      SAML with required signed assertions; OIDC presets for Okta, Auth0, Keycloak, OneLogin, Ping, Entra and Google.
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 border-t border-slate-100 pt-2">
                      Limit: No SAML encrypted assertions or single logout.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <Shield className="w-4 h-4 text-slate-900" />
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Partial</span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Multi-Factor & Step-Up</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      TOTP, backup codes and email one-time codes; step-up authentication required for break-glass operations and dual approvals.
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 border-t border-slate-100 pt-2">
                      Limit: MFA requirement and lockout are off by default.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <Terminal className="w-4 h-4 text-slate-900" />
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Organisation API Keys</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      Scoped, hashed keys with a required expiry and rotation with overlap; scopes are re-checked against permissions on every decision.
                    </p>
                    <p className="text-[11px] font-mono text-slate-500 border-t border-slate-100 pt-2">
                      Limit: Keys must belong to a human holder identity.
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. DATA PROTECTION AND PII */}
              <section id="sec-data" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    Data Protection and PII
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    What is encrypted, masked and retained, and what is not.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                    Credentials and tokens are encrypted by the application. User content relies on the disk and database encryption of the platform you deploy on. Masking and DLP exist and are off by default.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">Credentials and tokens encrypted at rest</h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      Connector credentials, provider keys, OAuth tokens and webhook secrets are AES-256-GCM encrypted with versioned keys and a rotation procedure.
                    </p>
                    <p className="text-xs font-mono text-slate-500">
                      Limit: User content (chats, documents, embeddings) relies on disk and database encryption, not application-level encryption. No customer-managed keys or HSM.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">PII masking before the model</h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Partial</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      Aadhaar (Verhoeff-checked), PAN, GSTIN, credit cards, IBAN, SSN, email, and phone detected and masked before prompts leave your enclave.
                    </p>
                    <p className="text-xs font-mono text-slate-500">
                      Limit: PII masking covers user prompts before the model call when enabled, not stored content, tool traffic, files or exports.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">Retention and erasure</h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      Chat history retention periods are configurable per organisation. Automated erasure deletes database records and associated blob attachments.
                    </p>
                    <p className="text-xs font-mono text-slate-500">
                      Limit: Erasure is administrator-driven, not self-service, and the export omits some stores.
                    </p>
                  </div>
                </div>
              </section>

              {/* 5. DATA RESIDENCY */}
              <section id="sec-residency" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    Data Residency
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Residency is a deployment choice, not a product control.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                    Because NXπ is self-hosted, your data never crosses geography unless you configure an external model endpoint in another region.
                  </p>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-slate-900" />
                      <h3 className="font-bold text-base sm:text-lg text-slate-900">Data residency and region pinning</h3>
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded bg-slate-900 text-white">Available</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    You choose the cloud region or bare-metal facility. Azure templates pin PostgreSQL, Redis, Container Apps and Blob storage to your designated region (e.g., Central India).
                  </p>
                </div>
              </section>

              {/* 6. AUDIT CHAIN */}
              <section id="sec-audit" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    Audit and Chain of Custody
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Chained, append-only, delivered at least once, verified nightly.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                    Every governed decision produces an audit event chained cryptographically.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <Hash className="w-4 h-4 text-slate-900" />
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900">HMAC-SHA256 Hash Chain</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      Each audit record includes the cryptographic digest of the prior record, forming an immutable tamper-evident chain.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <Database className="w-4 h-4 text-slate-900" />
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Append-Only Audit Log</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      PostgreSQL write-only streaming to corporate SIEMs (Splunk, Datadog, Microsoft Sentinel) with at-least-once delivery.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <CheckCircle2 className="w-4 h-4 text-slate-900" />
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900">Nightly Verification</h3>
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      Automated scheduled task recalculates the mathematical continuity of the entire cryptographic chain nightly.
                    </p>
                  </div>
                </div>
              </section>

              {/* 7. AI RUNTIME CONTROLS */}
              <section id="sec-ai-controls" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    AI and Agent Runtime Controls
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Controls that only matter once agents can act.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                    When models move from answering questions to invoking tools and modifying ERP databases, standard API security fails. NXπ operates as the kernel control plane.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">All inference passes the gateway</h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      Every prompt, image, and tool execution is routed through local policy checks. Model vendor credentials remain locked in the enclave.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">Prompt injection and jailbreak detection</h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      Deterministic WASM filters and vector heuristics detecting direct and indirect prompt injections before model execution.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-slate-900">Evaluation gate before release</h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                      System prompts, tool schemas, and model configs must pass automated evaluation test suites before promotion to production.
                    </p>
                  </div>
                </div>
              </section>

              {/* 8. HONEST BOUNDARIES / NOT CLAIMED */}
              <section id="sec-not-claimed" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    Transparent Boundaries
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    The sentences you will not find on this site.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                    Enterprise software security is undermined by misleading claims. Here is what is explicitly not claimed or bounded today:
                  </p>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-slate-100 border-2 border-slate-300 space-y-4">
                  <div className="space-y-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    <p>
                      <strong>Authentication:</strong> No passkeys or WebAuthn, no SMS or push MFA, no risk-based or adaptive authentication, no geo-fencing. MFA requirement and account lockout are off by default per organisation. Identity provider presets are configured and verified by automated tests, not certified with each vendor.
                    </p>
                    <p>
                      <strong>Encryption:</strong> Credentials and tokens are encrypted by the application; chats, documents and embeddings rely on disk and database encryption. No customer-managed keys or HSM. TLS terminates at the ingress and is not enforced end to end inside the deployment.
                    </p>
                    <p>
                      <strong>Data subject operations:</strong> Erasure is administrator-driven, not self-service, and the export omits some stores. PII masking covers user prompts before the model call when enabled, not stored content, tool traffic, files or exports.
                    </p>
                    <p>
                      <strong>Defaults:</strong> Many governance controls ship switched off. The operator or an organisation administrator must switch on PII masking, DLP, account lockout, separation of duties on every grant path, chat and attachment retention, backups and the isolated code runner. <em>On this site, available never means switched on.</em>
                    </p>
                    <p>
                      <strong>Supply chain:</strong> No signed images, SBOM or provenance attestations; base images are tag-pinned rather than digest-pinned.
                    </p>
                  </div>
                </div>
              </section>

              {/* 9. FRAMEWORKS MATRIX */}
              <section id="sec-frameworks" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    Compliance Frameworks
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    Mapped to five frameworks. Not certified.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                    NXπ maintains a control register mapped to SOC 2, GDPR, HIPAA, PCI DSS, DPDP (India). In place requires complete test coverage; partial requires a stated limit; not claimed names the operator gap.
                  </p>
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
                  <table className="w-full border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 font-mono font-bold text-slate-900">
                        <th className="p-4 sm:p-5">Framework</th>
                        <th className="p-4 sm:p-5">Controls</th>
                        <th className="p-4 sm:p-5">In Place</th>
                        <th className="p-4 sm:p-5">Partial</th>
                        <th className="p-4 sm:p-5">Not Claimed</th>
                        <th className="p-4 sm:p-5">Out of Scope</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 font-mono">
                      <tr className="hover:bg-slate-50/60 transition-colors">
                        <td className="p-4 sm:p-5 font-bold text-slate-900 font-sans">SOC 2</td>
                        <td className="p-4 sm:p-5">9</td>
                        <td className="p-4 sm:p-5 font-bold text-slate-900">1</td>
                        <td className="p-4 sm:p-5 text-slate-700">7</td>
                        <td className="p-4 sm:p-5 text-slate-500">1</td>
                        <td className="p-4 sm:p-5 text-slate-400">0</td>
                      </tr>
                      <tr className="hover:bg-slate-50/60 transition-colors">
                        <td className="p-4 sm:p-5 font-bold text-slate-900 font-sans">GDPR</td>
                        <td className="p-4 sm:p-5">11</td>
                        <td className="p-4 sm:p-5 font-bold text-slate-900">0</td>
                        <td className="p-4 sm:p-5 text-slate-700">6</td>
                        <td className="p-4 sm:p-5 text-slate-500">5</td>
                        <td className="p-4 sm:p-5 text-slate-400">0</td>
                      </tr>
                      <tr className="hover:bg-slate-50/60 transition-colors">
                        <td className="p-4 sm:p-5 font-bold text-slate-900 font-sans">HIPAA</td>
                        <td className="p-4 sm:p-5">13</td>
                        <td className="p-4 sm:p-5 font-bold text-slate-900">1</td>
                        <td className="p-4 sm:p-5 text-slate-700">8</td>
                        <td className="p-4 sm:p-5 text-slate-500">4</td>
                        <td className="p-4 sm:p-5 text-slate-400">0</td>
                      </tr>
                      <tr className="hover:bg-slate-50/60 transition-colors">
                        <td className="p-4 sm:p-5 font-bold text-slate-900 font-sans">PCI DSS</td>
                        <td className="p-4 sm:p-5">3</td>
                        <td className="p-4 sm:p-5 font-bold text-slate-900">0</td>
                        <td className="p-4 sm:p-5 text-slate-700">1</td>
                        <td className="p-4 sm:p-5 text-slate-500">0</td>
                        <td className="p-4 sm:p-5 text-slate-400">2</td>
                      </tr>
                      <tr className="hover:bg-slate-50/60 transition-colors">
                        <td className="p-4 sm:p-5 font-bold text-slate-900 font-sans">DPDP (India)</td>
                        <td className="p-4 sm:p-5">20</td>
                        <td className="p-4 sm:p-5 font-bold text-slate-900">1</td>
                        <td className="p-4 sm:p-5 text-slate-700">6</td>
                        <td className="p-4 sm:p-5 text-slate-500">13</td>
                        <td className="p-4 sm:p-5 text-slate-400">0</td>
                      </tr>
                      <tr className="bg-slate-100 font-bold text-slate-900">
                        <td className="p-4 sm:p-5 font-sans">All Frameworks</td>
                        <td className="p-4 sm:p-5">56</td>
                        <td className="p-4 sm:p-5">3</td>
                        <td className="p-4 sm:p-5">28</td>
                        <td className="p-4 sm:p-5">23</td>
                        <td className="p-4 sm:p-5">2</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* DPDP Detail Box */}
                <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <h3 className="font-bold text-base sm:text-lg text-slate-900">
                    Digital Personal Data Protection Act (India) — Built vs. Not Built
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="text-xs font-mono font-bold text-slate-900 uppercase">Built Today:</div>
                      <ul className="space-y-1.5 text-xs text-slate-700 font-normal">
                        <li>• Aadhaar (Verhoeff-checked), PAN, GSTIN detection & masking</li>
                        <li>• One-click DPDP guardrail preset (PII, DLP, injection block)</li>
                        <li>• Per-organisation framework switch & coverage page</li>
                        <li>• Voice audio erased with account or organisation</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs font-mono font-bold text-slate-500 uppercase">Not Built (Planned):</div>
                      <ul className="space-y-1.5 text-xs text-slate-500 font-normal">
                        <li>• Consent ledger and notices</li>
                        <li>• Breach record and 72-hour clock</li>
                        <li>• Grievance desk and nomination</li>
                        <li>• Processor register and cross-border gate</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* 10. RESPONSIBLE DISCLOSURE & QUESTIONNAIRE VERIFICATION */}
              <section className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white space-y-6">
                <div className="space-y-3">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400">
                    Verification & Questionnaire Pack
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                    Bring your architects and verify the claims.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-2xl">
                    We answer security questionnaires from the register, control by control. Ask for the pack in a briefing, or run a technical evaluation on your own infrastructure and verify the claims on a working deployment.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <button
                    onClick={onBriefingClick}
                    className="px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-slate-900 bg-white hover:bg-slate-100 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Lock className="w-4 h-4 text-slate-900" />
                    <span>Book an Architecture Briefing</span>
                  </button>

                  <a
                    href="mailto:askus@negentrophi.com"
                    className="px-7 py-3.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all cursor-pointer text-center"
                  >
                    Responsible Disclosure (askus@negentrophi.com)
                  </a>
                </div>
              </section>

              {/* Bottom Navigation */}
              <div className="pt-10 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
                <button
                  onClick={() => {
                    setSelectedId(nextSolution.id);
                    window.location.hash = `solution-${nextSolution.id}`;
                  }}
                  className="w-full sm:w-auto p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left transition-all cursor-pointer group"
                >
                  <div className="text-[10px] font-mono text-slate-500 uppercase">
                    Next Platform Solution
                  </div>
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-2 group-hover:text-black">
                    <span>{nextSolution.title}</span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                <button
                  onClick={onBackHome}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 transition cursor-pointer text-center"
                >
                  ← Back to Homepage
                </button>
              </div>

            </div>
          </main>

        </div>
      ) : (
        /* ═══════════════════════════════════════════════════════════
            CONDITION 2: OTHER SOLUTIONS (CODING GATEWAY, GOVERN & AUDIT)
            ═══════════════════════════════════════════════════════════ */
        <div>
          {/* Main Hero Block */}
          <section className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 pt-14 sm:pt-20 pb-12 border-b border-slate-200 bg-slate-50/50">
            <div className="max-w-5xl space-y-5">
              
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-slate-900 text-white font-mono text-xs font-bold">
                  {activeSolution.index}
                </span>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                  {activeSolution.badge} • Deep Architectural Explainability
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-[1.12]">
                {activeSolution.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-3xl">
                {activeSolution.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 flex items-center gap-2 shadow-2xs">
                  <span className="text-slate-400 font-normal">Standard:</span>
                  <span>{activeSolution.stat}</span>
                </div>
                <div className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 flex items-center gap-2 shadow-2xs">
                  <span className="text-slate-400 font-normal">Focus:</span>
                  <span>{activeSolution.statLabel}</span>
                </div>
                <div className="px-3.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 flex items-center gap-2 shadow-2xs">
                  <span className="text-slate-400 font-normal">Deployment:</span>
                  <span>Self-Hosted Sovereign Enclave</span>
                </div>
              </div>

            </div>
          </section>

          {/* Explainability Content */}
          <main className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 py-12 sm:py-16">
            <div className="max-w-5xl space-y-14">
              
              {/* 1. THE PROBLEM */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                  <AlertTriangle className="w-4 h-4 text-slate-900" />
                  <span>1. The Problem: Enterprise Risk & Exposure</span>
                </div>
                
                <div className="p-6 sm:p-8 rounded-2xl bg-slate-100 border-2 border-slate-300 space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    Uncontrolled Seats & Model Vendor Billing Sprawl
                  </h3>
                  <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal">
                    {activeSolution.problem}
                  </p>
                </div>
              </section>

              {/* 2. THE PLATFORM SOLUTION */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                  <Layers className="w-4 h-4 text-slate-900" />
                  <span>2. The Platform Solution: How NXπ Enforces Order</span>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                    An Independent Control Plane Between Tools & Providers
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                    {activeSolution.solution}
                  </p>
                </div>
              </section>

              {/* 3. GOVERNANCE THAT MAKES IT SAFE */}
              <section className="space-y-5">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-slate-900" />
                  <span>3. Governance That Makes It Safe</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeSolution.governance.map((item, idx) => (
                    <div 
                      key={idx}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-400 transition-all space-y-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                        <h4 className="text-sm sm:text-base font-bold text-slate-900">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal pl-6.5">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. SYSTEMS IT REACHES */}
              <section className="space-y-4">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                  4. Systems & Protocols It Reaches
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex flex-wrap gap-2.5">
                    {activeSolution.systems.map((sys, idx) => (
                      <span 
                        key={idx}
                        className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-mono text-xs font-bold shadow-2xs"
                      >
                        {sys}
                      </span>
                    ))}
                  </div>
                </div>
              </section>

              {/* 5. CONFIGURATION & TERMINAL BLUEPRINT */}
              <section className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                    <Terminal className="w-4 h-4 text-slate-900" />
                    <span>5. Configuration & Terminal Endpoint Setup</span>
                  </div>
                  <button
                    onClick={() => handleCopy(activeSolution.terminalSnippet)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-mono font-semibold text-slate-700 transition cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-slate-900" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Blueprint'}</span>
                  </button>
                </div>

                <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl">
                  <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                      <span className="w-2.5 h-2.5 rounded-full bg-slate-700" />
                      <span className="ml-2 text-slate-300 font-semibold">{activeSolution.codeSnippetTitle}</span>
                    </div>
                    <span>bash / yaml</span>
                  </div>
                  <pre className="p-6 font-mono text-xs sm:text-[13px] text-slate-200 overflow-x-auto leading-relaxed">
                    <code>{activeSolution.terminalSnippet}</code>
                  </pre>
                </div>
              </section>

              {/* 6. REGULATORY COMPLIANCE MAPPING */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
                  <FileCheck className="w-4 h-4 text-slate-900" />
                  <span>6. Regulatory Compliance & CISO Mapping</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeSolution.complianceFrameworks.map((framework, idx) => (
                    <div 
                      key={idx}
                      className="p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3 text-xs sm:text-sm font-mono text-slate-800"
                    >
                      <Shield className="w-4 h-4 text-slate-900 shrink-0" />
                      <span className="font-semibold">{framework}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Bottom Actions */}
              <div className="pt-10 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-6">
                <button
                  onClick={() => {
                    setSelectedId(nextSolution.id);
                    window.location.hash = `solution-${nextSolution.id}`;
                  }}
                  className="w-full sm:w-auto p-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-left transition-all cursor-pointer group"
                >
                  <div className="text-[10px] font-mono text-slate-500 uppercase">
                    Next Solution
                  </div>
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-2 group-hover:text-black">
                    <span>{nextSolution.title}</span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => onExploreArchitecture(activeSolution.targetSection)}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 transition cursor-pointer text-center"
                  >
                    Inspect 6 Architectural Moats
                  </button>
                  
                  <button
                    onClick={onBriefingClick}
                    className="w-full sm:w-auto px-7 py-3 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-black transition cursor-pointer text-center flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Schedule CXO Briefing</span>
                  </button>
                </div>
              </div>

            </div>
          </main>
        </div>
      )}

    </div>
  );
}
