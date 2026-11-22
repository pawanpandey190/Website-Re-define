import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, AlertTriangle, ArrowRight, Zap, Lock, 
  TrendingUp, TrendingDown, CheckCircle2, ShieldAlert, Cpu, 
  Eye, FileCheck2, Scale, Play, Pause, RefreshCw, BarChart3, Layers
} from 'lucide-react';

export default function HeroSystemVisualizer({ onBriefingClick }) {
  const [isOrdered, setIsOrdered] = useState(true);
  const [activeTab, setActiveTab] = useState('velocity'); // 'velocity', 'ip', 'compliance'
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto toggle periodically if playing to create a video-like experience
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setIsOrdered((prev) => !prev);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="w-full bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Top Controller Bar - Video / Simulation Bar */}
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        {/* Left: Simulation Mode Badge */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-xs text-xs font-mono">
            <span className={`w-2.5 h-2.5 rounded-full ${isOrdered ? 'bg-emerald-600 animate-pulse' : 'bg-rose-600 animate-ping'}`} />
            <span className="font-bold text-slate-900">
              {isOrdered ? 'NXPI STATE: GOVERNED VELOCITY' : 'UNMANAGED STATE: ENTERPRISE AI CHAOS'}
            </span>
          </div>

          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 transition"
            title={isPlaying ? "Pause auto-simulation" : "Play auto-simulation"}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 text-slate-700" /> : <Play className="w-3.5 h-3.5 text-emerald-700" />}
            <span className="hidden sm:inline">{isPlaying ? 'Auto-Simulating' : 'Paused'}</span>
          </button>
        </div>

        {/* Right: CXO Interactive Toggle */}
        <div className="flex items-center gap-1.5 bg-slate-200/80 p-1 rounded-xl">
          <button
            onClick={() => {
              setIsOrdered(false);
              setIsPlaying(false);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
              !isOrdered
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>The Cost of Chaos</span>
          </button>

          <button
            onClick={() => {
              setIsOrdered(true);
              setIsPlaying(false);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 ${
              isOrdered
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>The NXPI Advantage</span>
          </button>
        </div>
      </div>

      {/* Main Visual Arena: Interactive Business Flow Diagram */}
      <div className="p-6 sm:p-8 bg-gradient-to-b from-[#fdfdfd] to-slate-50/50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Step 1: Enterprise Crown Jewels (Input) */}
          <div className="lg:col-span-3 flex flex-col justify-between p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                  01. CROWN JEWEL DATA
                </span>
                <span className="w-2 h-2 rounded-full bg-slate-400" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Your Enterprise Assets</h4>
              <p className="text-xs text-slate-500 mb-4">Crucial data needed to win the AI race.</p>

              <div className="space-y-2">
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2.5 text-xs text-slate-800 font-medium">
                  <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                  <span>Financial Data & Wire Clearings</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2.5 text-xs text-slate-800 font-medium">
                  <div className="w-2 h-2 rounded-full bg-purple-500 flex-shrink-0" />
                  <span>Proprietary Code & Algorithms</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2.5 text-xs text-slate-800 font-medium">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                  <span>Genomic & Clinical R&D Patents</span>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 flex items-center gap-2.5 text-xs text-slate-800 font-medium">
                  <div className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0" />
                  <span>M&A Term Sheets & Board Notes</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <span>Enterprise Ingestion</span>
              <span className="font-semibold text-slate-800">100% Protected</span>
            </div>
          </div>

          {/* Step 2: The Core Pipeline (Chaos vs. NXPI Sovereign Core) */}
          <div className="lg:col-span-6 flex flex-col justify-between p-6 rounded-2xl relative transition-all duration-300 border shadow-md">
            {isOrdered ? (
              /* NXPI GOVERNED ORDER VIEW */
              <div className="h-full flex flex-col justify-between bg-emerald-50/50 border border-emerald-300 p-6 rounded-2xl">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-emerald-600 text-white">
                        <ShieldCheck className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-800 uppercase tracking-wide">
                        NXPI Sovereign Control Hub
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                      AIR-GAP ACTIVE
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    Order Restored: Governed Velocity
                  </h3>
                  <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                    Data is instantly sanitized, geofenced, and routed into dedicated private hardware enclaves. Zero data exfiltration to external clouds.
                  </p>

                  {/* Visual Pillar Micro-Cards */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-white border border-emerald-200 shadow-xs">
                      <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold mb-1">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Air-Gapped Isolation</span>
                      </div>
                      <div className="text-[11px] text-slate-600">Zero internet egress. Local hardware inference.</div>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-emerald-200 shadow-xs">
                      <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold mb-1">
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>SHA-256 Audit Trail</span>
                      </div>
                      <div className="text-[11px] text-slate-600">Tamper-proof receipts for regulators.</div>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-emerald-200 shadow-xs">
                      <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold mb-1">
                        <Scale className="w-3.5 h-3.5" />
                        <span>Residency Geofencing</span>
                      </div>
                      <div className="text-[11px] text-slate-600">Data locked to national borders (EU/US/Swiss).</div>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-emerald-200 shadow-xs">
                      <div className="flex items-center gap-1.5 text-emerald-700 text-xs font-bold mb-1">
                        <Zap className="w-3.5 h-3.5" />
                        <span>4x Deployment Speed</span>
                      </div>
                      <div className="text-[11px] text-slate-600">Pre-cleared governance eliminates friction.</div>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-emerald-100/70 border border-emerald-300 flex items-center justify-between text-xs font-mono">
                  <span className="text-emerald-900 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    Boardroom Defensibility Achieved
                  </span>
                  <span className="text-emerald-800 font-bold">0.00 Bytes Egress</span>
                </div>
              </div>
            ) : (
              /* CHAOS VIEW */
              <div className="h-full flex flex-col justify-between bg-rose-50/70 border border-rose-300 p-6 rounded-2xl">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-rose-600 text-white">
                        <ShieldAlert className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-mono font-bold text-rose-800 uppercase tracking-wide">
                        Enterprise AI Chaos & Fragmentation
                      </span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-rose-200 text-rose-800">
                      CRITICAL RISK
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    The Cost of Chaos: Paralysis or Disaster
                  </h3>
                  <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                    Departments silently route sensitive customer data to unvetted public LLMs. Regulators prepare fines, while security teams freeze innovation out of fear.
                  </p>

                  {/* Chaos Risk Micro-Cards */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-3 rounded-xl bg-white border border-rose-200 shadow-xs">
                      <div className="flex items-center gap-1.5 text-rose-700 text-xs font-bold mb-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>IP Exfiltration</span>
                      </div>
                      <div className="text-[11px] text-slate-600">Proprietary secrets train public competitor models.</div>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-rose-200 shadow-xs">
                      <div className="flex items-center gap-1.5 text-rose-700 text-xs font-bold mb-1">
                        <TrendingDown className="w-3.5 h-3.5" />
                        <span>Innovation Paralysis</span>
                      </div>
                      <div className="text-[11px] text-slate-600">CISO blocks AI tools; business falls behind in market.</div>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-rose-200 shadow-xs">
                      <div className="flex items-center gap-1.5 text-rose-700 text-xs font-bold mb-1">
                        <Scale className="w-3.5 h-3.5" />
                        <span>€35M+ Regulatory Fines</span>
                      </div>
                      <div className="text-[11px] text-slate-600">Direct violation of EU AI Act & GDPR Chapter V.</div>
                    </div>

                    <div className="p-3 rounded-xl bg-white border border-rose-200 shadow-xs">
                      <div className="flex items-center gap-1.5 text-rose-700 text-xs font-bold mb-1">
                        <Eye className="w-3.5 h-3.5" />
                        <span>Zero Traceability</span>
                      </div>
                      <div className="text-[11px] text-slate-600">No cryptographic audit trail for court or board.</div>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-rose-100/70 border border-rose-300 flex items-center justify-between text-xs font-mono">
                  <span className="text-rose-900 font-semibold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    Existential Fiduciary Exposure
                  </span>
                  <span className="text-rose-800 font-bold">Uncontrolled Egress</span>
                </div>
              </div>
            )}
          </div>

          {/* Step 3: Business Outcome (The Race) */}
          <div className="lg:col-span-3 flex flex-col justify-between p-5 rounded-2xl bg-white border border-slate-200 shadow-sm relative">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">
                  03. BUSINESS IMPACT
                </span>
                <span className={`w-2 h-2 rounded-full ${isOrdered ? 'bg-emerald-600' : 'bg-rose-500'}`} />
              </div>

              <h4 className="text-sm font-bold text-slate-900 mb-1">Market Position</h4>
              <p className="text-xs text-slate-500 mb-4">Where you stand against the competition.</p>

              {isOrdered ? (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                    <div className="text-xs font-bold text-emerald-900 mb-0.5 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Winning the AI Race</span>
                    </div>
                    <div className="text-[11px] text-emerald-800 leading-snug">
                      Deploying AI across 12 business units with zero risk of IP exfiltration.
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[11px] font-mono font-bold text-slate-500 uppercase">Velocity Multiplier</div>
                    <div className="text-xl font-extrabold text-slate-900 font-mono">4.2x Faster</div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[11px] font-mono font-bold text-slate-500 uppercase">Board Liability</div>
                    <div className="text-xl font-extrabold text-emerald-700 font-mono">0.00% Risk</div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                    <div className="text-xs font-bold text-rose-900 mb-0.5 flex items-center gap-1">
                      <TrendingDown className="w-3.5 h-3.5 text-rose-700" />
                      <span>Falling Behind or Exposed</span>
                    </div>
                    <div className="text-[11px] text-rose-800 leading-snug">
                      Teams blocked by security audits or leaking proprietary trade secrets.
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[11px] font-mono font-bold text-slate-500 uppercase">Time to Deploy</div>
                    <div className="text-xl font-extrabold text-rose-700 font-mono">9-14 Months</div>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="text-[11px] font-mono font-bold text-slate-500 uppercase">Statutory Penalty</div>
                    <div className="text-xl font-extrabold text-rose-700 font-mono">Up to €35M</div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={onBriefingClick}
              className="mt-4 w-full py-2.5 rounded-xl text-xs font-mono font-bold text-white bg-slate-900 hover:bg-slate-800 transition flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>See Live Executive Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>

      {/* Bottom Summary Strip */}
      <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-700 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-700" />
          <span>The Bottom Line: Negentrophi turns AI chaos into sovereign enterprise competitive advantage.</span>
        </div>

        <button
          onClick={onBriefingClick}
          className="text-xs font-bold font-mono text-emerald-800 hover:text-emerald-950 flex items-center gap-1 transition"
        >
          <span>Request CXO Architecture Blueprint</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
