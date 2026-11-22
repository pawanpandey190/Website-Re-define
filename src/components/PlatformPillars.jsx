import React, { useState } from 'react';
import { 
  Globe2, Shield, Radio, ShieldCheck, FileCheck2, 
  ArrowRight, Lock, CheckCircle2, Server, Cpu, Database, 
  Scale, AlertTriangle, Eye, Zap, Layers, RefreshCw
} from 'lucide-react';

export default function PlatformPillars({ onBriefingClick }) {
  // Active hover states for each pillar
  const [hoveredPillar, setHoveredPillar] = useState(null);
  const [activeRegion, setActiveRegion] = useState('frankfurt');
  const [activeModel, setActiveModel] = useState('deepseek');
  const [activeShieldFilter, setActiveShieldFilter] = useState('pii');

  return (
    <div className="w-full bg-[#f8fafc]">

      {/* =====================================================================
          PILLAR 01: DATA RESIDENCY
          ===================================================================== */}
      <section 
        id="data-residency" 
        className="py-24 border-t border-slate-200 bg-white relative overflow-hidden transition-all duration-300"
        onMouseEnter={() => setHoveredPillar('residency')}
        onMouseLeave={() => setHoveredPillar(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono mb-3 font-semibold">
                <Globe2 className="w-3.5 h-3.5 text-emerald-700" />
                <span>PILLAR 01 / FIVE PLATFORM PILLARS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                Data Residency
              </h2>
              <p className="text-slate-600 text-base sm:text-lg mt-2 max-w-2xl">
                Hardware-enforced continental geofencing. Guarantee that enterprise data and model weights never cross designated national borders.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 self-start md:self-auto">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span className="font-bold">0.00 Bytes Cross-Border Leakage</span>
            </div>
          </div>

          {/* Main Visual Arena: Interactive Geofence Blueprint Card */}
          <div className="relative rounded-3xl bg-slate-900 text-white p-6 sm:p-10 shadow-xl overflow-hidden border border-slate-800 group">
            
            {/* Background Decorative Blueprint Grid */}
            <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 blur-[100px] pointer-events-none rounded-full" />

            {/* Visual Geofence Map / Regions Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              {/* Left Visual Diagram: Enclave Radar Display */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>SOVEREIGN GEOFENCE CONTROLLER v4.8</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">HOVER TO INSPECT CITADEL</span>
                </div>

                {/* 4 Regional Enclave Interactive Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Region 1: Frankfurt Vault */}
                  <div 
                    onMouseEnter={() => setActiveRegion('frankfurt')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      activeRegion === 'frankfurt' 
                        ? 'bg-slate-800/90 border-emerald-500 shadow-lg shadow-emerald-950/40 ring-1 ring-emerald-500/40' 
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-white">Frankfurt Sovereign Enclave</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        EU AI ACT
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">Jurisdiction: Germany (EU-West)</div>
                    <div className="mt-2 text-xs text-slate-300">
                      Guaranteed zero routing across non-EU internet transit hops. Pinned to local bare-metal.
                    </div>
                  </div>

                  {/* Region 2: Zurich Private Vault */}
                  <div 
                    onMouseEnter={() => setActiveRegion('zurich')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      activeRegion === 'zurich' 
                        ? 'bg-slate-800/90 border-emerald-500 shadow-lg shadow-emerald-950/40 ring-1 ring-emerald-500/40' 
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-white">Zurich Private Citadel</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        SWISS BANKING
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">Jurisdiction: Switzerland (FINMA)</div>
                    <div className="mt-2 text-xs text-slate-300">
                      Private wealth & banking LLM execution isolated inside Alpine bunker data centers.
                    </div>
                  </div>

                  {/* Region 3: US FedRAMP Core */}
                  <div 
                    onMouseEnter={() => setActiveRegion('us-east')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      activeRegion === 'us-east' 
                        ? 'bg-slate-800/90 border-emerald-500 shadow-lg shadow-emerald-950/40 ring-1 ring-emerald-500/40' 
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-white">US FedRAMP GovCore</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                        FEDRAMP HIGH
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">Jurisdiction: United States (CONUS)</div>
                    <div className="mt-2 text-xs text-slate-300">
                      ITAR & DoD compliant enclave. Restricts data access strictly to US-person personnel.
                    </div>
                  </div>

                  {/* Region 4: Singapore APAC Hub */}
                  <div 
                    onMouseEnter={() => setActiveRegion('singapore')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                      activeRegion === 'singapore' 
                        ? 'bg-slate-800/90 border-emerald-500 shadow-lg shadow-emerald-950/40 ring-1 ring-emerald-500/40' 
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-white">Singapore Sovereign Node</span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        ASEAN FINTECH
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">Jurisdiction: Singapore (MAS Compliant)</div>
                    <div className="mt-2 text-xs text-slate-300">
                      Cross-border ASEAN financial data protected under strict local sovereignty mandates.
                    </div>
                  </div>

                </div>
              </div>

              {/* Right Side: Hover-Revealed Deep Architecture Dossier */}
              <div className="lg:col-span-5 bg-slate-950/80 rounded-2xl p-6 border border-slate-800 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="text-xs font-mono text-emerald-400 uppercase font-bold flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Statutory Compliance Telemetry</span>
                  </div>

                  <h4 className="text-lg font-bold text-white">
                    {activeRegion === 'frankfurt' && 'Frankfurt EU AI Act Geofencing'}
                    {activeRegion === 'zurich' && 'Swiss FINMA Banking Enclave'}
                    {activeRegion === 'us-east' && 'US FedRAMP High Isolation'}
                    {activeRegion === 'singapore' && 'MAS Singapore Sovereign Standard'}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeRegion === 'frankfurt' && 'Guarantees compliance with GDPR Chapter V and EU AI Act Article 14. Eliminates the risk of €35M statutory fines for cross-border model weight routing.'}
                    {activeRegion === 'zurich' && 'Hardware-attested enclave ensuring zero Swiss client financial information or credit scoring algorithms touch foreign cloud infrastructure.'}
                    {activeRegion === 'us-east' && 'Dedicated cryptographic hardware perimeters preventing unmonitored model exfiltration for defense contractors and tier-1 US enterprises.'}
                    {activeRegion === 'singapore' && 'Compliant with MAS Technology Risk Management guidelines. Enforces local inference locks on financial transaction datasets.'}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-800 font-mono text-xs">
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Cross-Border Transit:</span>
                      <span className="text-emerald-400 font-bold">0.00 Bytes [BLOCKED]</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Hardware Attestation:</span>
                      <span className="text-slate-200">Intel SGX / AMD SEV</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Egress Kill Switch:</span>
                      <span className="text-emerald-400 font-bold">AUTOMATED INLINE</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={onBriefingClick}
                  className="mt-6 w-full py-2.5 rounded-xl text-xs font-mono font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>Request Full Data Residency Dossier</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================================
          PILLAR 02: SOVEREIGNTY
          ===================================================================== */}
      <section 
        id="sovereignty" 
        className="py-24 border-t border-slate-200 bg-[#f8fafc] relative overflow-hidden transition-all duration-300"
        onMouseEnter={() => setHoveredPillar('sovereignty')}
        onMouseLeave={() => setHoveredPillar(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-200/80 border border-slate-300 text-slate-800 text-xs font-mono mb-3 font-semibold">
                <Shield className="w-3.5 h-3.5 text-blue-700" />
                <span>PILLAR 02 / FIVE PLATFORM PILLARS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                AI Sovereignty
              </h2>
              <p className="text-slate-600 text-base sm:text-lg mt-2 max-w-2xl">
                Complete model autonomy. Total ownership of foundation weights, private fine-tunes, and compute infrastructure without proprietary vendor lock-in.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-blue-800 bg-blue-50 px-3.5 py-2 rounded-xl border border-blue-200 self-start md:self-auto">
              <CheckCircle2 className="w-4 h-4 text-blue-700" />
              <span className="font-bold">100% Model & Weight Independence</span>
            </div>
          </div>

          {/* Visual Model Independence Matrix */}
          <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left: Foundation Model Independence Selector */}
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider mb-2">
                  Foundation Model Agnostic Layer (Zero Commercial API Lock-In)
                </div>

                <div className="space-y-3">
                  {/* Model 1: DeepSeek R1 */}
                  <div 
                    onMouseEnter={() => setActiveModel('deepseek')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      activeModel === 'deepseek'
                        ? 'bg-blue-50/70 border-blue-600 shadow-sm ring-1 ring-blue-600/30'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                        R1
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">DeepSeek-R1 Enterprise Enclave</div>
                        <div className="text-xs text-slate-500">Full 671B reasoning weights running on private bare-metal.</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-700">SOVEREIGN WEIGHTS</span>
                  </div>

                  {/* Model 2: Llama 3 Enterprise */}
                  <div 
                    onMouseEnter={() => setActiveModel('llama')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      activeModel === 'llama'
                        ? 'bg-blue-50/70 border-blue-600 shadow-sm ring-1 ring-blue-600/30'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                        L3
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">Llama 3.3 70B Sovereign Instance</div>
                        <div className="text-xs text-slate-500">Fine-tuned strictly on internal enterprise corpus.</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-blue-700">PRIVATE CORPUS</span>
                  </div>

                  {/* Model 3: Proprietary Fine-Tuned Models */}
                  <div 
                    onMouseEnter={() => setActiveModel('custom')}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      activeModel === 'custom'
                        ? 'bg-blue-50/70 border-blue-600 shadow-sm ring-1 ring-blue-600/30'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center font-bold text-xs">
                        IP
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">Custom Proprietary Fine-Tunes</div>
                        <div className="text-xs text-slate-500">Cryptographically watermarked; zero external retention.</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-800">100% OWNED</span>
                  </div>
                </div>
              </div>

              {/* Right: Sovereignty Technical Proof on Hover */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900 text-white flex flex-col justify-between space-y-4 shadow-lg">
                <div>
                  <div className="text-xs font-mono text-blue-400 uppercase font-bold flex items-center gap-2 mb-2">
                    <Cpu className="w-4 h-4 text-blue-400" />
                    <span>Sovereignty Assurance Protocol</span>
                  </div>

                  <h4 className="text-lg font-bold text-white">
                    {activeModel === 'deepseek' && 'DeepSeek-R1 Sovereign Deployment'}
                    {activeModel === 'llama' && 'Llama 3.3 Fine-Tune Sovereignty'}
                    {activeModel === 'custom' && 'Proprietary IP Weight Watermarking'}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeModel === 'deepseek' && 'Execute cutting-edge frontier reasoning models without any dependency on external foreign API endpoints. Models run purely inside your isolated VPC or on-prem clusters.'}
                    {activeModel === 'llama' && 'Your fine-tuning datasets and domain adaptations remain 100% protected. Competitor LLM vendors can never absorb your domain insights into their public training baseline.'}
                    {activeModel === 'custom' && 'Tamper-proof cryptographic hashes are attached to your custom model weights. If an unauthorized node attempts to spin up an unvetted clone, it is immediately blocked.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span>Vendor API Dependency:</span>
                    <span className="text-emerald-400 font-bold">0.00% [COMPLETELY DECOUPLED]</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Silicon Parity:</span>
                    <span>NVIDIA H100, B200, AMD MI300</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* =====================================================================
          PILLAR 03: AIR GAP SOLUTION
          ===================================================================== */}
      <section 
        id="air-gap" 
        className="py-24 border-t border-slate-200 bg-white relative overflow-hidden transition-all duration-300"
        onMouseEnter={() => setHoveredPillar('airgap')}
        onMouseLeave={() => setHoveredPillar(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono mb-3 font-semibold">
                <Radio className="w-3.5 h-3.5 text-orange-700" />
                <span>PILLAR 03 / FIVE PLATFORM PILLARS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                Air Gap Solution
              </h2>
              <p className="text-slate-600 text-base sm:text-lg mt-2 max-w-2xl">
                Physical and network disconnection. Run generative intelligence inside isolated on-premise clusters with zero outbound telemetry or diagnostic phone-home.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-orange-800 bg-orange-50 px-3.5 py-2 rounded-xl border border-orange-200 self-start md:self-auto">
              <Lock className="w-4 h-4 text-orange-700" />
              <span className="font-bold">Zero Inbound / Outbound Internet Ports</span>
            </div>
          </div>

          {/* Visual Air Gap Citadel Blueprint */}
          <div className="p-6 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Visual Diagram: Disconnected Citadel Flow */}
              <div className="lg:col-span-7 space-y-6">
                <div className="text-xs font-mono text-orange-400 font-bold uppercase tracking-wider">
                  PHYSICAL & NETWORK ISOLATION PERIMETER
                </div>

                <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-4">
                  
                  {/* Step 1: Enterprise Internal Network */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="flex items-center gap-2 text-xs">
                      <Server className="w-4 h-4 text-emerald-400" />
                      <span className="font-bold text-white">Private Enterprise Intranet</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                      LOCAL ONLY
                    </span>
                  </div>

                  {/* Physical Air-Gap Barrier (Glowing Orange Wall) */}
                  <div className="py-2 px-4 rounded-xl bg-orange-950/50 border border-orange-500/40 text-center font-mono text-xs text-orange-300 font-bold flex items-center justify-center gap-2">
                    <Lock className="w-4 h-4 text-orange-400" />
                    <span>PHYSICAL AIR-GAP BARRIER — NO PUBLIC INTERNET ROUTING</span>
                  </div>

                  {/* Step 2: Isolated Air-Gapped GPU Citadel */}
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <div className="flex items-center gap-2 text-xs">
                      <Cpu className="w-4 h-4 text-orange-400" />
                      <span className="font-bold text-white">Air-Gapped Private GPU Enclave</span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-500/20 text-orange-300">
                      ZERO EGRESS
                    </span>
                  </div>

                </div>
              </div>

              {/* Right Side: Hover-Revealed Air-Gap Specifications */}
              <div className="lg:col-span-5 space-y-4 bg-slate-950/90 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-mono text-orange-400 uppercase font-bold flex items-center gap-1.5 mb-2">
                    <Shield className="w-4 h-4" />
                    <span>Air-Gap Security Guarantees</span>
                  </div>

                  <h4 className="text-lg font-bold text-white">Defense & Banking Grade Isolation</h4>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    Specifically designed for defense departments, intelligence agencies, tier-1 financial institutions, and critical healthcare infrastructures where cloud connectivity is legally prohibited.
                  </p>

                  <div className="space-y-2 font-mono text-xs text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Zero Outbound Diagnostic Telemetry</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Cryptographic USB / Media Update Protocol</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Hardware Enclave Attestation (Intel SGX)</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={onBriefingClick}
                  className="w-full py-2.5 rounded-xl text-xs font-mono font-bold text-slate-950 bg-orange-400 hover:bg-orange-300 transition flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>Request Air-Gap Hardware Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* =====================================================================
          PILLAR 04: GOVERNANCE
          ===================================================================== */}
      <section 
        id="governance" 
        className="py-24 border-t border-slate-200 bg-[#f8fafc] relative overflow-hidden transition-all duration-300"
        onMouseEnter={() => setHoveredPillar('governance')}
        onMouseLeave={() => setHoveredPillar(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-200/80 border border-slate-300 text-slate-800 text-xs font-mono mb-3 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>PILLAR 04 / FIVE PLATFORM PILLARS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                Governance & Policy Firewall
              </h2>
              <p className="text-slate-600 text-base sm:text-lg mt-2 max-w-2xl">
                Sub-millisecond mathematical guardrails. Intercept every prompt and token before execution to strip PII, prevent prompt injections, and enforce corporate policy.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-emerald-800 bg-emerald-50 px-3.5 py-2 rounded-xl border border-emerald-200 self-start md:self-auto">
              <Zap className="w-4 h-4 text-emerald-700" />
              <span className="font-bold">&lt; 0.5ms Inline Evaluation Latency</span>
            </div>
          </div>

          {/* Visual Policy Interceptor Pipeline */}
          <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left: Interactive Policy Filter Layers */}
              <div className="lg:col-span-7 space-y-3">
                <div className="text-xs font-mono text-slate-500 font-bold uppercase tracking-wider mb-2">
                  INLINE CRYPTOGRAPHIC POLICY ENFORCEMENT LAYERS
                </div>

                <div 
                  onMouseEnter={() => setActiveShieldFilter('pii')}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    activeShieldFilter === 'pii'
                      ? 'bg-emerald-50/70 border-emerald-600 shadow-sm ring-1 ring-emerald-600/30'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center font-bold text-xs">
                      01
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">Synthetic Entity & PII Redaction</div>
                      <div className="text-xs text-slate-500">Credit cards, names, and health IDs replaced with ephemeral tokens.</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-800">AUTOMATED</span>
                </div>

                <div 
                  onMouseEnter={() => setActiveShieldFilter('injection')}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    activeShieldFilter === 'injection'
                      ? 'bg-emerald-50/70 border-emerald-600 shadow-sm ring-1 ring-emerald-600/30'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center font-bold text-xs">
                      02
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">Prompt Injection & Jailbreak Immunity</div>
                      <div className="text-xs text-slate-500">Mathematical classifier neutralizes adversarial jailbreak vectors.</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-800">ZERO TRUST</span>
                </div>

                <div 
                  onMouseEnter={() => setActiveShieldFilter('rbac')}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                    activeShieldFilter === 'rbac'
                      ? 'bg-emerald-50/70 border-emerald-600 shadow-sm ring-1 ring-emerald-600/30'
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center font-bold text-xs">
                      03
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">Role-Based AI Access Control (RBAC)</div>
                      <div className="text-xs text-slate-500">Integrates with Okta, Azure AD, and CyberArk for departmental quotas.</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold text-emerald-800">ENFORCED</span>
                </div>
              </div>

              {/* Right: Policy Performance Telemetry */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900 text-white flex flex-col justify-between space-y-4 shadow-lg">
                <div>
                  <div className="text-xs font-mono text-emerald-400 uppercase font-bold flex items-center gap-1.5 mb-2">
                    <Zap className="w-4 h-4 text-emerald-400" />
                    <span>Real-Time Policy Verification</span>
                  </div>

                  <h4 className="text-lg font-bold text-white">
                    {activeShieldFilter === 'pii' && 'PII & Confidential Secret Redaction'}
                    {activeShieldFilter === 'injection' && 'Prompt Injection & Exploit Neutralization'}
                    {activeShieldFilter === 'rbac' && 'Enterprise Directory RBAC Integration'}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {activeShieldFilter === 'pii' && 'Sensitive employee records, customer bank credentials, and trade secrets are mathematically scrubbed in sub-millisecond memory enclaves before inference.'}
                    {activeShieldFilter === 'injection' && 'Protects enterprise models from adversarial prompt injection, data poisoning, and unauthorized system prompt extraction.'}
                    {activeShieldFilter === 'rbac' && 'Connects directly with your existing enterprise identity infrastructure to enforce model permissions, spending caps, and audit groups.'}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span>Latency Overhead:</span>
                    <span className="text-emerald-400 font-bold">&lt; 0.48ms [SUB-MILLISECOND]</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Identity Sync:</span>
                    <span>Okta • Azure AD • Ping • CyberArk</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>


      {/* =====================================================================
          PILLAR 05: AUDITABILITY & TRACEABILITY
          ===================================================================== */}
      <section 
        id="auditability" 
        className="py-24 border-t border-slate-200 bg-white relative overflow-hidden transition-all duration-300"
        onMouseEnter={() => setHoveredPillar('audit')}
        onMouseLeave={() => setHoveredPillar(null)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-mono mb-3 font-semibold">
                <FileCheck2 className="w-3.5 h-3.5 text-teal-700" />
                <span>PILLAR 05 / FIVE PLATFORM PILLARS</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                Auditability & Traceability
              </h2>
              <p className="text-slate-600 text-base sm:text-lg mt-2 max-w-2xl">
                Cryptographic Merkle provenance. Every prompt, model weight hash, and generated response is sealed in a tamper-proof write-once ledger for courtroom and regulatory defense.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-teal-800 bg-teal-50 px-3.5 py-2 rounded-xl border border-teal-200 self-start md:self-auto">
              <CheckCircle2 className="w-4 h-4 text-teal-700" />
              <span className="font-bold">100% Non-Repudiable Audit Chain</span>
            </div>
          </div>

          {/* Visual Cryptographic Merkle Ledger */}
          <div className="p-6 sm:p-10 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Visual Diagram: Merkle Tree Hash Ledger */}
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-mono text-teal-400 font-bold uppercase tracking-wider">
                  CRYPTOGRAPHIC SHA-256 AUDIT CHAIN RECEIPT
                </div>

                <div className="space-y-2.5 font-mono text-xs">
                  {/* Block 1: Input Prompt */}
                  <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">01. INGESTION PROVENANCE</div>
                      <div className="text-slate-200 font-bold">SHA-256: 0x9f8c...4821a [SEALED]</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-teal-500/20 text-teal-300">MERKLE LEAF</span>
                  </div>

                  {/* Block 2: Model Weight Verification */}
                  <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">02. MODEL WEIGHT CHECKSUM</div>
                      <div className="text-slate-200 font-bold">WEIGHT-HASH: DeepSeek-R1-671B #4920</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-teal-500/20 text-teal-300">HARDWARE ATTESTED</span>
                  </div>

                  {/* Block 3: Statutory Compliance Seal */}
                  <div className="p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase">03. REGULATORY CONFORMITY RECEIPT</div>
                      <div className="text-emerald-400 font-bold">EU AI ACT ARTICLE 14 DOSSIER READY</div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/20 text-emerald-300">COMPLIANT</span>
                  </div>
                </div>
              </div>

              {/* Right: Hover-Revealed Courtroom Defensibility */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-950/90 border border-slate-800 flex flex-col justify-between space-y-4">
                <div>
                  <div className="text-xs font-mono text-teal-400 uppercase font-bold flex items-center gap-1.5 mb-2">
                    <Scale className="w-4 h-4" />
                    <span>Courtroom & Boardroom Immunity</span>
                  </div>

                  <h4 className="text-lg font-bold text-white">Deterministic Inference Replay</h4>

                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    When federal regulators or statutory auditors investigate an algorithmic decision (e.g. credit approval, medical recommendation, trading order), NXPI mathematically reproduces the exact decision path in seconds.
                  </p>

                  <div className="space-y-1.5 font-mono text-[11px] text-slate-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                      <span>One-Click EU AI Act Conformity Export</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                      <span>SEC Regulation FD & FINRA Audit Trail</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                      <span>Tamper-Proof Write-Once-Read-Many (WORM)</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={onBriefingClick}
                  className="w-full py-2.5 rounded-xl text-xs font-mono font-bold text-slate-950 bg-teal-400 hover:bg-teal-300 transition flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>Request Sample Compliance Dossier</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
