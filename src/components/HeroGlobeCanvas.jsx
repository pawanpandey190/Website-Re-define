import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ShieldCheck, AlertTriangle, RefreshCw, Lock, Database, Globe, Compass, Cpu, CheckCircle2 } from 'lucide-react';

// Key Enterprise Geo Hubs
const ENTERPRISE_HUBS = [
  { id: 'fra', name: 'Frankfurt Enclave', lat: 50.1109, lon: 8.6821, region: 'EU Sovereign Ring', status: 'Air-Gap Enforced', riskChaos: 'GDPR / AI Act Egress', riskOrder: 'Sovereign EU Boundary Hashed' },
  { id: 'nyc', name: 'New York Fed Core', lat: 40.7128, lon: -74.0060, region: 'Wall St. FinOps Node', status: 'Cryptographic Audit', riskChaos: 'Rogue Trading Model Drift', riskOrder: 'Immutable Ledger Verified' },
  { id: 'zrh', name: 'Zurich Private Citadel', lat: 47.3769, lon: 8.5417, region: 'Swiss Banking Vault', status: 'Physical Air-Gap', riskChaos: 'Private Wealth Data Leak', riskOrder: 'Zero-Egress Isolation' },
  { id: 'tyo', name: 'Tokyo Enterprise Grid', lat: 35.6762, lon: 139.6503, region: 'APAC Sovereign Zone', status: 'Gov Policy Active', riskChaos: 'Shadow LLM Sprawl', riskOrder: 'Cryptographic Governance' },
  { id: 'sfo', name: 'San Francisco Cloud Core', lat: 37.7749, lon: -122.4194, region: 'R&D AI Cluster', status: 'Hardware Enclave', riskChaos: 'Source Code Exfiltration', riskOrder: 'Tamper-Proof Provenance' },
  { id: 'sin', name: 'Singapore Sovereign Hub', lat: 1.3521, lon: 103.8198, region: 'ASEAN FinTech Node', status: 'Strict Residency', riskChaos: 'Cross-Border Token Spill', riskOrder: 'Boundary Pinning' },
  { id: 'lon', name: 'London Sovereign Center', lat: 51.5074, lon: -0.1278, region: 'UK Enterprise Hub', status: 'Audit Traceability', riskChaos: 'Unvetted Commercial APIs', riskOrder: 'NXPI Gateway Shielded' },
];

// Continental approximation points for the globe (lat, lon)
const CONTINENT_POINTS = [
  // North America
  [45, -100], [40, -110], [50, -90], [35, -85], [30, -95], [25, -100], [55, -115], [60, -135], [38, -120], [42, -75], [32, -82],
  // Europe
  [48, 10], [52, 0], [45, 15], [55, 20], [40, -3], [58, 15], [43, 25], [60, 30], [50, 35],
  // Asia
  [35, 105], [40, 115], [25, 80], [30, 70], [15, 100], [35, 138], [55, 80], [45, 90], [20, 78], [60, 100], [50, 120], [30, 120],
  // South America
  [-10, -55], [-20, -50], [-30, -60], [0, -70], [-15, -45],
  // Africa
  [10, 20], [0, 25], [-20, 25], [25, 15], [-30, 25], [5, 40],
  // Australia
  [-25, 135], [-30, 140], [-20, 125], [-35, 145]
];

