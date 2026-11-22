import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, ShieldCheck, Sparkles, Network, Grid3X3, Layers } from 'lucide-react';

const TOTAL_DURATION = 10; // 10 seconds storyboard loop

const PHASES = [
  { id: 'complexity', label: '01. Complexity', range: [0, 2], time: '0–2s', title: 'Complexity Without Clarity', desc: 'Thin disconnected lines and geometric structures float unpredictably in an uncoordinated space.', feeling: 'Complexity without clarity' },
  { id: 'connections', label: '02. Connections', range: [2, 4], time: '2–4s', title: 'Intelligence & Connectivity', desc: 'Disconnected structures reach out and connect. Fine orange light pulses race through the emerging network.', feeling: 'Intelligence and connectivity' },
  { id: 'transformation', label: '03. Transformation', range: [4, 7], time: '4–7s', title: 'Governance & Control', desc: 'Fragmented chaos transforms into a precise architectural grid. Lines align into perfect equilibrium.', feeling: 'Governance and control' },
  { id: 'order', label: '04. Sovereign Order', range: [7, 10], time: '7–10s', title: 'Negentropy Achieved', desc: 'A beautiful, interconnected geometric structure forms with a subtle orange glow pulsing through its core.', feeling: 'Harmonious enterprise order' }
];

