import React, { useRef, useEffect } from 'react';

const DURATION = 10.0; // 10.0s continuous governance cycle

export default function HeroBackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 1200;
    let height = 700;
    let dpr = 1;

    const updateSize = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || window.innerWidth || 1200;
      const h = parent?.clientHeight || window.innerHeight || 700;
      dpr = window.devicePixelRatio || 1;

      width = w;
      height = h;

      // Scale canvas for retina high-DPI crispness
      canvas.width = Math.max(w * dpr, 320);
      canvas.height = Math.max(h * dpr, 320);
      ctx.scale(dpr, dpr);
    };

    updateSize();
    window.addEventListener('resize', updateSize);

    // -------------------------------------------------------------------------
    // Sovereign Governance Matrix Geometry
    // -------------------------------------------------------------------------
    // 1. Central Sovereign Citadel (12 vertices of an isometric cuboctahedron)
    const citadelRadius = 110;
    const coreNodes = [];
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const zLayer = (i % 3 - 1) * 45;
      const r = citadelRadius * (1 - Math.abs(zLayer) / 180);
      coreNodes.push({
        id: i,
        isCore: true,
        // Target ordered grid position in 3D
        tx: Math.cos(angle) * r,
        ty: Math.sin(angle) * (r * 0.7),
        tz: zLayer,
        // Initial chaotic floating position
        cx: (Math.random() - 0.5) * 600,
        cy: (Math.random() - 0.5) * 420,
        cz: (Math.random() - 0.5) * 220,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.35 + Math.random() * 0.3,
      });
    }

    // 2. Concentric Sovereign Boundary Fences & Regional Nodes (48 points)
    // 3 concentric perimeter rings: EU Sovereign, US FedRAMP, Swiss Banking Vault
    const perimeterRings = [210, 330, 460];
    const ringNodes = [];
    perimeterRings.forEach((rRadius, rIdx) => {
      const pointsInRing = 16 + rIdx * 2;
      for (let p = 0; p < pointsInRing; p++) {
        const angle = (p / pointsInRing) * Math.PI * 2 + (rIdx * 0.25);
        const ySquish = 0.58; // Isometric tilt
        ringNodes.push({
          id: coreNodes.length + ringNodes.length,
          isCore: false,
          ringIdx: rIdx,
          tx: Math.cos(angle) * rRadius,
          ty: Math.sin(angle) * (rRadius * ySquish),
          tz: (rIdx - 1) * -40,
          cx: (Math.random() - 0.5) * 850,
          cy: (Math.random() - 0.5) * 550,
          cz: (Math.random() - 0.5) * 300,
          driftPhase: Math.random() * Math.PI * 2,
          driftSpeed: 0.2 + Math.random() * 0.25,
        });
      }
    });

    const allNodes = [...coreNodes, ...ringNodes];

    // Define Network Edges (Architectural Blueprint Lattice)
    const edges = [];
    allNodes.forEach((n1, i) => {
      allNodes.forEach((n2, j) => {
        if (i < j) {
          const distOrdered = Math.hypot(n1.tx - n2.tx, n1.ty - n2.ty, n1.tz - n2.tz);
          // Architectural proximity threshold
          if (distOrdered < 125) {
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

    // Traveling Validation Photons (Warm Burnished Gold & Sovereign Emerald)
    const photons = [];
    for (let p = 0; p < 36; p++) {
      photons.push({
        edgeIdx: Math.floor(Math.random() * Math.max(edges.length, 1)),
        progress: Math.random(),
        speed: 0.4 + Math.random() * 0.5,
        reverse: Math.random() > 0.5,
        isGold: p % 2 === 0, // Alternate between burnished gold and emerald
      });
    }

    const startTime = performance.now();
    let animFrameId = null;

    const render = (now) => {
      try {
        const elapsed = ((now - startTime) / 1000) % DURATION;

        ctx.clearRect(0, 0, width, height);

        const fov = 750;
        const cx = width / 2;
        const cy = height / 2;

        // ---------------------------------------------------------------------
        // LUXURY PORCELAIN BACKGROUND
        // ---------------------------------------------------------------------
        const maxBgRad = Math.max(Math.max(width, height) * 0.75, 120);
        const bgGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, maxBgRad);
        bgGrad.addColorStop(0, '#ffffff');
        bgGrad.addColorStop(0.45, '#fafbfc');
        bgGrad.addColorStop(1, '#f1f5f9');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Architectural drafting crosshairs & subtle coordinate grid
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.04)';
        ctx.lineWidth = 0.75;
        const spacing = 54;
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

        // Precision coordinate tick marks at crosshair junctions
        ctx.fillStyle = 'rgba(71, 85, 105, 0.12)';
        for (let x = spacing; x < width; x += spacing * 2) {
          for (let y = spacing; y < height; y += spacing * 2) {
            ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
          }
        }

        // ---------------------------------------------------------------------
        // TIMELINE INTERPOLATION MATHEMATICS
        // ---------------------------------------------------------------------
        // 1. Grid alignment factor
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
          gridFactor = Math.max(0, 1.0 - t * t);
        }

        // 2. Connectivity factor
        let connectFactor = 0;
        if (elapsed < 2.0) {
          connectFactor = 0;
        } else if (elapsed >= 2.0 && elapsed < 4.0) {
          connectFactor = (elapsed - 2.0) / 2.0;
        } else if (elapsed <= 9.5) {
          connectFactor = 1.0;
        } else {
          connectFactor = Math.max(0, 1.0 - (elapsed - 9.5) / 0.5);
        }

        // 3. Validation light pulse factor
        let pulseFactor = 0;
        if (elapsed < 2.0) {
          pulseFactor = 0;
        } else if (elapsed >= 2.0 && elapsed < 4.0) {
          pulseFactor = (elapsed - 2.0) / 2.0;
        } else if (elapsed >= 4.0 && elapsed < 7.0) {
          pulseFactor = 0.9 + Math.sin((elapsed - 4.0) * Math.PI) * 0.1;
        } else if (elapsed >= 7.0 && elapsed <= 9.4) {
          pulseFactor = 0.85 + Math.sin(elapsed * 2.2) * 0.15;
        } else {
          pulseFactor = Math.max(0, 0.85 * (1.0 - (elapsed - 9.4) / 0.6));
        }

        // Slow, majestic architectural 3D camera rotation
        const rotY = Math.sin(elapsed * 0.18) * 0.08;
        const rotX = -0.15 + Math.cos(elapsed * 0.14) * 0.03;

        // Project 3D nodes to 2D
        const projectedNodes = allNodes.map((node) => {
          const driftX = Math.sin(elapsed * node.driftSpeed + node.driftPhase) * 20;
          const driftY = Math.cos(elapsed * node.driftSpeed * 1.2 + node.driftPhase) * 20;
          const driftZ = Math.sin(elapsed * 0.4 + node.driftPhase) * 14;

          const liveChaosX = node.cx + driftX;
          const liveChaosY = node.cy + driftY;
          const liveChaosZ = node.cz + driftZ;

          const x3d = liveChaosX * (1 - gridFactor) + node.tx * gridFactor;
          const y3d = liveChaosY * (1 - gridFactor) + node.ty * gridFactor;
          const z3d = liveChaosZ * (1 - gridFactor) + node.tz * gridFactor;

          // 3D Rotation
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

        // ---------------------------------------------------------------------
        // SOVEREIGN GEOFENCE CONCENTRIC BOUNDARY RINGS
        // Professional Slate & Sovereign Emerald hairline perimeter rings
        // ---------------------------------------------------------------------
        if (gridFactor > 0.05) {
          const ringAlphas = [0.22, 0.16, 0.11];
          perimeterRings.forEach((rRad, rIdx) => {
            const currentRad = rRad * (0.85 + gridFactor * 0.15);
            const ySquish = 0.58;
            const rx = Math.max(currentRad, 1);
            const ry = Math.max(currentRad * ySquish, 1);

            ctx.save();
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, rotY * 0.5, 0, Math.PI * 2);

            if (gridFactor > 0.85) {
              // Solid hairline sovereign boundary
              ctx.setLineDash([]);
              // Ring 0: Sovereign Emerald | Ring 1 & 2: Institutional Slate
              ctx.strokeStyle = rIdx === 0
                ? `rgba(4, 120, 87, ${ringAlphas[rIdx] * 1.5 * gridFactor})` // Deep Emerald
                : `rgba(51, 65, 85, ${ringAlphas[rIdx] * gridFactor})`;       // Deep Slate
              ctx.lineWidth = rIdx === 0 ? 1.0 : 0.75;
            } else {
              // Establishing perimeter: fine architectural dashed lines
              ctx.setLineDash([4, 6]);
              ctx.strokeStyle = `rgba(51, 65, 85, ${ringAlphas[rIdx] * gridFactor})`;
              ctx.lineWidth = 0.75;
            }
            ctx.stroke();

            // Subtle compass cardinal ticks on outer ring
            if (rIdx === 0 && gridFactor > 0.7) {
              for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
                const tx1 = cx + Math.cos(a) * (rx - 4);
                const ty1 = cy + Math.sin(a) * (ry - 4);
                const tx2 = cx + Math.cos(a) * (rx + 4);
                const ty2 = cy + Math.sin(a) * (ry + 4);
                ctx.setLineDash([]);
                ctx.strokeStyle = `rgba(4, 120, 87, ${0.3 * gridFactor})`;
                ctx.beginPath();
                ctx.moveTo(tx1, ty1);
                ctx.lineTo(tx2, ty2);
                ctx.stroke();
              }
            }

            ctx.restore();
          });
        }

        // ---------------------------------------------------------------------
        // REFINED WARM CHAMPAGNE & SAGE CORE AMBIENT WASH (Sovereign Vault)
        // ---------------------------------------------------------------------
        if (pulseFactor > 0 && elapsed >= 3.0) {
          const coreAlpha = (elapsed >= 7.0 ? 0.22 : ((elapsed - 3.0) / 4.0) * 0.18) * pulseFactor;
          const coreGlowRadius = Math.max(50, 220 + Math.sin(elapsed * 2.2) * 18);

          const coreGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, coreGlowRadius);
          coreGrad.addColorStop(0, `rgba(217, 119, 6, ${coreAlpha * 0.65})`);  // Warm Burnished Gold
          coreGrad.addColorStop(0.35, `rgba(4, 120, 87, ${coreAlpha * 0.35})`); // Deep Forest Emerald
          coreGrad.addColorStop(0.7, `rgba(2, 132, 199, ${coreAlpha * 0.12})`);  // Blueprint Sapphire
          coreGrad.addColorStop(1, 'rgba(217, 119, 6, 0)');

          ctx.fillStyle = coreGrad;
          ctx.beginPath();
          ctx.arc(cx, cy, coreGlowRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        // ---------------------------------------------------------------------
        // 0–2s: COMPLEXITY (Delicate Disconnected Lines in Open Space)
        // ---------------------------------------------------------------------
        if (elapsed < 2.5) {
          const chaosAlpha = elapsed < 2.0 ? 0.32 : 0.32 * (1.0 - (elapsed - 2.0) / 0.5);
          ctx.lineWidth = 0.8;

          projectedNodes.forEach((pn, i) => {
            const shardAngle = pn.id * 1.37 + elapsed * 0.35;
            const shardLen = 18 + (pn.id % 6) * 4;
            const xEnd = pn.x + Math.cos(shardAngle) * shardLen;
            const yEnd = pn.y + Math.sin(shardAngle) * shardLen;

            ctx.strokeStyle = `rgba(51, 65, 85, ${chaosAlpha * pn.alpha})`; // Slate
            ctx.beginPath();
            ctx.moveTo(pn.x, pn.y);
            ctx.lineTo(xEnd, yEnd);
            ctx.stroke();

            // Hair-thin floating architectural tick
            if (pn.id % 5 === 0) {
              ctx.strokeStyle = `rgba(100, 116, 139, ${chaosAlpha * 0.5 * pn.alpha})`;
              ctx.strokeRect(pn.x - 2.5, pn.y - 2.5, 5, 5);
            }
          });
        }

        // ---------------------------------------------------------------------
        // 2–4s: CONNECTIONS & 4–10s: ARCHITECTURAL ORDER LATTICE
        // ---------------------------------------------------------------------
        if (connectFactor > 0) {
          edges.forEach((edge) => {
            const p1 = projectedNodes[edge.source];
            const p2 = projectedNodes[edge.target];
            if (!p1 || !p2) return;

            const baseLineAlpha = (edge.isCore ? 0.28 : 0.14) * connectFactor * Math.min(p1.alpha, p2.alpha);

            // Refined hairline vectors (0.75px)
            ctx.lineWidth = gridFactor > 0.5 ? 0.9 : 0.7;
            ctx.strokeStyle = `rgba(51, 65, 85, ${baseLineAlpha})`; // Deep Slate

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();

            // Fine Warm Gold / Emerald line accent
            if (pulseFactor > 0) {
              const accentAlpha = (edge.isCore ? 0.38 : 0.15) * pulseFactor * connectFactor;
              ctx.lineWidth = 0.75;
              ctx.strokeStyle = edge.isCore
                ? `rgba(217, 119, 6, ${accentAlpha})`  // Warm Burnished Gold
                : `rgba(4, 120, 87, ${accentAlpha * 0.8})`; // Forest Emerald
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          });

          // TRAVELING VALIDATION PHOTONS
          if (pulseFactor > 0) {
            photons.forEach((photon) => {
              photon.progress += photon.speed * 0.014;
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

              const pAlpha = pulseFactor * Math.sin(photon.progress * Math.PI) * Math.min(p1.alpha, p2.alpha);

              // Refined halo (Gold or Emerald)
              ctx.beginPath();
              ctx.arc(px, py, 3.5, 0, Math.PI * 2);
              ctx.fillStyle = photon.isGold
                ? `rgba(217, 119, 6, ${pAlpha * 0.4})`
                : `rgba(4, 120, 87, ${pAlpha * 0.4})`;
              ctx.fill();

              // Sharp photon core
              ctx.beginPath();
              ctx.arc(px, py, 1.2, 0, Math.PI * 2);
              ctx.fillStyle = photon.isGold
                ? `rgba(180, 83, 9, ${pAlpha * 0.95})`
                : `rgba(4, 120, 87, ${pAlpha * 0.95})`;
              ctx.fill();
            });
          }
        }

        // ---------------------------------------------------------------------
        // NODES & VERTICES (Architectural Precision Pins)
        // ---------------------------------------------------------------------
        projectedNodes.forEach((pn) => {
          const radius = pn.isCore ? 2.6 : 1.8;

          if (gridFactor > 0.6) {
            // Ordered Diamond Pin
            ctx.beginPath();
            ctx.arc(pn.x, pn.y, radius, 0, Math.PI * 2);
            ctx.fillStyle = pn.isCore ? '#047857' : '#0f172a'; // Forest Emerald / Deep Obsidian Navy
            ctx.fill();

            if (pulseFactor > 0) {
              ctx.beginPath();
              ctx.arc(pn.x, pn.y, radius + 2, 0, Math.PI * 2);
              ctx.strokeStyle = pn.isCore
                ? `rgba(217, 119, 6, ${0.4 * pulseFactor})`
                : `rgba(51, 65, 85, ${0.25 * pulseFactor})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          } else {
            // Floating points in chaos
            ctx.beginPath();
            ctx.arc(pn.x, pn.y, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(51, 65, 85, ${0.45 * pn.alpha})`;
            ctx.fill();
          }
        });

        // ---------------------------------------------------------------------
        // 7–10s SOVEREIGN ORDER: Sacred Isometric Seal (Negentropy Vault)
        // ---------------------------------------------------------------------
        if (gridFactor > 0.85) {
          ctx.save();
          ctx.translate(cx, cy);

          const corePulse = Math.sin(elapsed * 2.2) * 2;

          // Outer Enclave Diamond (Burnished Gold)
          ctx.rotate(elapsed * 0.03);
          ctx.strokeStyle = `rgba(217, 119, 6, ${0.55 * pulseFactor})`;
          ctx.lineWidth = 1.0;
          ctx.strokeRect(-22 - corePulse, -22 - corePulse, 44 + corePulse * 2, 44 + corePulse * 2);

          // Inner Governance Diamond (Forest Emerald)
          ctx.rotate(Math.PI / 4);
          ctx.strokeStyle = `rgba(4, 120, 87, ${0.45 * pulseFactor})`;
          ctx.lineWidth = 0.8;
          ctx.strokeRect(-16, -16, 32, 32);

          // Center Core Pin
          ctx.beginPath();
          ctx.arc(0, 0, 3, 0, Math.PI * 2);
          ctx.fillStyle = '#b45309';
          ctx.fill();

          ctx.restore();
        }
      } catch (err) {
        // Safe frame execution
      }

      animFrameId = requestAnimationFrame(render);
    };

    animFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', updateSize);
      if (animFrameId) cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden select-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Delicate gradient fade into next section */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#f8fafc] via-[#f8fafc]/60 to-transparent pointer-events-none" />
    </div>
  );
}
