import React, { useState, useRef, useEffect } from 'react';
import { ShieldCheck, AlertOctagon, CheckCircle2, Lock, ArrowRight, ShieldAlert, Cpu, Server, FileText, Activity } from 'lucide-react';

const DEPARTMENTS = [
  {
    id: 'treasury',
    name: 'Treasury & Trading',
    workload: 'Pre-Earnings & Wire Clearings',
    yPos: 0.16,
    chaosRisk: 'Non-public financial data exposed to commercial API retention. SEC Reg FD breach.',
    orderResolution: 'Redacted at hardware boundary; routed to on-premise Air-Gapped Financial LLM. SHA-256 audit sealed.',
    chaosLabel: 'CRITICAL LEAK: Q4 EBITDA',
    orderLabel: 'AIR-GAP PROVENANCE SEALED'
  },
  {
    id: 'rd',
    name: 'Clinical R&D & IP',
    workload: 'Genomic & Patent Blueprints',
    yPos: 0.32,
    chaosRisk: 'Cross-border data transit violates EU GDPR Chapter V and export control regulations.',
    orderResolution: 'Sovereign continental geofence pinned to Frankfurt hardware enclave. Zero data egress.',
    chaosLabel: 'VIOLATION: CROSS-BORDER EGRESS',
    orderLabel: 'FRANKFURT CITADEL LOCKED'
  },
  {
    id: 'legal',
    name: 'Corporate Legal & M&A',
    workload: 'Unannounced M&A Term Sheets',
    yPos: 0.48,
    chaosRisk: 'Shadow AI browser extensions exfiltrating merger valuation figures into public corpus.',
    orderResolution: 'Inline cryptographic policy firewall terminates unvetted egress with sub-0.5ms inspection.',
    chaosLabel: 'SHADOW LLM SPRAWL',
    orderLabel: 'MUTUAL NON-REPUDIATION'
  },
  {
    id: 'infra',
    name: 'Core Engineering',
    workload: 'Proprietary Source & Keys',
    yPos: 0.64,
    chaosRisk: 'Private cryptographic signing keys and internal APIs pasted into third-party code copilots.',
    orderResolution: 'Hardware-isolated local model execution. Zero external diagnostic or telemetry phone-home.',
    chaosLabel: 'EXFILTRATED SIGNING KEY',
    orderLabel: 'ZERO-TELEMETRY ISOLATION'
  },
  {
    id: 'hr',
    name: 'Executive Operations',
    workload: 'Board Memos & C-Suite PII',
    yPos: 0.80,
    chaosRisk: 'Unlogged and untraceable algorithmic compensation decisions. Complete audit black box.',
    orderResolution: 'Deterministic replay engine with non-repudiable audit dossier generated for regulators.',
    chaosLabel: 'BLACK-BOX AUDIT DEFICIT',
    orderLabel: 'IMMUTABLE MERKLE AUDIT'
  }
];

