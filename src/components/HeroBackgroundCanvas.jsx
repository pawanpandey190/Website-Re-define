import React, { useRef, useEffect } from 'react';

const DURATION = 10.0; // 10.0s storyboard loop

export default function HeroBackgroundCanvas() {
  const canvasRef = useRef(null);
  const animFrameId = useRef(null);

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
    // 3D Mathematical Lattice Definition
    // -------------------------------------------------------------------------
    // Generate structured points for an architectural crystalline lattice:
    // A central core geometric structure + concentric isometric grid layers
    const nodes = [];
    const nodeCount = 76;

    // 1. Core Polyhedron Points (16 points)
    const coreRadius = 110;
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const zLayer = (i % 4 - 1.5) * 55;
      nodes.push({
        id: i,
        isCore: true,
        // Target ordered grid position in 3D
        tx: Math.cos(angle) * coreRadius * (1 - Math.abs(zLayer) / 220),
        ty: Math.sin(angle) * coreRadius * (1 - Math.abs(zLayer) / 220),
        tz: zLayer,
        // Initial chaotic floating position in 3D
        cx: (Math.random() - 0.5) * 650,
        cy: (Math.random() - 0.5) * 480,
        cz: (Math.random() - 0.5) * 320,
        driftPhase: Math.random() * Math.PI * 2,
        driftSpeed: 0.35 + Math.random() * 0.45,
      });
    }

    // 2. Outer Architectural Grid Points (60 points)
    // Symmetrical diamond / isometric coordinate lattice
    const cols = 10;
    const rows = 6;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (nodes.length >= nodeCount) break;
        const normX = (c / (cols - 1) - 0.5) * 2; // -1 to 1
        const normY = (r / (rows - 1) - 0.5) * 2; // -1 to 1

        // Architectural isometric plane coordinates
        const tx = normX * 460;
        const ty = normY * 290 + normX * 50;
        const tz = (normX * normX + normY * normY) * -70 + 20;

        nodes.push({
          id: nodes.length,
          isCore: false,
          tx,
          ty,
          tz,
          cx: (Math.random() - 0.5) * 850,
          cy: (Math.random() - 0.5) * 600,
          cz: (Math.random() - 0.5) * 400,
          driftPhase: Math.random() * Math.PI * 2,
          driftSpeed: 0.25 + Math.random() * 0.35,
        });
      }
    }

    // Define Network Edges (Proximity & Grid adjacency)
    const edges = [];
    nodes.forEach((n1, i) => {
      nodes.forEach((n2, j) => {
        if (i < j) {
          const distOrdered = Math.hypot(n1.tx - n2.tx, n1.ty - n2.ty, n1.tz - n2.tz);
          // Connect if close in the architectural grid (creating clean geometric diamond meshes)
          if (distOrdered < 145) {
            edges.push({
              source: i,
              target: j,
              dist: distOrdered,
              isCoreEdge: n1.isCore && n2.isCore,
            });
          }
        }
      });
    });

    // Traveling Photons (fine orange light pulses)
    const photons = [];
    for (let p = 0; p < 48; p++) {
      photons.push({
        edgeIdx: Math.floor(Math.random() * edges.length),
        progress: Math.random(),
        speed: 0.45 + Math.random() * 0.7,
        reverse: Math.random() > 0.5,
      });
    }

    // -------------------------------------------------------------------------
    // Animation Rendering Loop (10.0-second storyboard)
    // -------------------------------------------------------------------------
    const startTime = performance.now();

    const render = (now) => {
      const elapsed = ((now - startTime) / 1000) % DURATION;

      ctx.clearRect(0, 0, width, height);

      const fov = 750;
      const cx = width / 2;
      const cy = height / 2;

      // -----------------------------------------------------------------------
      // Background: Deep Obsidian with Subtle Slate & Amber Ambient Halos
      // -----------------------------------------------------------------------
      const bgGrad = ctx.createRadialGradient(cx, cy, 30, cx, cy, Math.max(width, height) * 0.75);
      bgGrad.addColorStop(0, '#0c1322');
      bgGrad.addColorStop(0.4, '#070a14');
      bgGrad.addColorStop(1, '#03050a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Fine architectural coordinate dots across background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      const spacing = 44;
      for (let x = 0; x < width; x += spacing) {
        for (let y = 0; y < height; y += spacing) {
          ctx.fillRect(x - 0.5, y - 0.5, 1, 1);
        }
      }

      // -----------------------------------------------------------------------
      // STORYBOARD INTERPOLATION PHASES
      // 1. 0–2s: Complexity (Thin disconnected floating lines, subtle unpredictable drift)
      // 2. 2–4s: Connections (Structures connect, fine orange light begins traveling)
      // 3. 4–7s: Transformation (Aligning into architectural grid, balanced equilibrium)
      // 4. 7–10s: Order (Interconnected geometric structure, subtle orange core glow)
      // -----------------------------------------------------------------------

      // Alignment Factor: 0 at 0-4s, smoothly transitions 0 -> 1 between 4s and 7s, stays 1 at 7-9.5s, blends back smoothly 9.5-10s
      let gridFactor = 0;
      if (elapsed < 4.0) {
        gridFactor = 0;
      } else if (elapsed >= 4.0 && elapsed < 7.0) {
        // Smooth Hermite curve
        const t = (elapsed - 4.0) / 3.0;
        gridFactor = t * t * (3 - 2 * t);
      } else if (elapsed >= 7.0 && elapsed <= 9.3) {
        gridFactor = 1.0;
      } else {
        // Seamless loop back to chaos
        const t = (elapsed - 9.3) / 0.7;
        gridFactor = 1.0 - t * t;
      }

      // Connectivity Factor: 0 at 0-2s, 0 -> 1 between 2s and 4s, 1 afterwards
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

      // Orange Light & Core Glow Factor:
      let orangeGlowFactor = 0;
      if (elapsed < 2.0) {
        orangeGlowFactor = 0;
      } else if (elapsed >= 2.0 && elapsed < 4.0) {
        orangeGlowFactor = (elapsed - 2.0) / 2.0;
      } else if (elapsed >= 4.0 && elapsed < 7.0) {
        orangeGlowFactor = 0.9 + Math.sin((elapsed - 4.0) * Math.PI) * 0.1;
      } else if (elapsed >= 7.0 && elapsed <= 9.4) {
        // 7-10s: subtle breathing orange core glow
        orangeGlowFactor = 0.85 + Math.sin(elapsed * 2.5) * 0.15;
      } else {
        orangeGlowFactor = 0.85 * (1.0 - (elapsed - 9.4) / 0.6);
      }

      // Very subtle slow 3D rotation around Y and X for cinematic depth
      const rotY = Math.sin(elapsed * 0.22) * 0.14;
      const rotX = Math.cos(elapsed * 0.18) * 0.08 - 0.04;

      // Calculate current 3D positions for all nodes
      const projectedNodes = nodes.map((node) => {
        // Unpredictable drift during chaos
        const driftX = Math.sin(elapsed * node.driftSpeed + node.driftPhase) * 26;
        const driftY = Math.cos(elapsed * node.driftSpeed * 1.2 + node.driftPhase) * 26;
        const driftZ = Math.sin(elapsed * 0.4 + node.driftPhase) * 18;

        const liveChaosX = node.cx + driftX;
        const liveChaosY = node.cy + driftY;
        const liveChaosZ = node.cz + driftZ;

        // Interpolate between chaos and target ordered grid
        const x3d = liveChaosX * (1 - gridFactor) + node.tx * gridFactor;
        const y3d = liveChaosY * (1 - gridFactor) + node.ty * gridFactor;
        const z3d = liveChaosZ * (1 - gridFactor) + node.tz * gridFactor;

        // Apply 3D rotation
        // Around Y
        const x1 = x3d * Math.cos(rotY) + z3d * Math.sin(rotY);
        const y1 = y3d;
        const z1 = -x3d * Math.sin(rotY) + z3d * Math.cos(rotY);

        // Around X
        const x2 = x1;
        const y2 = y1 * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = y1 * Math.sin(rotX) + z1 * Math.cos(rotX);

        // Perspective 2D projection
        const pScale = fov / (fov + z2 + 200);
        const x2d = cx + x2 * pScale;
        const y2d = cy + y2 * pScale;

        return {
          id: node.id,
          x: x2d,
          y: y2d,
          z: z2,
          scale: pScale,
          isCore: node.isCore,
          alpha: Math.max(0.2, Math.min(1.0, (z2 + 300) / 600)),
        };
      });

      // -----------------------------------------------------------------------
      // 7–10s: SUBTLE ORANGE CORE GLOW
      // -----------------------------------------------------------------------
      if (orangeGlowFactor > 0 && elapsed >= 3.2) {
        const coreAlpha = (elapsed >= 7.0 ? 0.38 : ((elapsed - 3.2) / 3.8) * 0.32) * orangeGlowFactor;
        const coreGlowRadius = 290 + Math.sin(elapsed * 2.5) * 30;

        const coreGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, coreGlowRadius);
        coreGrad.addColorStop(0, `rgba(249, 115, 22, ${coreAlpha * 1.1})`);
        coreGrad.addColorStop(0.3, `rgba(234, 88, 12, ${coreAlpha * 0.55})`);
        coreGrad.addColorStop(0.65, `rgba(249, 115, 22, ${coreAlpha * 0.15})`);
        coreGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');

        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, coreGlowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // -----------------------------------------------------------------------
      // PHASE 1 (0–2s): THIN DISCONNECTED LINES & FLOATING SHARDS
      // -----------------------------------------------------------------------
      if (elapsed < 2.5) {
        const chaosLineAlpha = elapsed < 2.0 ? 0.42 : 0.42 * (1.0 - (elapsed - 2.0) / 0.5);
        ctx.lineWidth = 1.0;

        projectedNodes.forEach((pn, i) => {
          const shardAngle = pn.id * 1.37 + elapsed * 0.45;
          const shardLength = 22 + (pn.id % 7) * 5;
          const xEnd = pn.x + Math.cos(shardAngle) * shardLength;
          const yEnd = pn.y + Math.sin(shardAngle) * shardLength;

          // Thin, delicate disconnected line
          ctx.strokeStyle = `rgba(226, 232, 240, ${chaosLineAlpha * pn.alpha})`;
          ctx.beginPath();
          ctx.moveTo(pn.x, pn.y);
          ctx.lineTo(xEnd, yEnd);
          ctx.stroke();

          // Subtle floating geometric shard
          if (pn.id % 4 === 0) {
            ctx.strokeStyle = `rgba(148, 163, 184, ${chaosLineAlpha * 0.7 * pn.alpha})`;
            ctx.strokeRect(pn.x - 3.5, pn.y - 3.5, 7, 7);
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

          const baseLineAlpha = (edge.isCoreEdge ? 0.42 : 0.24) * connectFactor * Math.min(p1.alpha, p2.alpha);
          
          // Refined delicate line width
          ctx.lineWidth = gridFactor > 0.5 ? 1.1 : 0.8;
          ctx.strokeStyle = `rgba(226, 232, 240, ${baseLineAlpha})`;

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.stroke();

          // Fine orange light travels through the network
          if (orangeGlowFactor > 0) {
            const orangeLineAlpha = (edge.isCoreEdge ? 0.48 : 0.22) * orangeGlowFactor * connectFactor;
            ctx.lineWidth = 0.8;
            ctx.strokeStyle = `rgba(249, 115, 22, ${orangeLineAlpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });

        // ---------------------------------------------------------------------
        // FINE ORANGE LIGHT PACKETS / PHOTONS TRAVELING THROUGH NETWORK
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

            // Subtle warm halo
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(249, 115, 22, ${pAlpha * 0.55})`;
            ctx.fill();

            // Core photon point
            ctx.beginPath();
            ctx.arc(px, py, 1.6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 237, 213, ${pAlpha * 0.98})`;
            ctx.fill();
          });
        }
      }

      // -----------------------------------------------------------------------
      // DRAW NODES / VERTICES (Ultra-fine, high precision)
      // -----------------------------------------------------------------------
      projectedNodes.forEach((pn) => {
        const radius = pn.isCore ? 3.0 : 2.0;
        
        // When grid order is established, diamond vertex markers
        if (gridFactor > 0.6) {
          ctx.beginPath();
          ctx.arc(pn.x, pn.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();

          // Subtle orange aura on vertices
          if (orangeGlowFactor > 0) {
            ctx.beginPath();
            ctx.arc(pn.x, pn.y, radius + 2.5, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(249, 115, 22, ${0.5 * orangeGlowFactor})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        } else {
          // Floating delicate points
          ctx.beginPath();
          ctx.arc(pn.x, pn.y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(226, 232, 240, ${0.6 * pn.alpha})`;
          ctx.fill();
        }
      });

      // -----------------------------------------------------------------------
      // 7–10s ORDER: Symmetrical Core Geometric Lock
      // -----------------------------------------------------------------------
      if (gridFactor > 0.85) {
        ctx.save();
        ctx.translate(cx, cy);
        
        const corePulse = Math.sin(elapsed * 2.2) * 2.5;
        
        // Inner diamond 1
        ctx.rotate(elapsed * 0.04);
        ctx.strokeStyle = `rgba(249, 115, 22, ${0.65 * orangeGlowFactor})`;
        ctx.lineWidth = 1.2;
        ctx.strokeRect(-26 - corePulse, -26 - corePulse, 52 + corePulse * 2, 52 + corePulse * 2);

        // Inner diamond 2
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.45 * orangeGlowFactor})`;
        ctx.lineWidth = 0.9;
        ctx.strokeRect(-19, -19, 38, 38);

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
      {/* Subtle bottom fade to blend smoothly into the next page sections */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#050811] via-[#050811]/60 to-transparent pointer-events-none" />
    </div>
  );
}
