import React, { useRef, useEffect } from 'react';

const DURATION = 10.0; // 10.0s continuous governance cycle

export default function HeroBackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 1400;
    let height = 750;
    let dpr = 1;

    // Node & Edge data structures (recalculated dynamically on resize for full-screen breadth)
    let allNodes = [];
    let edges = [];
    let photons = [];

    const buildFullWidthGeometry = (w, h) => {
      const halfW = w * 0.48;
      const halfH = h * 0.46;

      const nodes = [];

      // 1. Central Sovereign Citadel (16 core vault points)
      const coreR = Math.min(w, h) * 0.15;
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2;
        const layer = (i % 2 === 0) ? 1.0 : 0.65;
        nodes.push({
          id: i,
          isCore: true,
          tx: Math.cos(angle) * coreR * layer,
          ty: Math.sin(angle) * (coreR * 0.72) * layer,
          tz: (i % 3 - 1) * 35,
          cx: (Math.random() - 0.5) * (w * 0.5),
          cy: (Math.random() - 0.5) * (h * 0.5),
          cz: (Math.random() - 0.5) * 200,
          driftPhase: Math.random() * Math.PI * 2,
          driftSpeed: 0.35 + Math.random() * 0.3,
        });
      }

      // 2. Wide Regional Enterprise Wings (Left Flank, Right Flank, Upper & Lower Arcs)
      // Generates 76 nodes distributed across the FULL width and height
      const wingCount = 76;
      for (let i = 0; i < wingCount; i++) {
        // Distribute systematically across 4 wide quadrants
        const quad = i % 4;
        let normX, normY;

        if (quad === 0) {
          // Left Enterprise Wing (Far Left to Mid-Left)
          normX = -0.15 - Math.random() * 0.82; // -0.15 to -0.97
          normY = (Math.random() - 0.5) * 1.8;  // -0.9 to +0.9
        } else if (quad === 1) {
          // Right Enterprise Wing (Mid-Right to Far Right)
          normX = 0.15 + Math.random() * 0.82;  // +0.15 to +0.97
          normY = (Math.random() - 0.5) * 1.8;
        } else if (quad === 2) {
          // Upper Boundary Arc
          normX = (Math.random() - 0.5) * 1.9;
          normY = -0.45 - Math.random() * 0.5;  // -0.45 to -0.95
        } else {
          // Lower Boundary Arc
          normX = (Math.random() - 0.5) * 1.9;
          normY = 0.45 + Math.random() * 0.5;   // +0.45 to +0.95
        }

        const tx = normX * halfW;
        const ty = normY * halfH;
        const tz = (normX * normX + normY * normY) * -50;

        nodes.push({
          id: nodes.length,
          isCore: false,
          tx,
          ty,
          tz,
          cx: (Math.random() - 0.5) * (w * 1.05),
          cy: (Math.random() - 0.5) * (h * 1.05),
          cz: (Math.random() - 0.5) * 300,
          driftPhase: Math.random() * Math.PI * 2,
          driftSpeed: 0.2 + Math.random() * 0.25,
        });
      }

      allNodes = nodes;

      // Build Edges spanning wide distances
      const newEdges = [];
      const edgeThreshold = Math.max(w * 0.14, 160);

      nodes.forEach((n1, i) => {
        nodes.forEach((n2, j) => {
          if (i < j) {
            const dist = Math.hypot(n1.tx - n2.tx, n1.ty - n2.ty, n1.tz - n2.tz);
            if (dist < edgeThreshold) {
              newEdges.push({
                source: i,
                target: j,
                dist,
                isCore: n1.isCore && n2.isCore,
              });
            }
          }
        });
      });
      edges = newEdges;

      // Traveling Photons (Fine Gold & Emerald Validation Light)
      const newPhotons = [];
      for (let p = 0; p < 56; p++) {
        newPhotons.push({
          edgeIdx: Math.floor(Math.random() * Math.max(edges.length, 1)),
          progress: Math.random(),
          speed: 0.35 + Math.random() * 0.55,
          reverse: Math.random() > 0.5,
          isGold: p % 2 === 0,
        });
      }
      photons = newPhotons;
    };

    const updateSize = () => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || window.innerWidth || 1400;
      const h = parent?.clientHeight || window.innerHeight || 750;
      dpr = window.devicePixelRatio || 1;

      width = w;
      height = h;

      canvas.width = Math.max(w * dpr, 320);
      canvas.height = Math.max(h * dpr, 320);
      ctx.scale(dpr, dpr);

      buildFullWidthGeometry(w, h);
    };

    updateSize();
    window.addEventListener('resize', updateSize);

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
        const maxBgRad = Math.max(width, height) * 0.8;
        const bgGrad = ctx.createRadialGradient(cx, cy, 30, cx, cy, maxBgRad);
        bgGrad.addColorStop(0, '#ffffff');
        bgGrad.addColorStop(0.4, '#fafbfc');
        bgGrad.addColorStop(1, '#f1f5f9');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, width, height);

        // Full-width architectural coordinate grid lines
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.04)';
        ctx.lineWidth = 0.75;
        const spacing = 52;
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

        // Subtle 3D camera rotation for depth
        const rotY = Math.sin(elapsed * 0.16) * 0.08;
        const rotX = -0.14 + Math.cos(elapsed * 0.12) * 0.03;

        // Project all nodes from 3D to 2D
        const projectedNodes = allNodes.map((node) => {
          const driftX = Math.sin(elapsed * node.driftSpeed + node.driftPhase) * 22;
          const driftY = Math.cos(elapsed * node.driftSpeed * 1.2 + node.driftPhase) * 22;
          const driftZ = Math.sin(elapsed * 0.4 + node.driftPhase) * 14;

          const liveChaosX = node.cx + driftX;
          const liveChaosY = node.cy + driftY;
          const liveChaosZ = node.cz + driftZ;

          const x3d = liveChaosX * (1 - gridFactor) + node.tx * gridFactor;
          const y3d = liveChaosY * (1 - gridFactor) + node.ty * gridFactor;
          const z3d = liveChaosZ * (1 - gridFactor) + node.tz * gridFactor;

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
        // FULL-WIDTH CONCENTRIC GEOFENCE RINGS (Sovereign Boundaries)
        // Stretches across the wide viewport
        // ---------------------------------------------------------------------
        if (gridFactor > 0.05) {
          const ringRadii = [
            Math.min(width, height) * 0.28,
            Math.min(width * 0.42, height * 0.62),
            Math.max(width * 0.48, 620)
          ];
          const ringAlphas = [0.22, 0.16, 0.10];
          const ySquish = 0.58;

          ringRadii.forEach((rRad, rIdx) => {
            const currentRad = rRad * (0.88 + gridFactor * 0.12);
            const rx = Math.max(currentRad, 1);
            const ry = Math.max(currentRad * ySquish, 1);

            ctx.save();
            ctx.beginPath();
            ctx.ellipse(cx, cy, rx, ry, rotY * 0.5, 0, Math.PI * 2);

            if (gridFactor > 0.85) {
              ctx.setLineDash([]);
              ctx.strokeStyle = rIdx === 0
                ? `rgba(4, 120, 87, ${ringAlphas[rIdx] * 1.5 * gridFactor})` // Deep Emerald
                : `rgba(51, 65, 85, ${ringAlphas[rIdx] * gridFactor})`;       // Deep Slate
              ctx.lineWidth = rIdx === 0 ? 1.1 : 0.75;
            } else {
              ctx.setLineDash([6, 8]);
              ctx.strokeStyle = `rgba(51, 65, 85, ${ringAlphas[rIdx] * gridFactor})`;
              ctx.lineWidth = 0.75;
            }
            ctx.stroke();

            // Precision compass cardinal ticks on perimeter ring
            if (rIdx === 0 && gridFactor > 0.7) {
              for (let a = 0; a < Math.PI * 2; a += Math.PI / 6) {
                const tx1 = cx + Math.cos(a) * (rx - 5);
                const ty1 = cy + Math.sin(a) * (ry - 5);
                const tx2 = cx + Math.cos(a) * (rx + 5);
                const ty2 = cy + Math.sin(a) * (ry + 5);
                ctx.setLineDash([]);
                ctx.strokeStyle = `rgba(4, 120, 87, ${0.28 * gridFactor})`;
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
        // REFINED WARM CHAMPAGNE & EMERALD CORE AMBIENT WASH
        // ---------------------------------------------------------------------
        if (pulseFactor > 0 && elapsed >= 3.0) {
          const coreAlpha = (elapsed >= 7.0 ? 0.20 : ((elapsed - 3.0) / 4.0) * 0.16) * pulseFactor;
          const coreGlowRadius = Math.max(60, Math.min(width, height) * 0.32 + Math.sin(elapsed * 2.2) * 18);

          const coreGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, coreGlowRadius);
          coreGrad.addColorStop(0, `rgba(217, 119, 6, ${coreAlpha * 0.65})`);
          coreGrad.addColorStop(0.35, `rgba(4, 120, 87, ${coreAlpha * 0.35})`);
          coreGrad.addColorStop(0.7, `rgba(2, 132, 199, ${coreAlpha * 0.12})`);
          coreGrad.addColorStop(1, 'rgba(217, 119, 6, 0)');

          ctx.fillStyle = coreGrad;
          ctx.beginPath();
          ctx.arc(cx, cy, coreGlowRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        // ---------------------------------------------------------------------
        // 0–2s: COMPLEXITY (Full-width floating disconnected lines)
        // ---------------------------------------------------------------------
        if (elapsed < 2.5) {
          const chaosAlpha = elapsed < 2.0 ? 0.32 : 0.32 * (1.0 - (elapsed - 2.0) / 0.5);
          ctx.lineWidth = 0.8;

          projectedNodes.forEach((pn, i) => {
            const shardAngle = pn.id * 1.37 + elapsed * 0.35;
            const shardLen = 22 + (pn.id % 7) * 4;
            const xEnd = pn.x + Math.cos(shardAngle) * shardLen;
            const yEnd = pn.y + Math.sin(shardAngle) * shardLen;

            ctx.strokeStyle = `rgba(51, 65, 85, ${chaosAlpha * pn.alpha})`;
            ctx.beginPath();
            ctx.moveTo(pn.x, pn.y);
            ctx.lineTo(xEnd, yEnd);
            ctx.stroke();

            if (pn.id % 5 === 0) {
              ctx.strokeStyle = `rgba(100, 116, 139, ${chaosAlpha * 0.5 * pn.alpha})`;
              ctx.strokeRect(pn.x - 2.5, pn.y - 2.5, 5, 5);
            }
          });
        }

        // ---------------------------------------------------------------------
        // 2–4s: CONNECTIONS & 4–10s: ARCHITECTURAL LATTICE (Spanning Full Width)
        // ---------------------------------------------------------------------
        if (connectFactor > 0) {
          edges.forEach((edge) => {
            const p1 = projectedNodes[edge.source];
            const p2 = projectedNodes[edge.target];
            if (!p1 || !p2) return;

            const baseLineAlpha = (edge.isCore ? 0.28 : 0.14) * connectFactor * Math.min(p1.alpha, p2.alpha);

            ctx.lineWidth = gridFactor > 0.5 ? 0.9 : 0.7;
            ctx.strokeStyle = `rgba(51, 65, 85, ${baseLineAlpha})`;

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();

            // Fine Warm Gold / Emerald line accent
            if (pulseFactor > 0) {
              const accentAlpha = (edge.isCore ? 0.38 : 0.15) * pulseFactor * connectFactor;
              ctx.lineWidth = 0.75;
              ctx.strokeStyle = edge.isCore
                ? `rgba(217, 119, 6, ${accentAlpha})`
                : `rgba(4, 120, 87, ${accentAlpha * 0.8})`;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          });

          // TRAVELING VALIDATION PHOTONS ACROSS THE ENTIRE WIDTH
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

              ctx.beginPath();
              ctx.arc(px, py, 3.5, 0, Math.PI * 2);
              ctx.fillStyle = photon.isGold
                ? `rgba(217, 119, 6, ${pAlpha * 0.45})`
                : `rgba(4, 120, 87, ${pAlpha * 0.45})`;
              ctx.fill();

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
        // NODES & VERTICES (Spanning full left-to-right breadth)
        // ---------------------------------------------------------------------
        projectedNodes.forEach((pn) => {
          const radius = pn.isCore ? 2.6 : 1.8;

          if (gridFactor > 0.6) {
            ctx.beginPath();
            ctx.arc(pn.x, pn.y, radius, 0, Math.PI * 2);
            ctx.fillStyle = pn.isCore ? '#047857' : '#0f172a';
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
            ctx.beginPath();
            ctx.arc(pn.x, pn.y, radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(51, 65, 85, ${0.45 * pn.alpha})`;
            ctx.fill();
          }
        });

        // ---------------------------------------------------------------------
        // 7–10s SOVEREIGN ORDER: Central Geometric Vault Seal
        // ---------------------------------------------------------------------
        if (gridFactor > 0.85) {
          ctx.save();
          ctx.translate(cx, cy);

          const corePulse = Math.sin(elapsed * 2.2) * 2;

          ctx.rotate(elapsed * 0.03);
          ctx.strokeStyle = `rgba(217, 119, 6, ${0.55 * pulseFactor})`;
          ctx.lineWidth = 1.0;
          ctx.strokeRect(-22 - corePulse, -22 - corePulse, 44 + corePulse * 2, 44 + corePulse * 2);

          ctx.rotate(Math.PI / 4);
          ctx.strokeStyle = `rgba(4, 120, 87, ${0.45 * pulseFactor})`;
          ctx.lineWidth = 0.8;
          ctx.strokeRect(-16, -16, 32, 32);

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
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#f8fafc] via-[#f8fafc]/60 to-transparent pointer-events-none" />
    </div>
  );
}