export default function HeroSystemVisualizer({ onBriefingClick }) {
  const [isOrdered, setIsOrdered] = useState(true);
  const [activeDept, setActiveDept] = useState(DEPARTMENTS[0]);
  const canvasRef = useRef(null);
  const animFrameId = useRef(null);

  // Particles for canvas simulation
  const particlesRef = useRef([]);

  useEffect(() => {
    // Initialize streams of tokens
    const particles = [];
    for (let i = 0; i < 70; i++) {
      const deptIndex = i % DEPARTMENTS.length;
      particles.push({
        deptIndex,
        progress: Math.random(),
        speed: 0.004 + Math.random() * 0.003,
        chaosYOffset: (Math.random() - 0.5) * 80,
        chaosDriftSpeed: (Math.random() - 0.5) * 0.02,
        jitter: Math.random() * 4,
        size: Math.random() * 2 + 3,
        hashId: '0x' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')
      });
    }
    particlesRef.current = particles;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight || 460);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight || 460;
    };
    window.addEventListener('resize', handleResize);

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      // Canvas Dimensions
      const leftX = width * 0.16;
      const gatewayX = width * 0.50;
      const rightX = width * 0.86;

      // 1. Draw Background Architecture Guide Lines
      ctx.lineWidth = 1;
      ctx.strokeStyle = '#e2e8f0';
      ctx.setLineDash([4, 4]);

      // Vertical milestone lines
      ctx.beginPath();
      ctx.moveTo(leftX, 20);
      ctx.lineTo(leftX, height - 20);
      ctx.moveTo(gatewayX, 20);
      ctx.lineTo(gatewayX, height - 20);
      ctx.moveTo(rightX, 20);
      ctx.lineTo(rightX, height - 20);
      ctx.stroke();
      ctx.setLineDash([]);

      // 2. Draw Enterprise Department Nodes (Left Column)
      DEPARTMENTS.forEach((dept, i) => {
        const y = height * dept.yPos;
        const isSelected = activeDept.id === dept.id;

        // Node dot
        ctx.beginPath();
        ctx.arc(leftX, y, isSelected ? 6 : 4, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#047857' : '#64748b';
        ctx.fill();

        // Node border
        ctx.lineWidth = 2;
        ctx.strokeStyle = isSelected ? '#a7f3d0' : '#e2e8f0';
        ctx.stroke();

        // Department Label
        ctx.font = `${isSelected ? 'bold ' : ''}11px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = isSelected ? '#0f172a' : '#475569';
        ctx.textAlign = 'right';
        ctx.fillText(dept.name, leftX - 16, y + 4);
      });

      // 3. Draw Center Gateway or Chaos Void
      const gwTop = height * 0.12;
      const gwBottom = height * 0.88;
      const gwHeight = gwBottom - gwTop;
      const gwWidth = 140;

      if (isOrdered) {
        // --- ORDER MODE: THE NXPI SOVEREIGN CONTROL PLANE ---
        // Gateway Box Container
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 2;
        ctx.shadowColor = 'rgba(5, 150, 105, 0.12)';
        ctx.shadowBlur = 18;
        ctx.strokeRect(gatewayX - gwWidth / 2, gwTop, gwWidth, gwHeight);
        ctx.fillRect(gatewayX - gwWidth / 2, gwTop, gwWidth, gwHeight);
        ctx.shadowBlur = 0;

        // Inner header tag
        ctx.fillStyle = '#ecfdf5';
        ctx.fillRect(gatewayX - gwWidth / 2, gwTop, gwWidth, 34);
        ctx.fillStyle = '#065f46';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('NXPI CONTROL HUB', gatewayX, gwTop + 22);

        // Core Pillars inside the Hub
        const pillars = [
          'Cryptographic Policy',
          'Air-Gap Isolation',
          'Sovereign Geofence',
          'SHA-256 Ledger'
        ];
        pillars.forEach((p, idx) => {
          const py = gwTop + 65 + idx * 56;
          ctx.fillStyle = '#f8fafc';
          ctx.strokeStyle = '#cbd5e1';
          ctx.lineWidth = 1;
          ctx.fillRect(gatewayX - 58, py - 14, 116, 32);
          ctx.strokeRect(gatewayX - 58, py - 14, 116, 32);

          ctx.fillStyle = '#0f172a';
          ctx.font = '10px "Plus Jakarta Sans", sans-serif';
          ctx.fillText(p, gatewayX, py + 5);

          // Small green check
          ctx.fillStyle = '#059669';
          ctx.font = '9px "JetBrains Mono", monospace';
          ctx.fillText('✓ LOCKED', gatewayX, py + 14);
        });
      } else {
        // --- CHAOS MODE: UNGOVERNED EXPOSURE VOID ---
        ctx.fillStyle = '#fff1f2';
        ctx.strokeStyle = '#f43f5e';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.strokeRect(gatewayX - gwWidth / 2, gwTop, gwWidth, gwHeight);
        ctx.fillRect(gatewayX - gwWidth / 2, gwTop, gwWidth, gwHeight);
        ctx.setLineDash([]);

        // Chaos warning text
        ctx.fillStyle = '#e11d48';
        ctx.font = 'bold 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SECURITY VOID', gatewayX, height * 0.46);
        ctx.font = '10px "Plus Jakarta Sans", sans-serif';
        ctx.fillStyle = '#881337';
        ctx.fillText('Uncontrolled Egress', gatewayX, height * 0.50);
        ctx.fillText('Shadow AI Routing', gatewayX, height * 0.54);
      }

      // 4. Draw Right Side Enterprise Output
      DEPARTMENTS.forEach((dept, i) => {
        const y = height * dept.yPos;
        const isSelected = activeDept.id === dept.id;

        ctx.beginPath();
        ctx.arc(rightX, y, isSelected ? 6 : 4, 0, Math.PI * 2);
        ctx.fillStyle = isOrdered ? '#059669' : '#e11d48';
        ctx.fill();

        ctx.lineWidth = 2;
        ctx.strokeStyle = isOrdered ? '#a7f3d0' : '#fecdd3';
        ctx.stroke();

        ctx.font = `${isSelected ? 'bold ' : ''}11px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = isSelected ? '#0f172a' : '#475569';
        ctx.textAlign = 'left';
        ctx.fillText(isOrdered ? dept.orderLabel : dept.chaosLabel, rightX + 16, y + 4);
      });

      // 5. Draw Dynamic Data Flow Stream Vectors & Moving Tokens
      const particles = particlesRef.current;
      particles.forEach((pt) => {
        pt.progress += pt.speed;
        if (pt.progress > 1) pt.progress = 0;

        const dept = DEPARTMENTS[pt.deptIndex];
        const startY = height * dept.yPos;
        const targetY = startY;

        let curX, curY;

        if (isOrdered) {
          // --- ORDER MODE FLOW: Disciplined, Straight, Harmonious ---
          if (pt.progress < 0.45) {
            // Stage 1: Department to NXPI Gateway
            const t = pt.progress / 0.45;
            curX = leftX + (gatewayX - leftX) * t;
            curY = startY;
          } else if (pt.progress < 0.55) {
            // Stage 2: Processing inside NXPI Enclave
            const t = (pt.progress - 0.45) / 0.10;
            curX = gatewayX - 20 + t * 40;
            curY = startY;
          } else {
            // Stage 3: Sovereign Verified Execution
            const t = (pt.progress - 0.55) / 0.45;
            curX = gatewayX + 60 + (rightX - (gatewayX + 60)) * t;
            curY = targetY;
          }

          // Draw ordered particle
          ctx.beginPath();
          ctx.arc(curX, curY, pt.size, 0, Math.PI * 2);
          ctx.fillStyle = pt.progress > 0.5 ? '#059669' : '#0284c7';
          ctx.fill();

          // Connect stream trail
          ctx.beginPath();
          ctx.moveTo(curX - 8, curY);
          ctx.lineTo(curX, curY);
          ctx.strokeStyle = pt.progress > 0.5 ? 'rgba(5, 150, 105, 0.5)' : 'rgba(2, 132, 199, 0.4)';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          // --- CHAOS MODE FLOW: Turbulent, Leaking, Drifting Off Path ---
          const t = pt.progress;
          curX = leftX + (rightX - leftX) * t;
          // Wild jitter and unmonitored deviation
          const deviation = Math.sin(frame * 0.05 + pt.deptIndex) * 24 + pt.chaosYOffset * t;
          curY = startY + deviation;

          // Draw chaotic, fragmented particle
          ctx.beginPath();
          ctx.arc(curX, curY, pt.size, 0, Math.PI * 2);
          ctx.fillStyle = t > 0.4 ? '#e11d48' : '#d97706';
          ctx.fill();

          // Draw erratic red scatter line
          if (t > 0.35 && t < 0.85) {
            ctx.beginPath();
            ctx.moveTo(curX, curY);
            ctx.lineTo(curX + 15, curY + (Math.sin(frame * 0.1) * 35));
            ctx.strokeStyle = 'rgba(225, 29, 72, 0.3)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [isOrdered, activeDept]);

  return (
    <div className="w-full bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Top Architectural Telemetry Bar */}
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-white border border-slate-200 text-xs font-mono">
            <span className={`w-2 h-2 rounded-full ${isOrdered ? 'bg-emerald-600 animate-pulse' : 'bg-rose-600 animate-ping'}`} />
            <span className="font-bold text-slate-800">
              {isOrdered ? 'STATUS: NXPI SOVEREIGN ORDER (NEGENTROPY)' : 'STATUS: UNMANAGED AI ENTROPY (CHAOS)'}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-600">
            <span>ENTROPY COEFFICIENT:</span>
            <span className={`font-bold ${isOrdered ? 'text-emerald-700' : 'text-rose-700'}`}>
              {isOrdered ? '0.01% [ZERO LEAKAGE]' : '89.2% [CRITICAL RISK]'}
            </span>
          </div>
        </div>

        {/* CXO Interactive State Toggle */}
        <div className="flex items-center gap-2 bg-slate-200/70 p-1 rounded-xl">
          <button
            onClick={() => setIsOrdered(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
              !isOrdered
                ? 'bg-rose-600 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <AlertOctagon className="w-3.5 h-3.5" />
            <span>AI Chaos (Unmanaged)</span>
          </button>

          <button
            onClick={() => setIsOrdered(true)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
              isOrdered
                ? 'bg-emerald-700 text-white shadow-sm font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Restore Order with NXPI</span>
          </button>
        </div>
      </div>

      {/* Main Dynamic Systems Canvas */}
      <div className="relative w-full h-[420px] sm:h-[460px] bg-[#fdfdfd] border-b border-slate-200">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Column Stage Headers */}
        <div className="absolute top-3 left-4 text-[10px] font-mono font-bold tracking-wider uppercase text-slate-600 bg-white/90 px-2.5 py-1 rounded border border-slate-200">
          01. Enterprise Silos
        </div>

        <div className="absolute top-3 left-1/2 -translate-x-1/2 text-[10px] font-mono font-bold tracking-wider uppercase text-slate-600 bg-white/90 px-2.5 py-1 rounded border border-slate-200">
          02. Sovereign Control Plane
        </div>

        <div className="absolute top-3 right-4 text-[10px] font-mono font-bold tracking-wider uppercase text-slate-600 bg-white/90 px-2.5 py-1 rounded border border-slate-200">
          03. Verified Execution
        </div>
      </div>

      {/* Interactive Department Diagnostic Drawer */}
      <div className="p-6 bg-slate-50/70">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-mono font-bold uppercase text-slate-700 tracking-wider">
            Select Enterprise Division to Inspect Workload Telemetry:
          </div>
          <span className="text-[11px] font-mono text-slate-600">
            Click division to simulate governance
          </span>
        </div>

        {/* Department Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-4">
          {DEPARTMENTS.map((dept) => (
            <button
              key={dept.id}
              onClick={() => setActiveDept(dept)}
              className={`p-2.5 rounded-xl border text-left transition-all ${
                activeDept.id === dept.id
                  ? 'bg-white border-emerald-600 shadow-sm ring-1 ring-emerald-600/30'
                  : 'bg-white/80 border-slate-200 hover:border-slate-300 text-slate-700'
              }`}
            >
              <div className="text-xs font-bold text-slate-900 truncate">{dept.name}</div>
              <div className="text-[10px] text-slate-600 font-mono truncate">{dept.workload}</div>
            </button>
          ))}
        </div>

        {/* Selected Department Risk vs. NXPI Remedy Banner */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border-l-2 border-rose-500 pl-3 space-y-1">
            <div className="text-[11px] font-mono font-bold text-rose-700 uppercase flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Unmanaged AI Entropy Vector:</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{activeDept.chaosRisk}</p>
          </div>

          <div className="border-l-2 border-emerald-600 pl-3 space-y-1">
            <div className="text-[11px] font-mono font-bold text-emerald-800 uppercase flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>NXPI Sovereign Order Resolution:</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{activeDept.orderResolution}</p>
          </div>
        </div>
      </div>

      {/* Bottom Action Strip */}
      <div className="px-6 py-3.5 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-700 font-medium">
          <Lock className="w-4 h-4 text-emerald-700" />
          <span>Fiduciary Architecture Certified for Boardroom Defensibility & Regulatory Audits</span>
        </div>

        <button
          onClick={onBriefingClick}
          className="text-xs font-bold font-mono text-emerald-800 hover:text-emerald-950 flex items-center gap-1.5 group transition"
        >
          <span>Request Private Architecture Dossier</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
