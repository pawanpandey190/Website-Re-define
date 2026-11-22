import React, { useRef, useEffect } from 'react';

const DURATION = 10.0; // 10.0s continuous cycle

export default function HeroBackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // -------------------------------------------------------------------------
    // Sovereign Governance Topology: Citadel Core + Concentric Perimeter Fences
    // -------------------------------------------------------------------------
    const nodes = [];
    const nodeCount = 72;

    // 1. Central Sovereign Enclave (16 points forming an inner citadel & vault)
    const citadelRadius = 120;
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const layer = (i % 2 === 0) ? 1.0 : 0.65;
      nodes.push({
        id: i,
        isCore: true,
        // Target ordered grid position (concentric octagonal citadel)
        tx: Math.cos(angle) * citadelRadius * layer,
        ty: Math.sin(angle) * (citadelRadius * 0.75) * layer,
        tz: (i % 3 - 1) * 35,
        // Chaotic floating coordinates (disconnected drift)
        cx: (Math.random() - 0.5) * 650,
        cy: (Math.random() - 0.5) * 450,
        cz: (Math.random() - 0.5) * 250,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.35 + Math.random() * 0.4,
      });
    }

    // 2. Sovereign Geofence Boundary & Regional Governance Grids (56 points)
    // Structured in 3 concentric sovereign rings (EU, US FedRAMP, Swiss Vaults)
    const rings = [240, 360, 480];
    let ringNodeIdx = 16;
    rings.forEach((rRadius, rIdx) => {
      const pointsInRing = 18 + rIdx * 2;
      for (let p = 0; p < pointsInRing; p++) {
        if (nodes.length >= nodeCount) break;
        const angle = (p / pointsInRing) * Math.PI * 2 + (rIdx * 0.2);
        const ySquish = 0.62; // Isometric perspective
        nodes.push({
          id: ringNodeIdx++,
          isCore: false,
          ringIdx: rIdx,
          tx: Math.cos(angle) * rRadius,
          ty: Math.sin(angle) * (rRadius * ySquish),
          tz: (rIdx - 1) * -45,
          cx: (Math.random() - 0.5) * 900,
          cy: (Math.random() - 0.5) * 600,
          cz: (Math.random() - 0.5) * 350,
          driftPhase: Math.random() * Math.PI * 2,
          driftSpeed: 0.2 + Math.random() * 0.3,
        });
      }
    });

    // Define Network Edges (Sovereign Governance Perimeter Links)
    const edges = [];
    nodes.forEach((n1, i) => {
      nodes.forEach((n2, j) => {
        if (i < j) {
          const distOrdered = Math.hypot(n1.tx - n2.tx, n1.ty - n2.ty, n1.tz - n2.tz);
          // Connect nodes within sovereign perimeter range
          if (distOrdered < 135) {
            edges.push({
              source: i,
              target: j,
              dist: distOrdered,
              isCore: n1.isCore && n2.isCore,
            });
          }
        }
      });
    });

    // Traveling Photons (Fine orange light validation pulses)
    const photons = [];
    for (let p = 0; p < 42; p++) {
      photons.push({
        edgeIdx: Math.floor(Math.random() * edges.length),
        progress: Math.random(),
        speed: 0.45 + Math.random() * 0.6,
        reverse: Math.random() > 0.5,
      });
    }

    const startTime = performance.now();

    const render = (now) => {
      const elapsed = ((now - startTime) / 1000) % DURATION;

      ctx.clearRect(0, 0, width, height);

      const fov = 750;
      const cx = width / 2;
      const cy = height / 2;

      // -----------------------------------------------------------------------
      // BRIGHT THEME BACKGROUND: Pristine Porcelain with Subtle Architectural Blueprint
      // -----------------------------------------------------------------------
      const bgGrad = ctx.createRadialGradient(cx, cy, 40, cx, cy, Math.max(width, height) * 0.75);
      bgGrad.addColorStop(0, '#ffffff');
      bgGrad.addColorStop(0.5, '#f8fafc');
      bgGrad.addColorStop(1, '#f1f5f9');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Fine architectural coordinate blueprint grid lines in subtle slate
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.035)';
      ctx.lineWidth = 1;
      const spacing = 48;
      for (let x = 0; x < width; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // -----------------------------------------------------------------------
      // STORYBOARD INTERPOLATION PHASES
      // 1. 0–2s: Complexity (Disconnected floating lines, no boundaries)
      // 2. 2–4s: Connections (Structures connect, fine orange light travels)
      // 3. 4–7s: Transformation (Aligns into sovereign architectural grid)
      // 4. 7–10s: Sovereign Order (Interconnected citadel with subtle orange core glow)
      // -----------------------------------------------------------------------

      // Alignment factor: 0 at 0-4s, 0 -> 1 between 4s and 7s, 1 at 7-9.3s
      let gridFactor = 0;
      if (elapsed < 4.0) {
        gridFactor = 0;
      } else if (elapsed >= 4.0 && elapsed < 7.0) {
        const t = (elapsed - 4.0) / 3.0;
        gridFactor = t * t * (3 - 2 * t);
      } else if (elapsed >= 7.0 && elapsed <= 9.3) {
        gridFactor = 1.0;
      } else {
        const t = (elapsed - 9.3) / 0.7;
        gridFactor = 1.0 - t * t;
      }

      // Connectivity factor: 0 at 0-2s, 0 -> 1 between 2s and 4s, 1 afterwards
      let connectFactor = 0;
      if (elapsed < 2.0) {
        connectFactor = 0;
      } else if (elapsed >= 2.0 && elapsed < 4.0) {
        connectFactor = (elapsed - 2.0) / 2.0;
      } else if (elapsed <= 9.5) {
        connectFactor = 1.0;
      } else {
        connectFactor = 1.0 - (elapsed - 9.5) / 0.5;
      }

      // Orange glow factor (sovereign validation light):
      let orangeGlowFactor = 0;
      if (elapsed < 2.0) {
        orangeGlowFactor = 0;
      } else if (elapsed >= 2.0 && elapsed < 4.0) {
        orangeGlowFactor = (elapsed - 2.0) / 2.0;
      } else if (elapsed >= 4.0 && elapsed < 7.0) {
        orangeGlowFactor = 0.9 + Math.sin((elapsed - 4.0) * Math.PI) * 0.1;
      } else if (elapsed >= 7.0 && elapsed <= 9.4) {
        orangeGlowFactor = 0.85 + Math.sin(elapsed * 2.5) * 0.15;
      } else {
        orangeGlowFactor = 0.85 * (1.0 - (elapsed - 9.4) / 0.6);
      }

      // Subtle slow 3D rotation for depth and architectural perspective
      const rotY = Math.sin(elapsed * 0.2) * 0.10;
      const rotX = -0.16 + Math.cos(elapsed * 0.15) * 0.04;

      // Project nodes from 3D to 2D
      const projectedNodes = nodes.map((node) => {
        const driftX = Math.sin(elapsed * node.driftSpeed + node.driftPhase) * 24;
        const driftY = Math.cos(elapsed * node.driftSpeed * 1.2 + node.driftPhase) * 24;
        const driftZ = Math.sin(elapsed * 0.4 + node.driftPhase) * 16;

        const liveChaosX = node.cx + driftX;
        const liveChaosY = node.cy + driftY;
        const liveChaosZ = node.cz + driftZ;

        const x3d = liveChaosX * (1 - gridFactor) + node.tx * gridFactor;
        const y3d = liveChaosY * (1 - gridFactor) + node.ty * gridFactor;
        const z3d = liveChaosZ * (1 - gridFactor) + node.tz * gridFactor;

        // 3D rotation
        const x1 = x3d * Math.cos(rotY) + z3d * Math.sin(rotY);
        const y1 = y3d;
        const z1 = -x3d * Math.sin(rotY) + z3d * Math.cos(rotY);

        const x2 = x1;
        const y2 = y1 * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = y1 * Math.sin(rotX) + z1 * Math.cos(rotX);

        const pScale = fov / (fov + z2 + 250);
        const x2d = cx + x2 * pScale;
        const y2d = cy + y2 * pScale;

        return {
          id: node.id,
          x: x2d,
          y: y2d,
          z: z2,
          scale: pScale,
          isCore: node.isCore,
          alpha: Math.max(0.25, Math.min(1.0, (z2 + 350) / 700)),
        };
      });

      // -----------------------------------------------------------------------
      // SOVEREIGN GEOFENCE CONCENTRIC BOUNDARY RINGS
      // Represents national & enterprise data residency boundaries (EU, US, Swiss)
      // -----------------------------------------------------------------------
      if (gridFactor > 0.1) {
        const ringAlphas = [0.28, 0.20, 0.14];
        rings.forEach((rRad, rIdx) => {
          const currentRad = rRad * (0.8 + gridFactor * 0.2);
          const ySquish = 0.62;

          ctx.save();
          ctx.beginPath();
          ctx.ellipse(cx, cy, currentRad, currentRad * ySquish, rotY * 0.5, 0, Math.PI * 2);
          
          if (gridFactor > 0.8) {
            // Locked sovereign solid border
            ctx.setLineDash([]);
            ctx.strokeStyle = `rgba(5, 150, 105, ${ringAlphas[rIdx] * gridFactor})`; // Sovereign Emerald
            ctx.lineWidth = rIdx === 0 ? 1.5 : 1.0;
          } else {
            // Establishing border
            ctx.setLineDash([8, 8]);
            ctx.strokeStyle = `rgba(15, 23, 42, ${ringAlphas[rIdx] * gridFactor})`;
            ctx.lineWidth = 1.0;
          }
          ctx.stroke();
          ctx.restore();
        });
      }

      // -----------------------------------------------------------------------
      // 7–10s: WARM ORANGE & EMERALD CORE GLOW (Sovereign Citadel Seal)
      // -----------------------------------------------------------------------
      if (orangeGlowFactor > 0 && elapsed >= 3.2) {
        const coreAlpha = (elapsed >= 7.0 ? 0.32 : ((elapsed - 3.2) / 3.8) * 0.25) * orangeGlowFactor;
        const coreGlowRadius = 240 + Math.sin(elapsed * 2.5) * 20;

        const coreGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, coreGlowRadius);
        coreGrad.addColorStop(0, `rgba(234, 88, 12, ${coreAlpha * 0.85})`); // Warm Orange
        coreGrad.addColorStop(0.35, `rgba(249, 115, 22, ${coreAlpha * 0.4})`);
        coreGrad.addColorStop(0.7, `rgba(5, 150, 105, ${coreAlpha * 0.15})`); // Sovereign Emerald rim
        coreGrad.addColorStop(1, 'rgba(234, 88, 12, 0)');

        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, coreGlowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // -----------------------------------------------------------------------
      // PHASE 1 (0–2s): THIN DISCONNECTED FLOATING LINES
      // -----------------------------------------------------------------------
      if (elapsed < 2.5) {
        const chaosLineAlpha = elapsed < 2.0 ? 0.35 : 0.35 * (1.0 - (elapsed - 2.0) / 0.5);
        ctx.lineWidth = 0.9;

        projectedNodes.forEach((pn, i) => {
          const shardAngle = pn.id * 1.37 + elapsed * 0.4;
          const shardLength = 20 + (pn.id % 7) * 4;
          const xEnd = pn.x + Math.cos(shardAngle) * shardLength;
          const yEnd = pn.y + Math.sin(shardAngle) * shardLength;

          ctx.strokeStyle = `rgba(15, 23, 42, ${chaosLineAlpha * pn.alpha})`;
          ctx.beginPath();
          ctx.moveTo(pn.x, pn.y);
          ctx.lineTo(xEnd, yEnd);
          ctx.stroke();

          // Subtle floating geometric shard
          if (pn.id % 4 === 0) {
            ctx.strokeStyle = `rgba(100, 116, 139, ${chaosLineAlpha * 0.5 * pn.alpha})`;
            ctx.strokeRect(pn.x - 3, pn.y - 3, 6, 6);
          }
        });
      }

      // -----------------------------------------------------------------------
      // PHASE 2, 3, 4: CONNECTED NETWORK & ARCHITECTURAL GRID
      // -----------------------------------------------------------------------
      if (connectFactor > 0) {
        edges.forEach((edge) => {
          const p1 = projectedNodes[edge.source];
          const p2 = projectedNodes[edge.target];
          if (!p1 || !p2) return;

          const baseLineAlpha = (edge.isCore ? 0.32 : 0.16) * connectFactor * Math.min(p1.alpha, p2.alpha);
          
          // Refined delicate line width in bright theme
          ctx.lineWidth = gridFactor > 0.5 ? 1.0 : 0.75;
          ctx.strokeStyle = `rgba(15, 23, 42, ${baseLineAlpha})`;

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();

          // Fine orange light traveling through network edges
          if (orangeGlowFactor > 0) {
            const orangeLineAlpha = (edge.isCore ? 0.45 : 0.18) * orangeGlowFactor * connectFactor;
            ctx.lineWidth = 0.85;
            ctx.strokeStyle = `rgba(234, 88, 12, ${orangeLineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });

        // ---------------------------------------------------------------------
        // TRAVELING PHOTONS (Fine orange validation light pulses)
        // ---------------------------------------------------------------------
        if (orangeGlowFactor > 0) {
          photons.forEach((photon) => {
            photon.progress += photon.speed * 0.015;
            if (photon.progress > 1) {
              photon.progress = 0;
              photon.edgeIdx = Math.floor(Math.random() * edges.length);
            }

            const edge = edges[photon.edgeIdx];
            if (!edge) return;
            const p1 = projectedNodes[edge.source];
            const p2 = projectedNodes[edge.target];
            if (!p1 || !p2) return;

            const t = photon.reverse ? 1 - photon.progress : photon.progress;
            const px = p1.x + (p2.x - p1.x) * t;
            const py = p1.y + (p2.y - p1.y) * t;

            const pAlpha = orangeGlowFactor * Math.sin(photon.progress * Math.PI) * Math.min(p1.alpha, p2.alpha);

            // Subtle warm amber halo
            ctx.beginPath();
            ctx.arc(px, py, 4.0, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(234, 88, 12, ${pAlpha * 0.45})`;
            ctx.fill();

            // Core bright point
            ctx.beginPath();
            ctx.arc(px, py, 1.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(194, 65, 12, ${pAlpha * 0.95})`;
            ctx.fill();
          });
        }
      }

      // -----------------------------------------------------------------------
      // DRAW NODES / VERTICES (Crisp dark slate points with orange halos)
      // -----------------------------------------------------------------------
      projectedNodes.forEach((pn) => {
        const radius = pn.isCore ? 3.0 : 2.0;

        if (gridFactor > 0.6) {
          // Precise sovereign diamond vertex
          ctx.beginPath();
          ctx.arc(pn.x, pn.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = pn.isCore ? '#047857' : '#0f172a'; // Emerald core / Navy grid
          ctx.fill();

          if (orangeGlowFactor > 0) {
            ctx.beginPath();
            ctx.arc(pn.x, pn.y, radius + 2.5, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(234, 88, 12, ${0.45 * orangeGlowFactor})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        } else {
          // Floating points during chaos
          ctx.beginPath();
          ctx.arc(pn.x, pn.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(15, 23, 42, ${0.5 * pn.alpha})`;
          ctx.fill();
        }
      });

      // -----------------------------------------------------------------------
      // 7–10s SOVEREIGN ORDER: Central Geometric Cryptographic Seal
      // -----------------------------------------------------------------------
      if (gridFactor > 0.85) {
        ctx.save();
        ctx.translate(cx, cy);

        const corePulse = Math.sin(elapsed * 2.2) * 2;

        // Concentric diamond 1 (Sovereign Enclave Ring)
        ctx.rotate(elapsed * 0.035);
        ctx.strokeStyle = `rgba(234, 88, 12, ${0.65 * orangeGlowFactor})`;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(-24 - corePulse, -24 - corePulse, 48 + corePulse * 2, 48 + corePulse * 2);

        // Concentric diamond 2 (Cryptographic Policy Ring)
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = `rgba(5, 150, 105, ${0.55 * orangeGlowFactor})`; // Emerald
        ctx.lineWidth = 1.0;
        ctx.strokeRect(-18, -18, 36, 36);

        // Central sovereign vault center
        ctx.beginPath();
        ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ea580c';
        ctx.fill();

        ctx.restore();
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Subtle bottom fade to blend softly into the page */}
      <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-[#f8fafc] via-[#f8fafc]/70 to-transparent pointer-events-none" />
    </div>
  );
}