export default function HeroGlobeCanvas({ onBriefingClick }) {
  const canvasRef = useRef(null);
  const [isOrdered, setIsOrdered] = useState(true);
  const [activeHub, setActiveHub] = useState(ENTERPRISE_HUBS[0]);
  const [isDragging, setIsDragging] = useState(false);
  const [rotation, setRotation] = useState({ x: 0.25, y: -0.4 });
  const lastMousePos = useRef({ x: 0, y: 0 });
  const animFrameId = useRef(null);

  // Particles state stored in ref for 60fps canvas performance
  const particlesRef = useRef([]);
  const pulseRingsRef = useRef([]);

  // Initialize particles representing enterprise AI instances
  useEffect(() => {
    const count = 280;
    const particles = [];
    for (let i = 0; i < count; i++) {
      // Lat / Lon distribution
      const lat = (Math.random() - 0.5) * Math.PI;
      const lon = Math.random() * Math.PI * 2;
      
      // Target ring assignment for ordered mode (geodesic rings)
      const ringIndex = i % 5;
      const ringElevation = (ringIndex - 2) * 0.35;
      const ringAngle = (i / count) * Math.PI * 2 * 3;

      particles.push({
        lat,
        lon,
        currentLat: lat,
        currentLon: lon,
        currentRadius: 180,
        // Chaos physics parameters
        chaosVx: (Math.random() - 0.5) * 0.015,
        chaosVy: (Math.random() - 0.5) * 0.015,
        chaosRadius: 175 + Math.random() * 85,
        chaosEgress: Math.random() > 0.65, // Leaking out to public web
        egressPhase: Math.random() * Math.PI * 2,
        // Order physics targets
        orderLat: ringElevation,
        orderLon: ringAngle,
        orderRadius: 180 + (i % 3) * 12,
        ringIndex,
        hashId: '0x' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0').toUpperCase(),
        size: Math.random() * 2 + 1.5,
      });
    }
    particlesRef.current = particles;
  }, []);

  // Mouse drag handlers to rotate 3D Earth
  const handleMouseDown = (e) => {
    setIsDragging(true);
    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = useCallback((e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastMousePos.current.x;
    const dy = e.clientY - lastMousePos.current.y;
    lastMousePos.current = { x: e.clientX, y: e.clientY };

    setRotation((prev) => ({
      x: Math.max(-1.1, Math.min(1.1, prev.x + dy * 0.005)),
      y: prev.y + dx * 0.005,
    }));
  }, [isDragging]);

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Convert Spherical Lat/Lon to 3D Cartesian, then rotate and project to 2D Screen
  const project3D = (lat, lon, radius, rotX, rotY, cx, cy) => {
    // 3D coordinates on sphere
    const x0 = radius * Math.cos(lat) * Math.sin(lon);
    const y0 = radius * Math.sin(lat);
    const z0 = radius * Math.cos(lat) * Math.cos(lon);

    // Rotate around Y axis
    const x1 = x0 * Math.cos(rotY) + z0 * Math.sin(rotY);
    const y1 = y0;
    const z1 = -x0 * Math.sin(rotY) + z0 * Math.cos(rotY);

    // Rotate around X axis
    const x2 = x1;
    const y2 = y1 * Math.cos(rotX) - z1 * Math.sin(rotX);
    const z2 = y1 * Math.sin(rotX) + z1 * Math.cos(rotX);

    // Perspective projection
    const fov = 600;
    const scale = fov / (fov + z2);
    const x2d = cx + x2 * scale;
    const y2d = cy - y2 * scale;

    return { x: x2d, y: y2d, z: z2, scale, visible: z2 > -radius * 0.35 };
  };

  // Main Canvas Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight || 580);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight || 580;
    };
    window.addEventListener('resize', handleResize);

    let frame = 0;

    const render = () => {
      frame++;
      // Auto-rotation when not dragging
      if (!isDragging) {
        setRotation((prev) => ({
          x: prev.x,
          y: prev.y + 0.002,
        }));
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const baseRadius = Math.min(width, height) * 0.32;

      // 1. Earth Atmosphere / Outer Rim Glow
      const atmGrad = ctx.createRadialGradient(cx, cy, baseRadius * 0.7, cx, cy, baseRadius * 1.35);
      if (isOrdered) {
        atmGrad.addColorStop(0, 'rgba(16, 185, 129, 0.04)');
        atmGrad.addColorStop(0.7, 'rgba(6, 182, 212, 0.12)');
        atmGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      } else {
        atmGrad.addColorStop(0, 'rgba(239, 68, 68, 0.05)');
        atmGrad.addColorStop(0.7, 'rgba(245, 158, 11, 0.1)');
        atmGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
      }
      ctx.fillStyle = atmGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // 2. Earth Sphere Body
      const earthGrad = ctx.createRadialGradient(cx - baseRadius * 0.3, cy - baseRadius * 0.3, 10, cx, cy, baseRadius);
      earthGrad.addColorStop(0, '#0c1a2e');
      earthGrad.addColorStop(0.6, '#081120');
      earthGrad.addColorStop(1, '#040711');
      ctx.fillStyle = earthGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius, 0, Math.PI * 2);
      ctx.fill();

      // Earth Boundary Outline
      ctx.strokeStyle = isOrdered ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 3. Draw Latitudinal and Longitudinal Coordinate Lines (The Enterprise Global Grid)
      ctx.lineWidth = 0.8;
      const latSteps = [-60, -30, 0, 30, 60];
      latSteps.forEach((latDeg) => {
        const latRad = (latDeg * Math.PI) / 180;
        ctx.beginPath();
        let first = true;
        for (let lonDeg = 0; lonDeg <= 360; lonDeg += 10) {
          const lonRad = (lonDeg * Math.PI) / 180;
          const p = project3D(latRad, lonRad, baseRadius, rotation.x, rotation.y, cx, cy);
          if (p.z > 0) {
            if (first) {
              ctx.moveTo(p.x, p.y);
              first = false;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            first = true;
          }
        }
        ctx.strokeStyle = isOrdered ? 'rgba(6, 182, 212, 0.15)' : 'rgba(244, 63, 94, 0.12)';
        ctx.stroke();
      });

      // Longitude meridians
      const lonSteps = [0, 60, 120, 180, 240, 300];
      lonSteps.forEach((lonDeg) => {
        const lonRad = (lonDeg * Math.PI) / 180;
        ctx.beginPath();
        let first = true;
        for (let latDeg = -80; latDeg <= 80; latDeg += 10) {
          const latRad = (latDeg * Math.PI) / 180;
          const p = project3D(latRad, lonRad, baseRadius, rotation.x, rotation.y, cx, cy);
          if (p.z > 0) {
            if (first) {
              ctx.moveTo(p.x, p.y);
              first = false;
            } else {
              ctx.lineTo(p.x, p.y);
            }
          } else {
            first = true;
          }
        }
        ctx.strokeStyle = isOrdered ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.1)';
        ctx.stroke();
      });

      // 4. Draw Continents Mesh Points
      CONTINENT_POINTS.forEach(([latDeg, lonDeg]) => {
        const latRad = (latDeg * Math.PI) / 180;
        const lonRad = (lonDeg * Math.PI) / 180;
        const p = project3D(latRad, lonRad, baseRadius * 0.99, rotation.x, rotation.y, cx, cy);
        if (p.z > 0) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.5 * p.scale, 0, Math.PI * 2);
          ctx.fillStyle = isOrdered ? 'rgba(52, 211, 153, 0.4)' : 'rgba(251, 146, 60, 0.35)';
          ctx.fill();
        }
      });

      // 5. If Ordered: Draw Cryptographic Sovereignty Perimeter & Geodesic Shield Rings
      if (isOrdered) {
        // Outer Air-Gap Containment Barrier
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, baseRadius * 1.18, 0, Math.PI * 2);
        ctx.setLineDash([6, 6]);
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();

        // Second Sovereign Security Ring
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, baseRadius * 1.28, 0, Math.PI * 2);
        ctx.setLineDash([2, 8]);
        ctx.strokeStyle = 'rgba(6, 182, 212, 0.25)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();

        // Orbital Cryptographic Ring 1 (Tilted plane)
        ctx.beginPath();
        for (let a = 0; a <= Math.PI * 2; a += 0.1) {
          const lat = Math.sin(a) * 0.35;
          const lon = a;
          const p = project3D(lat, lon, baseRadius * 1.12, rotation.x, rotation.y, cx, cy);
          if (a === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.3)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // 6. Draw AI Instance Particles (Chaos vs. Order Transition)
      const particles = particlesRef.current;
      particles.forEach((pt, idx) => {
        if (!isOrdered) {
          // --- CHAOS MODE PHYSICS ---
          // Chaotic brownian wandering
          pt.lat += pt.chaosVx;
          pt.lon += pt.chaosVy;
          // Boundary wrapping
          if (pt.lat > Math.PI / 2) pt.lat = -Math.PI / 2;
          if (pt.lat < -Math.PI / 2) pt.lat = Math.PI / 2;
          
          // Data Egress: Unmonitored leaks shooting outside the atmosphere
          let r = pt.chaosRadius;
          if (pt.chaosEgress) {
            const oscillation = Math.sin(frame * 0.05 + pt.egressPhase);
            r = baseRadius + (oscillation > 0 ? oscillation * 70 : 0);
          }

          const p = project3D(pt.lat, pt.lon, r, rotation.x, rotation.y, cx, cy);

          // Draw chaotic particle
          if (p.z > -100) {
            const alpha = Math.max(0.15, (p.z + baseRadius) / (baseRadius * 2));
            ctx.beginPath();
            ctx.arc(p.x, p.y, pt.size * (pt.chaosEgress ? 1.4 : 1.0), 0, Math.PI * 2);
            ctx.fillStyle = pt.chaosEgress ? `rgba(244, 63, 94, ${alpha})` : `rgba(251, 191, 36, ${alpha * 0.8})`;
            ctx.fill();

            // Erratic red data leak vectors
            if (pt.chaosEgress && Math.sin(frame * 0.1 + idx) > 0.4) {
              const leakTarget = project3D(pt.lat + 0.15, pt.lon + 0.2, r + 45, rotation.x, rotation.y, cx, cy);
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(leakTarget.x, leakTarget.y);
              ctx.strokeStyle = `rgba(239, 68, 68, ${alpha * 0.6})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        } else {
          // --- ORDER MODE PHYSICS ---
          // Smoothly pull particles into harmonious concentric orbits & cryptographic governance lattices
          const targetLat = Math.sin(pt.orderLon * 2 + frame * 0.005) * 0.4;
          const targetLon = pt.orderLon + frame * 0.003;
          const targetRad = baseRadius * 1.06 + (pt.ringIndex * 7);

          // Interpolate current pos towards target
          pt.lat += (targetLat - pt.lat) * 0.08;
          pt.lon += (targetLon - pt.lon) * 0.08;
          pt.currentRadius += (targetRad - pt.currentRadius) * 0.08;

          const p = project3D(pt.lat, pt.lon, pt.currentRadius, rotation.x, rotation.y, cx, cy);

          if (p.z > -80) {
            const alpha = Math.max(0.2, (p.z + baseRadius) / (baseRadius * 2));
            ctx.beginPath();
            ctx.arc(p.x, p.y, pt.size, 0, Math.PI * 2);
            // Emerald/Cyan sovereign color scheme
            ctx.fillStyle = pt.ringIndex % 2 === 0 ? `rgba(16, 185, 129, ${alpha})` : `rgba(6, 182, 212, ${alpha})`;
            ctx.fill();

            // Draw cryptographic audit ledger links between adjacent nodes
            if (idx % 4 === 0 && idx < particles.length - 1) {
              const nextPt = particles[idx + 1];
              const pNext = project3D(nextPt.lat, nextPt.lon, nextPt.currentRadius, rotation.x, rotation.y, cx, cy);
              if (pNext.z > -80) {
                const dist = Math.hypot(p.x - pNext.x, p.y - pNext.y);
                if (dist < 75) {
                  ctx.beginPath();
                  ctx.moveTo(p.x, p.y);
                  ctx.lineTo(pNext.x, pNext.y);
                  ctx.strokeStyle = `rgba(16, 185, 129, ${alpha * 0.25})`;
                  ctx.lineWidth = 0.8;
                  ctx.stroke();
                }
              }
            }
          }
        }
      });

      // 7. Draw Major Enterprise Hubs & NXPI Sovereign Nodes
      ENTERPRISE_HUBS.forEach((hub) => {
        const latRad = (hub.lat * Math.PI) / 180;
        const lonRad = (hub.lon * Math.PI) / 180;
        const p = project3D(latRad, lonRad, baseRadius, rotation.x, rotation.y, cx, cy);

        if (p.z > 0) {
          const isSelected = activeHub.id === hub.id;
          
          // Outer pulsing ring
          const pulseRadius = 5 + Math.sin(frame * 0.08 + hub.lat) * 3;
          ctx.beginPath();
          ctx.arc(p.x, p.y, pulseRadius, 0, Math.PI * 2);
          ctx.strokeStyle = isOrdered ? 'rgba(16, 185, 129, 0.7)' : 'rgba(239, 68, 68, 0.7)';
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Core node
          ctx.beginPath();
          ctx.arc(p.x, p.y, isSelected ? 4.5 : 3, 0, Math.PI * 2);
          ctx.fillStyle = isOrdered ? '#34d399' : '#f87171';
          ctx.fill();

          // Hub label for CXO clarity
          ctx.font = '600 10px "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
          ctx.fillStyle = isSelected ? '#ffffff' : (isOrdered ? 'rgba(209, 250, 229, 0.8)' : 'rgba(254, 202, 202, 0.8)');
          ctx.fillText(hub.name, p.x + 8, p.y + 3);

          // If selected or hovered, draw connection stem
          if (isSelected) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p.x + 25, p.y - 20);
            ctx.lineTo(p.x + 70, p.y - 20);
            ctx.strokeStyle = isOrdered ? 'rgba(52, 211, 153, 0.9)' : 'rgba(248, 113, 113, 0.9)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Status tag
            ctx.fillStyle = isOrdered ? '#10b981' : '#ef4444';
            ctx.fillRect(p.x + 70, p.y - 28, 4, 16);
            ctx.fillStyle = '#ffffff';
            ctx.font = '600 9px "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
            ctx.fillText(isOrdered ? hub.status : 'CHAOTIC EGRESS', p.x + 78, p.y - 17);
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
  }, [isOrdered, rotation, activeHub, isDragging]);

  return (
    <div className="relative w-full rounded-2xl bg-surface/80 border border-slate-800/80 shadow-2xl overflow-hidden backdrop-blur-xl">
      {/* Top Telemetry & Switch Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-800/80 bg-surface-raised/60">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-700/60 font-mono text-xs">
            <span className={`w-2 h-2 rounded-full ${isOrdered ? 'bg-emerald-400 animate-pulse' : 'bg-rose-500 animate-ping'}`} />
            <span className="text-slate-300 font-semibold">
              {isOrdered ? 'NXPI STATE: NEGENTROPY (SOVEREIGN ORDER)' : 'STATE: UNGOVERNED AI ENTROPY'}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-400">
            <span>ENTROPY:</span>
            <span className={`font-bold ${isOrdered ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isOrdered ? '0.02% [LOCKED]' : '89.4% [CRITICAL CHAOS]'}
            </span>
          </div>
        </div>

        {/* CXO Interactive Order Toggle */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsOrdered(false)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium font-mono transition-all flex items-center gap-1.5 ${
              !isOrdered
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/50 shadow-lg shadow-rose-950/40'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
            <span>AI Chaos (Before NXPI)</span>
          </button>

          <button
            onClick={() => setIsOrdered(true)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium font-mono transition-all flex items-center gap-1.5 ${
              isOrdered
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/60 shadow-lg shadow-emerald-950/40'
                : 'text-slate-400 hover:text-slate-200 border border-transparent'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Restore Order with NXPI</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Canvas */}
      <div
        className="relative w-full h-[520px] sm:h-[580px] cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Floating Enterprise Hub Selector Pills */}
        <div className="absolute top-4 left-4 max-w-xs space-y-2 pointer-events-auto">
          <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/90 shadow-xl backdrop-blur-md">
            <div className="text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-2 flex items-center justify-between">
              <span>Enterprise Hub Telemetry</span>
              <Compass className="w-3 h-3 text-cyan-400" />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-200 font-semibold">{activeHub.name}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                  isOrdered ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                }`}>
                  {isOrdered ? activeHub.status : 'HIGH EXPOSURE'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {isOrdered ? activeHub.riskOrder : activeHub.riskChaos}
              </p>
            </div>

            {/* Quick Hub Selector Buttons */}
            <div className="flex flex-wrap gap-1 mt-2.5 pt-2 border-t border-slate-800">
              {ENTERPRISE_HUBS.slice(0, 4).map((hub) => (
                <button
                  key={hub.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHub(hub);
                  }}
                  className={`text-[10px] font-mono px-2 py-0.5 rounded transition ${
                    activeHub.id === hub.id
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {hub.id.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Sovereignty Pillars HUD Overlay (Bottom Right) */}
        <div className="absolute bottom-4 right-4 max-w-sm hidden md:block pointer-events-auto">
          <div className="p-3.5 rounded-xl bg-slate-900/95 border border-slate-800 shadow-2xl backdrop-blur-md font-mono text-xs space-y-2">
            <div className="flex items-center justify-between text-slate-300 border-b border-slate-800 pb-1.5">
              <span className="font-semibold flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                NXPI Sovereign Controller
              </span>
              <span className="text-[10px] text-cyan-400">v4.8-ENTERPRISE</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div className="p-2 rounded bg-slate-950/60 border border-slate-800/80">
                <div className="text-slate-400 text-[10px]">AI GOVERNANCE</div>
                <div className={`font-semibold ${isOrdered ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isOrdered ? 'Active Policy Firewall' : 'Bypassed (Shadow AI)'}
                </div>
              </div>

              <div className="p-2 rounded bg-slate-950/60 border border-slate-800/80">
                <div className="text-slate-400 text-[10px]">IMMUTABLE AUDIT</div>
                <div className={`font-semibold ${isOrdered ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isOrdered ? '100% Token Trace' : '0% Traceability'}
                </div>
              </div>

              <div className="p-2 rounded bg-slate-950/60 border border-slate-800/80">
                <div className="text-slate-400 text-[10px]">DATA RESIDENCY</div>
                <div className={`font-semibold ${isOrdered ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isOrdered ? 'Strict Sovereignty' : 'Cross-Border Leaks'}
                </div>
              </div>

              <div className="p-2 rounded bg-slate-950/60 border border-slate-800/80">
                <div className="text-slate-400 text-[10px]">AIR-GAP CITADEL</div>
                <div className={`font-semibold ${isOrdered ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isOrdered ? 'Zero Public Egress' : 'Open Public APIs'}
                </div>
              </div>
            </div>

            <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800/60">
              <span>Rotate sphere: Click & Drag</span>
              <span className="text-emerald-400">Hardware Isolated</span>
            </div>
          </div>
        </div>

        {/* Bottom Left: Visual Explanation Pill */}
        <div className="absolute bottom-4 left-4 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-slate-300">
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          <span>
            {isOrdered
              ? 'Negentrophi: Concentric cryptographic governance rings securing billions of enterprise AI tokens'
              : 'Enterprise Entropy: Fragmented AI nodes leaking corporate IP and violating national sovereignty'}
          </span>
        </div>
      </div>

      {/* Bottom Bar: Action Strip */}
      <div className="px-5 py-3 border-t border-slate-800/80 bg-slate-950/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-400">
          <Lock className="w-3.5 h-3.5 text-emerald-400" />
          <span>Certified for Defense, Banking, Healthcare, & Global 2000 Infrastructure</span>
        </div>

        <button
          onClick={onBriefingClick}
          className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 group transition"
        >
          <span>Schedule Executive Architecture Briefing</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>
    </div>
  );
}