export default function HeroStoryboardCanvas({ onBriefingClick }) {
  const canvasRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const animFrameId = useRef(null);
  const startTimeRef = useRef(null);
  const pausedTimeRef = useRef(0);

  // Geometric Nodes & Mesh Definition
  const nodesRef = useRef([]);
  const edgesRef = useRef([]);
  const photonsRef = useRef([]);

  // Initialize the mathematical coordinate systems
  useEffect(() => {
    const nodeCount = 48;
    const nodes = [];

    // Calculate grid targets (Isometric architectural grid & concentric diamond lattice)
    // 4 concentric layers or a 3D isometric crystalline polyhedron
    const gridCols = 8;
    const gridRows = 6;
    let idx = 0;

    for (let r = 0; r < gridRows; r++) {
      for (let c = 0; c < gridCols; c++) {
        // Architectural Grid Coordinates (Normalized -1 to 1)
        const targetX = ((c / (gridCols - 1)) - 0.5) * 1.5;
        const targetY = ((r / (gridRows - 1)) - 0.5) * 1.0;

        // Symmetric diamond / crystalline displacement for aesthetic elegance
        const distFromCenter = Math.hypot(targetX, targetY);
        const crystallineX = targetX * (0.85 + Math.cos(r * 0.8) * 0.15);
        const crystallineY = targetY * (0.85 + Math.sin(c * 0.8) * 0.15);

        // Initial Chaotic Coordinates (Brownian floating positions)
        const angle = Math.random() * Math.PI * 2;
        const radius = 0.2 + Math.random() * 0.75;
        const chaosX = Math.cos(angle) * radius + (Math.random() - 0.5) * 0.3;
        const chaosY = Math.sin(angle) * radius + (Math.random() - 0.5) * 0.3;

        nodes.push({
          id: idx++,
          row: r,
          col: c,
          // Chaos floating position & velocity
          chaosX,
          chaosY,
          driftPhaseX: Math.random() * Math.PI * 2,
          driftPhaseY: Math.random() * Math.PI * 2,
          driftSpeedX: 0.4 + Math.random() * 0.6,
          driftSpeedY: 0.4 + Math.random() * 0.6,
          // Target ordered grid position
          targetX: crystallineX,
          targetY: crystallineY,
          // Live rendering coordinates
          currentX: chaosX,
          currentY: chaosY,
        });
      }
    }
    nodesRef.current = nodes;

    // Build Architectural Grid Edges (Connections in the grid)
    const edges = [];
    nodes.forEach((n1, i) => {
      nodes.forEach((n2, j) => {
        if (i < j) {
          // Horizontal & Vertical neighbors in grid
          const isHorizontal = n1.row === n2.row && Math.abs(n1.col - n2.col) === 1;
          const isVertical = n1.col === n2.col && Math.abs(n1.row - n2.row) === 1;
          const isDiagonal = Math.abs(n1.row - n2.row) === 1 && Math.abs(n1.col - n2.col) === 1 && (n1.row + n1.col) % 2 === 0;

          if (isHorizontal || isVertical || isDiagonal) {
            edges.push({
              source: i,
              target: j,
              isHorizontal,
              isVertical,
              isDiagonal,
              length: Math.hypot(n1.targetX - n2.targetX, n1.targetY - n2.targetY),
            });
          }
        }
      });
    });
    edgesRef.current = edges;

    // Photons (fine orange light pulses traveling through the network)
    const photons = [];
    for (let p = 0; p < 36; p++) {
      photons.push({
        edgeIndex: Math.floor(Math.random() * edges.length),
        progress: Math.random(),
        speed: 0.3 + Math.random() * 0.5,
        reverse: Math.random() > 0.5,
        size: Math.random() * 1.5 + 1.5,
      });
    }
    photonsRef.current = photons;
  }, []);

  // Determine active phase based on current time
  const currentPhase = PHASES.find(p => currentTime >= p.range[0] && currentTime < p.range[1]) || PHASES[3];

  // Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight || 520);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight || 520;
    };
    window.addEventListener('resize', handleResize);

    const render = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;

      let elapsed = 0;
      if (isPlaying) {
        elapsed = ((timestamp - startTimeRef.current) / 1000 + pausedTimeRef.current) % TOTAL_DURATION;
        setCurrentTime(elapsed);
      } else {
        elapsed = pausedTimeRef.current;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width * 0.44, height * 0.44);

      // ----------------------------------------------------
      // BACKGROUND: Dark Cinematic Environment with Deep Rim Glow
      // ----------------------------------------------------
      const bgGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, width * 0.6);
      bgGrad.addColorStop(0, '#0a0f1d');
      bgGrad.addColorStop(0.5, '#060913');
      bgGrad.addColorStop(1, '#03050a');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric grid texture
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.02)';
      ctx.lineWidth = 1;
      const gridSize = 36;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // ----------------------------------------------------
      // STORYBOARD INTERPOLATION MATH
      // 0–2s: Complexity (pure chaos drift)
      // 2–4s: Connections (proximity threads emerge, orange light begins)
      // 4–7s: Transformation (interpolate chaos -> architectural grid)
      // 7–10s: Order (locked grid with pulsing orange core glow)
      // ----------------------------------------------------

      // Calculate transformation interpolation factor (t)
      // 0 at 0-4s, ramps from 0 to 1 between 4s and 7s, stays 1 from 7-10s
      let gridAlignmentFactor = 0;
      if (elapsed < 4.0) {
        gridAlignmentFactor = 0;
      } else if (elapsed >= 4.0 && elapsed <= 7.0) {
        // Smoothstep easing from 4s to 7s
        const rawT = (elapsed - 4.0) / 3.0;
        gridAlignmentFactor = rawT * rawT * (3 - 2 * rawT); // Smoothstep curve
      } else {
        gridAlignmentFactor = 1.0;
      }

      // Connectivity factor: 0 at 0-2s, ramps from 0 to 1 between 2s and 4s, stays 1 after
      let connectivityFactor = 0;
      if (elapsed < 2.0) {
        connectivityFactor = 0;
      } else if (elapsed >= 2.0 && elapsed <= 4.0) {
        connectivityFactor = (elapsed - 2.0) / 2.0;
      } else {
        connectivityFactor = 1.0;
      }

      // Orange glow & photon intensity factor
      let orangeLightFactor = 0;
      if (elapsed < 2.0) {
        orangeLightFactor = 0;
      } else if (elapsed >= 2.0 && elapsed <= 4.0) {
        orangeLightFactor = (elapsed - 2.0) / 2.0;
      } else if (elapsed > 4.0 && elapsed <= 7.0) {
        orangeLightFactor = 0.8 + Math.sin((elapsed - 4.0) * Math.PI) * 0.2;
      } else {
        // In Order phase: breathing subtle core pulse
        orangeLightFactor = 0.75 + Math.sin(elapsed * 2.5) * 0.25;
      }

      // ----------------------------------------------------
      // UPDATE & INTERPOLATE NODES
      // ----------------------------------------------------
      const nodes = nodesRef.current;
      nodes.forEach((node) => {
        // Brownian unpredictable subtle drift
        const driftX = Math.sin(elapsed * node.driftSpeedX + node.driftPhaseX) * 0.08;
        const driftY = Math.cos(elapsed * node.driftSpeedY + node.driftPhaseY) * 0.08;

        const currentChaosX = node.chaosX + driftX;
        const currentChaosY = node.chaosY + driftY;

        // Smoothly blend between chaos and ordered grid target
        node.currentX = currentChaosX * (1 - gridAlignmentFactor) + node.targetX * gridAlignmentFactor;
        node.currentY = currentChaosY * (1 - gridAlignmentFactor) + node.targetY * gridAlignmentFactor;
      });

      // ----------------------------------------------------
      // 7-10s ORDER: SUBTLE ORANGE CORE GLOW
      // ----------------------------------------------------
      if (elapsed >= 4.0) {
        const coreAlpha = elapsed >= 7.0 
          ? 0.28 + Math.sin(elapsed * 2.5) * 0.12 
          : ((elapsed - 4.0) / 3.0) * 0.2;

        const coreRadius = scale * (0.6 + Math.sin(elapsed * 2) * 0.05);

        const coreGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, coreRadius);
        coreGrad.addColorStop(0, `rgba(249, 115, 22, ${coreAlpha * 1.3})`);
        coreGrad.addColorStop(0.35, `rgba(234, 88, 12, ${coreAlpha * 0.7})`);
        coreGrad.addColorStop(0.7, `rgba(249, 115, 22, ${coreAlpha * 0.2})`);
        coreGrad.addColorStop(1, 'rgba(249, 115, 22, 0)');

        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // ----------------------------------------------------
      // DRAW CONNECTIONS / LINES
      // ----------------------------------------------------
      const edges = edgesRef.current;

      // 1. In Phase 1 (0-2s: Complexity): Disconnected short floating segments
      if (elapsed < 2.0) {
        ctx.lineWidth = 0.9;
        // Draw disconnected, floating short geometric lines around nodes
        nodes.forEach((node, i) => {
          const px = cx + node.currentX * scale;
          const py = cy + node.currentY * scale;

          // Short unpredictable directional geometric barb
          const barbAngle = node.driftPhaseX + elapsed * 0.5;
          const barbLen = 14 + (i % 5) * 4;
          const bx = px + Math.cos(barbAngle) * barbLen;
          const by = py + Math.sin(barbAngle) * barbLen;

          ctx.strokeStyle = 'rgba(226, 232, 240, 0.22)';
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(bx, by);
          ctx.stroke();

          // Small floating polygon shards
          if (i % 4 === 0) {
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
            ctx.strokeRect(px - 4, py - 4, 8, 8);
          }
        });
      }

      // 2. In Phase 2, 3, 4: Connected Network & Architectural Grid
      if (connectivityFactor > 0) {
        edges.forEach((edge) => {
          const n1 = nodes[edge.source];
          const n2 = nodes[edge.target];
          if (!n1 || !n2) return;

          const x1 = cx + n1.currentX * scale;
          const y1 = cy + n1.currentY * scale;
          const x2 = cx + n2.currentX * scale;
          const y2 = cy + n2.currentY * scale;

          // Line styling based on transformation progress
          if (gridAlignmentFactor > 0.6) {
            // Precise architectural grid lines
            ctx.lineWidth = edge.isDiagonal ? 0.7 : 1.2;
            const lineAlpha = (0.25 + gridAlignmentFactor * 0.3) * connectivityFactor;
            ctx.strokeStyle = `rgba(226, 232, 240, ${lineAlpha})`;
          } else {
            // Emerging connecting lines
            ctx.lineWidth = 0.9;
            ctx.strokeStyle = `rgba(226, 232, 240, ${0.2 * connectivityFactor})`;
          }

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          // Orange glow overlay on lines during connectivity & order
          if (orangeLightFactor > 0) {
            const orangeAlpha = (edge.isHorizontal || edge.isVertical ? 0.35 : 0.18) * orangeLightFactor;
            ctx.lineWidth = 0.8;
            ctx.strokeStyle = `rgba(249, 115, 22, ${orangeAlpha})`;
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
          }
        });

        // ----------------------------------------------------
        // TRAVELING FINE ORANGE LIGHT PULSES (PHOTONS)
        // ----------------------------------------------------
        if (orangeLightFactor > 0) {
          const photons = photonsRef.current;
          photons.forEach((photon) => {
            photon.progress += photon.speed * 0.016;
            if (photon.progress > 1) {
              photon.progress = 0;
              photon.edgeIndex = Math.floor(Math.random() * edges.length);
            }

            const edge = edges[photon.edgeIndex];
            if (!edge) return;
            const n1 = nodes[edge.source];
            const n2 = nodes[edge.target];
            if (!n1 || !n2) return;

            const t = photon.reverse ? 1 - photon.progress : photon.progress;
            const px = cx + (n1.currentX + (n2.currentX - n1.currentX) * t) * scale;
            const py = cy + (n1.currentY + (n2.currentY - n1.currentY) * t) * scale;

            // Draw traveling fine orange light pulse
            const pAlpha = orangeLightFactor * Math.sin(photon.progress * Math.PI);
            
            // Outer orange halo
            ctx.beginPath();
            ctx.arc(px, py, photon.size * 2.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(249, 115, 22, ${pAlpha * 0.4})`;
            ctx.fill();

            // Core bright amber photon
            ctx.beginPath();
            ctx.arc(px, py, photon.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 237, 213, ${pAlpha * 0.95})`;
            ctx.fill();
          });
        }
      }

      // ----------------------------------------------------
      // DRAW NODES / VERTICES
      // ----------------------------------------------------
      nodes.forEach((node, idx) => {
        const nx = cx + node.currentX * scale;
        const ny = cy + node.currentY * scale;

        if (gridAlignmentFactor > 0.7) {
          // Ordered crystalline vertices: precise diamond points
          ctx.beginPath();
          ctx.arc(nx, ny, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(249, 115, 22, ${0.45 * orangeLightFactor})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else {
          // Floating subtle vertices
          ctx.beginPath();
          ctx.arc(nx, ny, 2, 0, Math.PI * 2);
          ctx.fillStyle = connectivityFactor > 0.5 ? 'rgba(255, 255, 255, 0.7)' : 'rgba(203, 213, 225, 0.4)';
          ctx.fill();
        }
      });

      // ----------------------------------------------------
      // ORDER STATE (7-10s): CENTRAL BALANCED CITADEL EMBLEM
      // ----------------------------------------------------
      if (elapsed >= 7.0) {
        const orderPulse = Math.sin(elapsed * 3) * 3;
        
        // Inner concentric geometric squares / octahedron ring
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(elapsed * 0.08);

        // Diamond 1
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.6)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(-24 - orderPulse, -24 - orderPulse, 48 + orderPulse * 2, 48 + orderPulse * 2);

        // Diamond 2
        ctx.rotate(Math.PI / 4);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1;
        ctx.strokeRect(-18, -18, 36, 36);

        // Core bright center point
        ctx.beginPath();
        ctx.arc(0, 0, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffedd5';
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
  }, [isPlaying]);

  // Handle phase jump
  const jumpToPhase = (phase) => {
    pausedTimeRef.current = phase.range[0];
    startTimeRef.current = performance.now();
    setCurrentTime(phase.range[0]);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pausedTimeRef.current = currentTime;
      setIsPlaying(false);
    } else {
      startTimeRef.current = performance.now();
      setIsPlaying(true);
    }
  };

  const restart = () => {
    pausedTimeRef.current = 0;
    startTimeRef.current = performance.now();
    setCurrentTime(0);
    setIsPlaying(true);
  };

  return (
    <div className="w-full bg-[#050811] rounded-3xl border border-slate-800 shadow-2xl overflow-hidden text-white">
      {/* Top Controller Bar - Filmstrip Storyboard Tabs */}
      <div className="px-5 py-3.5 bg-slate-950/90 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
        {/* Phase Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto py-1">
          {PHASES.map((p) => {
            const isActive = currentPhase.id === p.id;
            return (
              <button
                key={p.id}
                onClick={() => jumpToPhase(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50 shadow-sm shadow-orange-950/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-orange-400 animate-pulse' : 'bg-slate-600'}`} />
                <span>{p.time}: {p.label.split('. ')[1]}</span>
              </button>
            );
          })}
        </div>

        {/* Timecode & Playback Controls */}
        <div className="flex items-center gap-3">
          <div className="font-mono text-xs text-slate-400 flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
            <span className="text-orange-400 font-bold">{currentTime.toFixed(1)}s</span>
            <span className="text-slate-600">/</span>
            <span>10.0s</span>
          </div>

          <button
            onClick={togglePlay}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition"
            title={isPlaying ? "Pause Storyboard" : "Play Storyboard"}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 text-orange-400" />}
          </button>

          <button
            onClick={restart}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-700 transition"
            title="Restart Video Storyboard"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Storyboard Canvas Viewport */}
      <div className="relative w-full h-[440px] sm:h-[480px]">
        <canvas ref={canvasRef} className="w-full h-full block" />

        {/* Top Left: Live Storyboard Narrative HUD */}
        <div className="absolute top-4 left-4 max-w-sm pointer-events-none">
          <div className="p-3.5 rounded-xl bg-slate-950/85 border border-slate-800/90 backdrop-blur-md shadow-2xl font-mono">
            <div className="flex items-center justify-between text-[10px] text-orange-400 uppercase tracking-wider mb-1 font-bold">
              <span>{currentPhase.time} • {currentPhase.label.split('. ')[1]}</span>
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
            </div>
            <div className="text-xs font-bold text-white mb-1">
              {currentPhase.title}
            </div>
            <p className="text-[11px] text-slate-300 font-sans leading-relaxed">
              {currentPhase.desc}
            </p>
            <div className="mt-2 pt-2 border-t border-slate-800/80 text-[10px] text-slate-400 flex items-center gap-1.5">
              <span className="text-orange-400 font-semibold">Visual feeling:</span>
              <span className="italic text-slate-300">"{currentPhase.feeling}"</span>
            </div>
          </div>
        </div>

        {/* Bottom Right: Video Storyboard Progress Track */}
        <div className="absolute bottom-4 right-4 left-4 sm:left-auto sm:max-w-md pointer-events-auto">
          <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 backdrop-blur-md shadow-2xl">
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-2">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-orange-400" />
                <span>Storyboard Evolution Timeline</span>
              </span>
              <span className="text-orange-400 font-bold">{((currentTime / TOTAL_DURATION) * 100).toFixed(0)}%</span>
            </div>

            {/* Scrubber Bar */}
            <div 
              className="w-full h-2 bg-slate-800 rounded-full overflow-hidden cursor-pointer relative"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                pausedTimeRef.current = pos * TOTAL_DURATION;
                startTimeRef.current = performance.now();
                setCurrentTime(pos * TOTAL_DURATION);
              }}
            >
              <div 
                className="h-full bg-gradient-to-r from-orange-600 via-orange-400 to-amber-300 transition-all duration-75 rounded-full"
                style={{ width: `${(currentTime / TOTAL_DURATION) * 100}%` }}
              />
            </div>

            {/* Segment Markers */}
            <div className="grid grid-cols-4 gap-1 mt-2 text-[9px] font-mono text-slate-400 text-center">
              <span className={currentTime < 2 ? 'text-orange-400 font-bold' : ''}>0–2s Complexity</span>
              <span className={currentTime >= 2 && currentTime < 4 ? 'text-orange-400 font-bold' : ''}>2–4s Connect</span>
              <span className={currentTime >= 4 && currentTime < 7 ? 'text-orange-400 font-bold' : ''}>4–7s Transform</span>
              <span className={currentTime >= 7 ? 'text-orange-400 font-bold' : ''}>7–10s Order</span>
            </div>
          </div>
        </div>

        {/* Bottom Left: Negentrophi Brand Monogram Stamp */}
        <div className="absolute bottom-4 left-4 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-slate-300 backdrop-blur-sm">
          <div className="w-2 h-2 rounded-full bg-orange-400" />
          <span>Negentrophi: Restoring Sovereign Order to Enterprise AI</span>
        </div>
      </div>

      {/* Bottom Action Strip */}
      <div className="px-6 py-3.5 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-slate-300 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>From Fragmented Complexity to Sovereign Enterprise Order with NXPI</span>
        </div>

        <button
          onClick={onBriefingClick}
          className="text-xs font-bold font-mono text-orange-400 hover:text-orange-300 flex items-center gap-1.5 transition"
        >
          <span>Schedule Executive Architecture Briefing</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
