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
  FileText,
  Users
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
          CONDITION 1: IF GUARDRAILS -> COMPLETE SECURITY & SOVEREIGNTY DATA
          ═══════════════════════════════════════════════════════════ */}
      {selectedId === 'guardrails' ? (
        <div>
          
          {/* Hero Section (Expansive 2-Column Layout: Text on Left, Tiles on Right, Staggered Entrance Animation) */}
          <section className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14 pt-16 sm:pt-24 pb-16 sm:pb-20 border-b border-slate-200 bg-slate-50/50 relative overflow-hidden">
            <div key={`hero-guardrails-${selectedId}`} className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
              
              {/* Left Column: Text Elements Entering One by One */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. Register Badge */}
                <div className="animate-hero-stagger" style={{ animationDelay: '100ms' }}>
                  <span className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white font-mono text-xs sm:text-[13px] font-bold uppercase tracking-wider">
                    TRUST & SECURITY REGISTER
                  </span>
                </div>

                {/* 2. Main Headline */}
                <h1 
                  className="animate-hero-stagger text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 tracking-[-0.03em] leading-[1.12]"
                  style={{ animationDelay: '260ms' }}
                >
                  Self-hosted, federated to your directory, audited in a chain.
                </h1>

                {/* 3. Subtitle / Architectural Lead */}
                <p 
                  className="animate-hero-stagger text-base sm:text-lg text-slate-600 font-normal leading-relaxed"
                  style={{ animationDelay: '420ms' }}
                >
                  NXπ runs on infrastructure you control, signs people in through your identity provider and records every governed action in a chained audit log. It is not yet independently certified.
                </p>

              </div>

              {/* Right Column: Status & Control Tiles Mosaic */}
              <div className="lg:col-span-5 w-full">
                <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                  
                  {/* Primary Hero Tile: 56 Controls Mapped */}
                  <div 
                    className="animate-hero-stagger col-span-2 p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center justify-between"
                    style={{ animationDelay: '580ms' }}
                  >
                    <div>
                      <span className="block text-3xl sm:text-4xl lg:text-5xl font-mono font-black text-slate-900">56</span>
                      <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                        Controls Mapped in Register
                      </span>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-slate-700 uppercase tracking-wide">
                      5 Frameworks
                    </span>
                  </div>

                  {/* Tile 2: In Place */}
                  <div 
                    className="animate-hero-stagger p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs"
                    style={{ animationDelay: '700ms' }}
                  >
                    <span className="block text-2xl sm:text-3xl font-mono font-black text-slate-900">3</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-0.5 block">
                      In Place
                    </span>
                  </div>

                  {/* Tile 3: Partial */}
                  <div 
                    className="animate-hero-stagger p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs"
                    style={{ animationDelay: '820ms' }}
                  >
                    <span className="block text-2xl sm:text-3xl font-mono font-black text-slate-700">28</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-0.5 block">
                      Partial
                    </span>
                  </div>

                  {/* Tile 4: Not Claimed */}
                  <div 
                    className="animate-hero-stagger p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs"
                    style={{ animationDelay: '940ms' }}
                  >
                    <span className="block text-2xl sm:text-3xl font-mono font-black text-slate-500">23</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-0.5 block">
                      Not Claimed
                    </span>
                  </div>

                  {/* Tile 5: Out of Scope */}
                  <div 
                    className="animate-hero-stagger p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs"
                    style={{ animationDelay: '1060ms' }}
                  >
                    <span className="block text-2xl sm:text-3xl font-mono font-black text-slate-400">2</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-0.5 block">
                      Out of Scope
                    </span>
                  </div>

                </div>
              </div>

            </div>
          </section>

          {/* Body Content */}
          <main className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 py-14 sm:py-20">
            <div className="w-full space-y-20">
              
              {/* 1. INDEPENDENT ASSURANCE */}
              <section id="sec-assurance" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Independent Assurance
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    No independent certification yet.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    The items below are the attestations enterprise buyers ask for first, with their exact status today.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                  <div className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">SOC 2 Type I or II</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-200 text-slate-700">Not claimed</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        No report exists. The control register maps to the SOC 2 trust services criteria and is the evidence base for an engagement planned within the next six months.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">ISO 27001 & 42001</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-200 text-slate-700">Not claimed</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Not certified. ISO 27001 is sequenced after SOC 2 on the engineering roadmap.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Penetration Test</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-200 text-slate-700">Not claimed</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        No external test has been performed. Authorisation was assessed internally against OWASP Testing Guide; an internal assessment is not a substitute for an external test.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Internal Readiness</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Partial</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Internal self-assessments against the OWASP Web and LLM Top 10 exist, with verification evidence and named open conditions. They are not independent attestations.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. DEPLOYMENT MODELS */}
              <section id="sec-deployment" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Deployment Models
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    Self-hosted only. Two installers, one image.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    There is no shared SaaS. You run NXπ on an Azure estate defined in code or on a single VM on any Docker host.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Server className="w-5 h-5 text-slate-900" />
                          <h3 className="font-bold text-lg sm:text-xl text-slate-900">Self-hosted only</h3>
                        </div>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        No shared SaaS. Azure estate as code or a single-VM package on any Docker host. Negentrophi has no access to your deployment.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Database className="w-5 h-5 text-slate-900" />
                          <h3 className="font-bold text-lg sm:text-xl text-slate-900">Azure estate as code</h3>
                        </div>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Container Apps, PostgreSQL 17, Redis, Blob storage, Key Vault and Front Door with WAF, defined in Bicep. Central India region, zone-redundant in the production profile.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono text-slate-700">
                      <strong>Limit:</strong> Front Door ingress check does not yet cover storage upload, and data-tier credentials are key-based.
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50/70 border border-dashed border-slate-300 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Layers className="w-5 h-5 text-slate-500" />
                          <h3 className="font-bold text-lg sm:text-xl text-slate-700">Kubernetes & Multi-Cloud</h3>
                        </div>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-200 text-slate-600">Planned</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        No Kubernetes, Helm or Terraform deployment path exists today. A Helm chart with the web, worker and scheduler split is first on the engineering roadmap.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 3. IDENTITY AND ACCESS */}
              <section id="sec-identity" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Identity and Access
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    Your directory, your rules.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Enterprise federation and provisioning are available. Session hardening is available; several controls are off until an organisation administrator turns them on.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Key className="w-5 h-5 text-slate-900" />
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                      </div>
                      <h3 className="font-bold text-lg sm:text-xl text-slate-900">SAML 2.0 & OIDC Federation</h3>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        SAML with required signed assertions; OIDC presets for Okta, Auth0, Keycloak, OneLogin, Ping, Entra and Google.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-100 pt-3">
                      Limit: No SAML encrypted assertions or single logout.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Shield className="w-5 h-5 text-slate-900" />
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Partial</span>
                      </div>
                      <h3 className="font-bold text-lg sm:text-xl text-slate-900">Multi-Factor & Step-Up</h3>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        TOTP, backup codes and email one-time codes; step-up authentication required for break-glass operations and dual approvals.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-100 pt-3">
                      Limit: MFA requirement and lockout are off by default.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Terminal className="w-5 h-5 text-slate-900" />
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                      </div>
                      <h3 className="font-bold text-lg sm:text-xl text-slate-900">Organisation API Keys</h3>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Scoped, hashed keys with a required expiry and rotation with overlap; scopes are re-checked against permissions on every decision.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-100 pt-3">
                      Limit: Keys must belong to a human holder identity.
                    </p>
                  </div>
                </div>
              </section>

              {/* 4. DATA PROTECTION AND PII */}
              <section id="sec-data" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Data Protection and PII
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    What is encrypted, masked and retained, and what is not.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Credentials and tokens are encrypted by the application. User content relies on the disk and database encryption of the platform you deploy on. Masking and DLP exist and are off by default.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Encrypted at rest</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Connector credentials, provider keys, OAuth tokens and webhook secrets are AES-256-GCM encrypted with versioned keys and rotation.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-200 pt-3">
                      Limit: User content relies on disk/database encryption. No customer-managed HSM.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">PII masking</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Partial</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Aadhaar (Verhoeff-checked), PAN, GSTIN, credit cards, IBAN, SSN, email, and phone detected and masked before prompts leave your enclave.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-200 pt-3">
                      Limit: PII masking covers prompts when enabled, not tool traffic, files or exports.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Retention & erasure</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Chat history retention periods are configurable per organisation. Automated erasure deletes database records and associated blob attachments.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-200 pt-3">
                      Limit: Erasure is administrator-driven, not self-service.
                    </p>
                  </div>
                </div>
              </section>

              {/* 5. DATA RESIDENCY */}
              <section id="sec-residency" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Data Residency
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    Residency is a deployment choice, not a product control.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Because NXπ is self-hosted, your data never crosses geography unless you configure an external model endpoint in another region.
                  </p>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Globe className="w-5 h-5 text-slate-900" />
                      <h3 className="font-bold text-lg sm:text-xl text-slate-900">Data residency and region pinning</h3>
                    </div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                  </div>
                  <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                    You choose the cloud region or bare-metal facility. Azure templates pin PostgreSQL, Redis, Container Apps and Blob storage to your designated region (e.g., Central India).
                  </p>
                </div>
              </section>

              {/* 6. AUDIT CHAIN */}
              <section id="sec-audit" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Audit and Chain of Custody
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    Chained, append-only, delivered at least once, verified nightly.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Every governed decision produces an audit event chained cryptographically.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <Hash className="w-5 h-5 text-slate-900" />
                      <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <h3 className="font-bold text-lg sm:text-xl text-slate-900">HMAC-SHA256 Hash Chain</h3>
                    <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                      Each audit record includes the cryptographic digest of the prior record, forming an immutable tamper-evident chain.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <Database className="w-5 h-5 text-slate-900" />
                      <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <h3 className="font-bold text-lg sm:text-xl text-slate-900">Append-Only Audit Log</h3>
                    <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                      PostgreSQL write-only streaming to corporate SIEMs (Splunk, Datadog, Microsoft Sentinel) with at-least-once delivery.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <CheckCircle2 className="w-5 h-5 text-slate-900" />
                      <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <h3 className="font-bold text-lg sm:text-xl text-slate-900">Nightly Verification</h3>
                    <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                      Automated scheduled task recalculates the mathematical continuity of the entire cryptographic chain nightly.
                    </p>
                  </div>
                </div>
              </section>

              {/* 7. AI RUNTIME CONTROLS */}
              <section id="sec-ai-controls" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    AI and Agent Runtime Controls
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    Controls that only matter once agents can act.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    When models move from answering questions to invoking tools and modifying ERP databases, standard API security fails. NXπ operates as the kernel control plane.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg sm:text-xl text-slate-900">All inference passes gateway</h3>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                      Every prompt, image, and tool execution is routed through local policy checks. Model vendor credentials remain locked in the enclave.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg sm:text-xl text-slate-900">Prompt injection detection</h3>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                      Deterministic WASM filters and vector heuristics detecting direct and indirect prompt injections before model execution.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-lg sm:text-xl text-slate-900">Evaluation gate before release</h3>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                    </div>
                    <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                      System prompts, tool schemas, and model configs must pass automated evaluation test suites before promotion to production.
                    </p>
                  </div>
                </div>
              </section>

              {/* 8. HONEST BOUNDARIES / NOT CLAIMED */}
              <section id="sec-not-claimed" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Transparent Boundaries
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    The sentences you will not find on this site.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Enterprise software security is undermined by misleading claims. Here is what is explicitly not claimed or bounded today:
                  </p>
                </div>

                <div className="p-6 sm:p-10 rounded-2xl bg-slate-100 border-2 border-slate-300 space-y-4">
                  <div className="space-y-4 text-base sm:text-[1.05rem] text-slate-800 leading-relaxed font-normal">
                    <p>
                      <strong className="text-slate-900 font-bold">Authentication:</strong> No passkeys or WebAuthn, no SMS or push MFA, no risk-based or adaptive authentication, no geo-fencing. MFA requirement and account lockout are off by default per organisation. Identity provider presets are configured and verified by automated tests, not certified with each vendor.
                    </p>
                    <p>
                      <strong className="text-slate-900 font-bold">Encryption:</strong> Credentials and tokens are encrypted by the application; chats, documents and embeddings rely on disk and database encryption. No customer-managed keys or HSM. TLS terminates at the ingress and is not enforced end to end inside the deployment.
                    </p>
                    <p>
                      <strong className="text-slate-900 font-bold">Data subject operations:</strong> Erasure is administrator-driven, not self-service, and the export omits some stores. PII masking covers user prompts before the model call when enabled, not stored content, tool traffic, files or exports.
                    </p>
                    <p>
                      <strong className="text-slate-900 font-bold">Defaults:</strong> Many governance controls ship switched off. The operator or an organisation administrator must switch on PII masking, DLP, account lockout, separation of duties on every grant path, chat and attachment retention, backups and the isolated code runner. <em>On this site, available never means switched on.</em>
                    </p>
                    <p>
                      <strong className="text-slate-900 font-bold">Supply chain:</strong> No signed images, SBOM or provenance attestations; base images are tag-pinned rather than digest-pinned.
                    </p>
                  </div>
                </div>
              </section>

              {/* 9. FRAMEWORKS MATRIX */}
              <section id="sec-frameworks" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Compliance Frameworks
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    Mapped to five frameworks. Not certified.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    NXπ maintains a control register mapped to SOC 2, GDPR, HIPAA, PCI DSS, DPDP (India). In place requires complete test coverage; partial requires a stated limit; not claimed names the operator gap.
                  </p>
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs w-full">
                  <table className="w-full border-collapse text-left text-sm sm:text-base">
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
                <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 w-full">
                  <h3 className="font-bold text-lg sm:text-xl text-slate-900">
                    Digital Personal Data Protection Act (India) — Built vs. Not Built
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="text-xs sm:text-[13px] font-mono font-bold text-slate-900 uppercase tracking-wider">Built Today:</div>
                      <ul className="space-y-2 text-base text-slate-700 font-normal leading-relaxed">
                        <li>• Aadhaar (Verhoeff-checked), PAN, GSTIN detection & masking</li>
                        <li>• One-click DPDP guardrail preset (PII, DLP, injection block)</li>
                        <li>• Per-organisation framework switch & coverage page</li>
                        <li>• Voice audio erased with account or organisation</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider">Not Built (Planned):</div>
                      <ul className="space-y-2 text-base text-slate-500 font-normal leading-relaxed">
                        <li>• Consent ledger and notices</li>
                        <li>• Breach record and 72-hour clock</li>
                        <li>• Grievance desk and nomination</li>
                        <li>• Processor register and cross-border gate</li>
                      </ul>
                    </div>
                  </div>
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
                  <div className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                    Next Platform Solution
                  </div>
                  <div className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2 group-hover:text-black">
                    <span>{nextSolution.title}</span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                <button
                  onClick={onBackHome}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-base font-bold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 transition cursor-pointer text-center"
                >
                  ← Back to Homepage
                </button>
              </div>

            </div>
          </main>

        </div>
      ) : selectedId === 'govern-audit' ? (
        /* ═══════════════════════════════════════════════════════════
            CONDITION 2: GOVERN AND AUDIT OF AGENTS, WORKFLOWS & CONNECTED APPLICATIONS
            Complete data sourced from https://website-1-3plw.onrender.com/governance#hitl
            ═══════════════════════════════════════════════════════════ */
        <div>
          {/* Hero Section: Expansive 2-Column with Staggered Entrance */}
          <section className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14 pt-16 sm:pt-24 pb-16 sm:pb-20 border-b border-slate-200 bg-slate-50/50 relative overflow-hidden">
            <div key={`hero-govern-${selectedId}`} className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
              
              {/* Left Column: Text Elements Entering One by One */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. Solution Badge */}
                <div className="animate-hero-stagger" style={{ animationDelay: '100ms' }}>
                  <span className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-white font-mono text-xs sm:text-[13px] font-bold uppercase tracking-wider">
                    02 • GOVERNANCE & ARCHITECTURAL MOAT
                  </span>
                </div>

                {/* 2. Main Headline */}
                <h1 
                  className="animate-hero-stagger text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 tracking-[-0.03em] leading-[1.12]"
                  style={{ animationDelay: '260ms' }}
                >
                  Govern and audit of agents, workflows & connected applications.
                </h1>

                {/* 3. Subtitle / Architectural Lead */}
                <p 
                  className="animate-hero-stagger text-base sm:text-lg text-slate-600 font-normal leading-relaxed"
                  style={{ animationDelay: '420ms' }}
                >
                  Why these six cross-cutting properties resist replication. Each property below shares one substrate with the others: one decision point, reconstructable runs, human oversight, evaluation gates, database isolation, and a chained audit.
                </p>

              </div>

              {/* Right Column: Status & Control Tiles Mosaic */}
              <div className="lg:col-span-5 w-full">
                <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                  
                  {/* Primary Hero Tile: 6 Moat Properties */}
                  <div 
                    className="animate-hero-stagger col-span-2 p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-xs flex items-center justify-between"
                    style={{ animationDelay: '580ms' }}
                  >
                    <div>
                      <span className="block text-3xl sm:text-4xl lg:text-5xl font-mono font-black text-slate-900">6</span>
                      <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                        Cross-Cutting Moat Properties
                      </span>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs font-mono font-bold text-slate-700 uppercase tracking-wide">
                      Shared Substrate
                    </span>
                  </div>

                  {/* Tile 2: 562 Routes */}
                  <div 
                    className="animate-hero-stagger p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs"
                    style={{ animationDelay: '700ms' }}
                  >
                    <span className="block text-2xl sm:text-3xl font-mono font-black text-slate-900">562</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-0.5 block">
                      Routes Gated (0 Inline)
                    </span>
                  </div>

                  {/* Tile 3: 1 Queue */}
                  <div 
                    className="animate-hero-stagger p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs"
                    style={{ animationDelay: '820ms' }}
                  >
                    <span className="block text-2xl sm:text-3xl font-mono font-black text-slate-700">1</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-0.5 block">
                      Decision Queue (#HITL)
                    </span>
                  </div>

                  {/* Tile 4: 46 RLS Tables */}
                  <div 
                    className="animate-hero-stagger p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs"
                    style={{ animationDelay: '940ms' }}
                  >
                    <span className="block text-2xl sm:text-3xl font-mono font-black text-slate-500">46</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-0.5 block">
                      Forced RLS Tables
                    </span>
                  </div>

                  {/* Tile 5: 1.4:1 Test Ratio */}
                  <div 
                    className="animate-hero-stagger p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs"
                    style={{ animationDelay: '1060ms' }}
                  >
                    <span className="block text-2xl sm:text-3xl font-mono font-black text-slate-400">1.4 : 1</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-0.5 block">
                      Test-to-Code Ratio
                    </span>
                  </div>

                </div>
              </div>

            </div>
          </section>

          {/* Body Content */}
          <main className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 py-14 sm:py-20">
            <div className="w-full space-y-20">

              {/* 1. HUMAN OVERSIGHT AND SEPARATION OF DUTIES (#HITL) */}
              <section id="hitl" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Human Oversight & Separation of Duties • #HITL
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    A named approver who cannot be the requester, in one queue.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Approval is a primitive, not a feature. Tool calls, workflow steps, publishing and knowledge review all park in one queue with edit-before-approve, reassignment, SLA ladders and a recorded decision channel.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                  <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-4 shadow-xs">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">One decision queue</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Tool approvals, workflow approvals, agent publish requests and knowledge reviews land in one queue with one receipt format.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-4 shadow-xs">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Separation of duties</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Enforced</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Self-approval of a routed task is refused and the refusal is recorded.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-100 pt-3">
                      Limit: Applies to routed approvals; organisation-wide separation of duties on every grant path is a setting that must be switched on.
                    </p>
                  </div>

                  <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-4 shadow-xs">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Edit, reassign, nudge</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Approvers can amend a tool call before approving it, send it back, hand it on or chase it with SLA ladders.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 flex flex-col justify-between space-y-4 shadow-xs">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Cryptographic receipts</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Available</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Every human approval, amendment or refusal is cryptographically linked to the run checkpoint and anchored into the HMAC audit chain.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 2. CENTRALISED POLICY ENFORCEMENT (AUTHORISATION) */}
              <section id="sec-authorisation" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Authorisation
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    One decision point for routes, screens, tools, jobs, MCP and A2A.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Retrofitting a policy decision point onto hundreds of hand-written checks is a multi-quarter migration. The result is a claim a CISO can verify in a technical evaluation: zero inline permission checks across 562 routes.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Single policy decision point</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">562 Routes</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        All 562 API routes pass through the same policy decision point; no route is exempt.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Zero handler checks</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">0 Inline</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Down from 108 at the October 2026 baseline; an architecture rule, enforced automatically, prevents permission checks from reappearing inside handlers.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Narrowing-only policies</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Monotonic</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Policies can only remove what roles grant, never add. Auditors can read a policy without a truth table.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-100 pt-3">
                      Limit: Platform super-administrators are not bound by organisation policies.
                    </p>
                  </div>
                </div>
              </section>

              {/* 3. RUNS AS RECONSTRUCTABLE UNITS OF RECORD (AGENT RUNTIME) */}
              <section id="sec-runtime" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Agent Runtime
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    Checkpoint, park, resume under one id, replay recorded or live.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Chat turns, workflows, schedules, inbound A2A tasks and coding-tool calls share one run substrate. The run, with its human decisions attached, is the audit object.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Chat turns are runs</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Unified</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        A chat turn is the same kind of record as an automated run, so it gets the same budgets, approvals and audit.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Checkpoint, resume, replay</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Deterministic</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Every step is checkpointed. Runs resume under the same id and replay either from the recording or live against current tools.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Tool approvals park the run</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Non-Blocking</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        A risky tool call parks the run until a named human decides; the decision is permanently attached to the run record.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 4. EVALUATION-DRIVEN RELEASE GOVERNANCE (EVALUATIONS) */}
              <section id="sec-evaluations" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Evaluations
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    No version reaches other people until its suite passes.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Evaluations, versions, publish gates and model policy are one system. Publishing, marketplace submission, team deployment and model changes are gated; production is sampled for drift.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Publish & release gates</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Blocked</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Agents, skills and workflows cannot be published, promoted or deployed to a team until their suite passes.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Online sampling & drift alerts</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Continuous</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Production runs are sampled and graded automatically; drift raises an alert before users report regressions.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Seven graders</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">7 Engines</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Exact, schema, tool-call, rubric and semantic graders, plus static and live skill graders.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 5. DATABASE-ENFORCED ISOLATION (TENANT ISOLATION) */}
              <section id="sec-isolation" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Tenant Isolation
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    Forced row-level security with a privileged allow-list that can only shrink.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Tenant frames are set per transaction, policies are forced on tenant tables, and every path that may bypass them is listed, justified and tested.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Forced RLS on 46 tables</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">PostgreSQL RLS</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Transaction-local tenant settings with row-level security forced on 46 tenant tables; automated tests verify that cross-tenant reads and writes are refused.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-100 pt-3">
                      Limit: Some older tables are enabled by an operator runbook step rather than automatically; the list is tracked and can only shrink.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Privileged pool allow-list</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Shrink-Only</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Every path that may read across tenants is listed with a reason, verified by automated tests and allowed only to shrink.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* 6. TAMPER-EVIDENT AUDIT EVIDENCE (AUDIT) */}
              <section id="sec-audit-evidence" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Audit
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    HMAC chain, transactional outbox, nightly verification.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    A record is written in the same transaction as the business change, is chained to its predecessor, cannot be edited or deleted by the application and is verified every night. A log records events; a chain proves none was dropped or inserted.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">HMAC-SHA256 hash chain</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Immutable</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Per-organisation and platform chains; a verification command and a nightly job detect any break and raise a security event.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-200 pt-3">
                      Limit: Symmetric key held by the operator; detects tampering by anyone without the key.
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Transactional outbox</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">At-Least-Once</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        Events are queued in the business transaction and delivered at least once to SIEMs (Splunk, Sentinel, Datadog).
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-lg sm:text-xl text-slate-900">Database append-only</h3>
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-slate-900 text-white">Trigger Blocked</span>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                        A database trigger refuses updates and deletions of audit records and refuses unsigned or mis-chained inserts.
                      </p>
                    </div>
                    <p className="text-xs sm:text-sm font-mono text-slate-500 border-t border-slate-200 pt-3">
                      Limit: Database-level, not write-once (WORM) storage.
                    </p>
                  </div>
                </div>
              </section>

              {/* 7. WHY THIS RESISTS REPLICATION */}
              <section id="sec-replication" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Why This Resists Replication
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    The test is two quarters.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Could a well-funded competitor ship an equivalent in two quarters without re-architecting? Only properties that fail that test count as moat. These six fail it for the same reason.
                  </p>
                </div>

                <div className="p-6 sm:p-10 rounded-2xl bg-slate-100 border-2 border-slate-300 space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                      They are cross-cutting, and they share one substrate.
                    </h3>
                    <p className="text-base sm:text-[1.05rem] text-slate-800 leading-relaxed font-normal">
                      Runs, approvals, audit and evaluations are not six features beside each other. A chat turn, a workflow step, a schedule, an inbound agent task and a coding-tool call become the same kind of run. That run parks in the same decision queue. Its decision lands in the same chained audit. The version that produced it passed the same evaluation gate.
                    </p>
                    <p className="text-base sm:text-[1.05rem] text-slate-800 leading-relaxed font-normal">
                      A platform that bolts replay onto one engine, or approvals onto one surface, cannot make that claim across every surface without rebuilding the engine.
                    </p>
                  </div>

                  <div className="space-y-3 border-t border-slate-300/80 pt-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                      Retrofitting is a migration, not a sprint.
                    </h3>
                    <p className="text-base sm:text-[1.05rem] text-slate-800 leading-relaxed font-normal">
                      Moving hundreds of hand-written permission checks behind one decision point took NXπ ten months and an automated rewrite across the product. A database that refuses cross-tenant reads is cheap to claim and expensive to demonstrate; automated architecture checks that only tighten over time are the proof.
                    </p>
                  </div>
                </div>
              </section>

              {/* 8. ENGINEERING OPERATING SYSTEM */}
              <section id="sec-engineering-os" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    Engineering Operating System
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    The engineering operating system keeps it true.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    None of this is sellable on its own, and all of it is why the six properties stay true as the product grows.
                  </p>
                </div>

                {/* 4 Metrics Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <span className="block text-3xl sm:text-4xl font-mono font-black text-slate-900">164</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                      Documented Architecture Decisions
                    </span>
                  </div>
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <span className="block text-3xl sm:text-4xl font-mono font-black text-slate-900">90</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                      Specifications
                    </span>
                  </div>
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <span className="block text-3xl sm:text-4xl font-mono font-black text-slate-900">42</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                      Boundary Rules Enforced Automatically
                    </span>
                  </div>
                  <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                    <span className="block text-3xl sm:text-4xl font-mono font-black text-slate-900">1.4 : 1</span>
                    <span className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider mt-1 block">
                      Test-to-Code Ratio
                    </span>
                  </div>
                </div>

                {/* 3 Discipline Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                  <div className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <h3 className="font-bold text-lg sm:text-xl text-slate-900">Architecture boundary checks</h3>
                    <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                      Modules may only depend on what the architecture allows. The list of known exceptions is checked automatically and can shrink but never grow.
                    </p>
                  </div>
                  <div className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <h3 className="font-bold text-lg sm:text-xl text-slate-900">File-length budgets</h3>
                    <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                      Files that outgrow their size budget are listed and the list only shrinks, which keeps the platform readable enough to audit.
                    </p>
                  </div>
                  <div className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <h3 className="font-bold text-lg sm:text-xl text-slate-900">Guard tests</h3>
                    <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                      Automated tests that assert the properties themselves: all 562 routes behind one authorisation call, no route exempt, and a ceiling on privileged cross-tenant access.
                    </p>
                  </div>
                </div>
              </section>

              {/* 9. WHAT IS COMMODITISED (TABLE STAKES) */}
              <section id="sec-commoditised" className="space-y-6 scroll-mt-28">
                <div className="space-y-2">
                  <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                    What is Commoditised
                  </div>
                  <h2 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    Table stakes we provide and do not lead with.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                    Every item below is expected in 2026 and several competitors do it better. NXπ has each of them so that procurement can proceed, not so that anyone buys because of them.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-base text-slate-900">Chat UI</h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      Threads, branching, edit, regenerate, export and share. Expected set without gimmicks.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-base text-slate-900">Visual workflow builder</h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      52 node kinds exist so approvals, memory, and protocols are governed, not for feature counts.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-base text-slate-900">RAG upload & hybrid search</h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      Hybrid search is table stakes; access control is enforced inside the single retrieval function.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-base text-slate-900">Connector count</h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      14 available connectors; depth, audit and governance of each connector is where NXπ competes.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-base text-slate-900">Prompt & skill catalogues</h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      Importing open vendor formats under governance, not competing on raw catalogue size.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-base text-slate-900">Image & doc generation</h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      Expected in any enterprise platform; standard table stakes.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-base text-slate-900">SSO, SCIM and MFA</h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      Required for procurement; nobody buys because of it. Labelled and kept in every edition.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <h4 className="font-bold text-base text-slate-900">Multi-model support</h4>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      Every model is gated by policy, priced, traced and run under customer-held keys.
                    </p>
                  </div>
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
                  <div className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                    Next Platform Solution
                  </div>
                  <div className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2 group-hover:text-black">
                    <span>{nextSolution.title}</span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => onExploreArchitecture('detail-control-plane')}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 transition cursor-pointer text-center"
                  >
                    Inspect 6 Architectural Moats
                  </button>
                  
                  <button
                    onClick={onBriefingClick}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-slate-900 hover:bg-black transition cursor-pointer text-center flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Schedule CXO Briefing</span>
                  </button>
                </div>
              </div>

            </div>
          </main>

        </div>
      ) : (
        /* ═══════════════════════════════════════════════════════════
            CONDITION 3: GOVERNED CODING GATEWAY (CLAUDE CODE & CURSOR)
            ═══════════════════════════════════════════════════════════ */
        <div>
          {/* Main Hero Block */}
          <section className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-14 pt-16 sm:pt-24 pb-16 sm:pb-20 border-b border-slate-200 bg-slate-50/50">
            <div className="w-full space-y-6">
              
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded bg-slate-900 text-white font-mono text-xs sm:text-[13px] font-bold uppercase tracking-wider">
                  {activeSolution.index}
                </span>
                <span className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  {activeSolution.badge} • Deep Architectural Explainability
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-slate-900 tracking-[-0.03em] leading-[1.12]">
                {activeSolution.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
                {activeSolution.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <div className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-mono font-bold text-slate-900 flex items-center gap-2 shadow-2xs">
                  <span className="text-slate-400 font-normal">Standard:</span>
                  <span>{activeSolution.stat}</span>
                </div>
                <div className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-mono font-bold text-slate-900 flex items-center gap-2 shadow-2xs">
                  <span className="text-slate-400 font-normal">Focus:</span>
                  <span>{activeSolution.statLabel}</span>
                </div>
                <div className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm font-mono font-bold text-slate-900 flex items-center gap-2 shadow-2xs">
                  <span className="text-slate-400 font-normal">Deployment:</span>
                  <span>Self-Hosted Sovereign Enclave</span>
                </div>
              </div>

            </div>
          </section>

          {/* Explainability Content */}
          <main className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 py-14 sm:py-20">
            <div className="w-full space-y-16">
              
              {/* 1. THE PROBLEM */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-900">
                  <AlertTriangle className="w-4 h-4 text-slate-900" />
                  <span>1. The Problem: Enterprise Risk & Exposure</span>
                </div>
                
                <div className="p-6 sm:p-8 rounded-2xl bg-slate-100 border-2 border-slate-300 space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    Uncontrolled Seats & Model Vendor Billing Sprawl
                  </h3>
                  <p className="text-base sm:text-[1.05rem] text-slate-800 leading-relaxed font-normal">
                    {activeSolution.problem}
                  </p>
                </div>
              </section>

              {/* 2. THE PLATFORM SOLUTION */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-900">
                  <Layers className="w-4 h-4 text-slate-900" />
                  <span>2. The Platform Solution: How NXπ Enforces Order</span>
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
                  <h3 className="text-2xl sm:text-[1.75rem] lg:text-[1.85rem] font-black text-slate-900 leading-snug tracking-tight">
                    An Independent Control Plane Between Tools & Providers
                  </h3>
                  <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal">
                    {activeSolution.solution}
                  </p>
                </div>
              </section>

              {/* 3. GOVERNANCE THAT MAKES IT SAFE */}
              <section className="space-y-5">
                <div className="flex items-center gap-2 text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-900">
                  <ShieldCheck className="w-4 h-4 text-slate-900" />
                  <span>3. Governance That Makes It Safe</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeSolution.governance.map((item, idx) => (
                    <div 
                      key={idx}
                      className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-400 transition-all space-y-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
                        <h4 className="text-lg sm:text-xl font-bold text-slate-900">
                          {item.title}
                        </h4>
                      </div>
                      <p className="text-base sm:text-[1.05rem] text-slate-700 leading-relaxed font-normal pl-6.5">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. SYSTEMS IT REACHES */}
              <section className="space-y-4">
                <div className="text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-500">
                  4. Systems & Protocols It Reaches
                </div>

                <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex flex-wrap gap-3">
                    {activeSolution.systems.map((sys, idx) => (
                      <span 
                        key={idx}
                        className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 font-mono text-sm sm:text-base font-bold shadow-2xs"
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
                  <div className="flex items-center gap-2 text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-900">
                    <Terminal className="w-4 h-4 text-slate-900" />
                    <span>5. Configuration & Terminal Endpoint Setup</span>
                  </div>
                  <button
                    onClick={() => handleCopy(activeSolution.terminalSnippet)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs sm:text-sm font-mono font-semibold text-slate-700 transition cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-slate-900" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Blueprint'}</span>
                  </button>
                </div>

                <div className="rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden shadow-xl">
                  <div className="px-5 py-3.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs sm:text-sm font-mono text-slate-400">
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
                <div className="flex items-center gap-2 text-xs sm:text-[13px] font-mono font-bold uppercase tracking-wider text-slate-900">
                  <FileCheck className="w-4 h-4 text-slate-900" />
                  <span>6. Regulatory Compliance & CISO Mapping</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeSolution.complianceFrameworks.map((framework, idx) => (
                    <div 
                      key={idx}
                      className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 flex items-center gap-3 text-sm sm:text-base font-mono text-slate-800"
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
                  <div className="text-xs sm:text-[13px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                    Next Solution
                  </div>
                  <div className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2 group-hover:text-black">
                    <span>{nextSolution.title}</span>
                    <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>

                <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => onExploreArchitecture(activeSolution.targetSection)}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 border border-slate-300 transition cursor-pointer text-center"
                  >
                    Inspect 6 Architectural Moats
                  </button>
                  
                  <button
                    onClick={onBriefingClick}
                    className="w-full sm:w-auto px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-slate-900 hover:bg-black transition cursor-pointer text-center flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Lock className="w-4 h-4" />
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
