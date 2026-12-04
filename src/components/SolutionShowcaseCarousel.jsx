import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  Lock,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react';

/**
 * Shared top-right telemetry 3-metric strip with responsive mobile/desktop grid.
 */
export const ShowcaseStatStrip = ({ stats }) => (
  <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
    {stats.map((stat) => (
      <div key={stat.label} className="rounded-lg bg-white border border-slate-200 px-4 py-3.5">
        <div className="text-xl sm:text-2xl font-black text-slate-900">{stat.metric}</div>
        <div className="text-[11px] font-mono text-slate-500 truncate">{stat.label}</div>
      </div>
    ))}
  </div>
);

/**
 * Shared Organization-Wise isolation schematic driven directly from PILLAR_BENEFITS[id].organization.
 */
export const OrganizationIsolationVisual = ({ organization, footerNote = 'Verified Enterprise Posture' }) => (
  <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-5 items-center my-auto">
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400">
        <Lock className="w-3.5 h-3.5" />
        <span>Eliminated Failure Modes</span>
      </div>
      {organization.flowFrom.map((risk) => (
        <div
          key={risk}
          className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3.5"
        >
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-sm font-medium text-slate-500 line-through decoration-slate-400">
              {risk}
            </span>
          </div>
          <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-lg bg-slate-200 text-slate-700">
            BLOCKED
          </span>
        </div>
      ))}
    </div>

    <div className="rounded-lg bg-slate-950 text-white px-9 py-8 border border-slate-800 shadow-lg text-center min-w-[220px]">
      <ShieldCheck className="w-7 h-7 text-white mx-auto mb-3" />
      <div className="text-4xl font-black tracking-tight mb-1">{organization.centerMetric}</div>
      <div className="text-xs font-mono uppercase tracking-wider text-slate-300">
        {organization.centerLabel}
      </div>
    </div>

    <div className="space-y-3">
      <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-700">
        {footerNote}
      </div>
      {organization.flowTo.map((outcome) => (
        <div
          key={outcome}
          className="flex items-center justify-between rounded-lg border border-slate-300 bg-white px-4 py-3.5"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
            <span className="text-sm font-semibold text-slate-900">{outcome}</span>
          </div>
          <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-lg bg-slate-900 text-white">
            ENFORCED
          </span>
        </div>
      ))}
    </div>
  </div>
);

/**
 * Shared 4-card Role-Wise accountability grid driven directly from PILLAR_BENEFITS[id].role.
 */
export const RoleAccountabilityVisual = ({ cards, roleDetails }) => (
  <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-auto">
    {cards.map((card, i) => (
      <div
        key={card.role}
        className={`rounded-lg p-6 flex flex-col justify-between border ${
          i === 0 ? 'bg-slate-950 text-white border-slate-800' : 'bg-white text-slate-900 border-slate-200'
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-4">
            <span
              className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
                i === 0 ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'
              }`}
            >
              {card.role}
            </span>
            <FileCheck2 className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-lg font-bold tracking-tight mb-2">{card.title}</div>
          <p className={`text-xs leading-relaxed ${i === 0 ? 'text-slate-400' : 'text-slate-500'}`}>
            {roleDetails[card.role]}
          </p>
        </div>
        <div
          className={`mt-5 pt-3 border-t text-xs font-mono font-bold flex items-center justify-between ${
            i === 0 ? 'border-slate-800 text-slate-200' : 'border-slate-100 text-slate-700'
          }`}
        >
          <span>{card.stat}</span>
          <Users className="w-3.5 h-3.5 opacity-60" />
        </div>
      </div>
    ))}
  </div>
);

/**
 * Shared Before/After productivity visual driven directly from PILLAR_BENEFITS[id].productivity.
 */
export const ProductivityComparisonVisual = ({ productivity, beforeDetail, afterDetail }) => (
  <div className="w-full space-y-5 my-auto">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
            Without NXπ
          </span>
          <Zap className="w-4 h-4 text-slate-300" />
        </div>
        <div className="text-base font-semibold text-slate-500 mb-1">{productivity.beforeLabel}</div>
        <div className="text-xs text-slate-400">{beforeDetail}</div>
      </div>
      <div className="rounded-lg border border-slate-800 bg-slate-950 text-white p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
            With NXπ
          </span>
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div className="text-base font-bold text-white mb-1">{productivity.afterLabel}</div>
        <div className="text-xs text-slate-300">{afterDetail}</div>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {productivity.metrics.map((m) => (
        <div key={m.label} className="rounded-lg border border-slate-200 bg-white p-5 text-center">
          <div className="text-4xl font-black text-slate-900 mb-1">{m.value}</div>
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
            {m.label}
          </div>
        </div>
      ))}
    </div>
  </div>
);

/**
 * Shared 3-bar scalability capacity visual driven directly from PILLAR_BENEFITS[id].scalability.
 */
export const ScalabilityMetricsVisual = ({ scalability, note = 'Enforced uniformly across teams and environments' }) => (
  <div className="w-full space-y-5 my-auto">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {scalability.bars.map((bar) => (
        <div key={bar.name} className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600">
              {bar.name}
            </span>
            <span className="text-2xl font-black text-slate-900">{bar.value}</span>
          </div>
          <div className="w-full h-2.5 rounded-lg bg-slate-100 overflow-hidden mb-3">
            <div className="h-full bg-slate-900 rounded-lg" style={{ width: `${bar.pct}%` }} />
          </div>
          <div className="text-[11px] text-slate-500">{note}</div>
        </div>
      ))}
    </div>

    <div className="rounded-lg bg-white border border-slate-200 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-700">
        <TrendingUp className="w-4 h-4 text-slate-700" />
        <span>Verified Structural Guarantees:</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {scalability.chips.map((chip) => (
          <span
            key={chip}
            className="text-xs font-mono font-semibold text-slate-800 bg-slate-50 border border-slate-200 px-3.5 py-1.5 rounded-lg"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  </div>
);

/**
 * Shared edge-to-edge Video Hero across Solution and Where to Start pages.
 * Muted autoplay loop with zero scrubber/audio UI; clicking anywhere toggles play/pause.
 */
export const SolutionVideoHero = () => {
  const videoRef = useRef(null);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
    } else {
      el.pause();
    }
  };

  return (
    <section className="relative w-full h-[calc(100dvh-5rem)] min-h-[480px] bg-black overflow-hidden border-b border-slate-200">
      <video
        ref={videoRef}
        onClick={togglePlayback}
        className="w-full h-full object-cover cursor-pointer"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/video/NXPI-Investor-Pitch-Film-3min.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </section>
  );
};

const XL_GRID_COLUMNS = {
  3: 'xl:grid-cols-3',
  4: 'xl:grid-cols-4',
  5: 'xl:grid-cols-5',
  6: 'xl:grid-cols-6',
  7: 'xl:grid-cols-7',
  8: 'xl:grid-cols-8',
  9: 'xl:grid-cols-9'
};

/**
 * Shared full-width, horizontal snap-scroll Features (black) & Benefits (grey) showcase.
 * Matches first-page width (`px-6 sm:px-10 lg:px-16 xl:px-20`) and uniform `rounded-lg` box geometry across all viewports.
 */
export default function SolutionShowcaseCarousel({ slides = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef(null);

  useEffect(() => {
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [slides]);

  const scrollToSlide = (idx) => {
    if (!slides.length) return;
    const safeIdx = ((idx % slides.length) + slides.length) % slides.length;
    setActiveIndex(safeIdx);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[safeIdx];
    if (card) {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    if (isPaused || slides.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % slides.length;
        const track = trackRef.current;
        if (track && track.children[next]) {
          track.scrollTo({
            left: track.children[next].offsetLeft,
            behavior: 'smooth'
          });
        }
        return next;
      });
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    const nextIdx = Math.round(track.scrollLeft / track.clientWidth);
    if (nextIdx >= 0 && nextIdx < slides.length && nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  };

  return (
    <div className="w-full min-w-0 bg-white border-b border-slate-200">
      {/* Single-Line Section Button Bar Spanning Exact First Page Content Width */}
      <div className="w-full bg-white pt-8 pb-3 px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className={`w-full flex xl:grid ${XL_GRID_COLUMNS[slides.length] || 'xl:grid-cols-9'} items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar`}>
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                className={`shrink-0 whitespace-nowrap px-4 xl:px-2 py-2 rounded-lg text-xs sm:text-sm font-semibold border text-center transition-all cursor-pointer ${
                  isActive
                    ? slide.isFeature
                      ? 'bg-black text-white border-black'
                      : 'bg-gray-500 text-white border-gray-500'
                    : slide.isFeature
                    ? 'bg-white text-black border-slate-200 hover:border-black'
                    : 'bg-white text-gray-500 border-slate-200 hover:border-gray-400'
                }`}
              >
                {slide.buttonLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* White Middle Section Matching First Page Full Width & Vertical Length */}
      <section
        className="relative w-full min-w-0 bg-white pt-4 pb-16 sm:pb-20 overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="w-full min-w-0 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar flex items-start lg:items-stretch"
        >
          {slides.map((slide) => {
            const textColor = slide.isFeature ? 'text-black' : 'text-gray-500';

            return (
              <article
                key={slide.id}
                className="shrink-0 w-full min-w-full snap-start px-6 sm:px-10 lg:px-16 xl:px-20 select-none flex"
              >
                {/* Unified Responsive Visual Frame Matching First Page Edge Alignment */}
                <div className="relative w-full min-h-[520px] lg:min-h-[680px] rounded-lg border border-slate-200 bg-slate-50/50 bg-grid-blueprint p-4 sm:p-5 lg:p-6 flex flex-col justify-between gap-5 overflow-hidden">
                  {/* Top Row inside Frame: Unboxed Borderless Text (Left) + Responsive Telemetry Strip (Right) */}
                  <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-start gap-5 lg:gap-6">
                    <div className="lg:col-span-4 pt-1 lg:pr-2">
                      <div className={`space-y-2.5 ${textColor}`}>
                        <h2 className="text-xl sm:text-2xl lg:text-[1.6rem] font-semibold tracking-tight leading-snug">
                          {slide.headline}
                        </h2>
                        <p className="text-xs sm:text-sm leading-relaxed font-normal">
                          {slide.description}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-8 flex items-center">
                      {slide.renderTopRight()}
                    </div>
                  </div>

                  {/* Lower Architectural Visual Filling Remainder of Frame */}
                  <div className="flex-1 min-h-0 w-full pb-12 sm:pb-14 flex flex-col justify-center">
                    {slide.renderBottom()}
                  </div>

                  {/* Pagination & Step Controls Pinned Inside Frame Footer */}
                  <div className="absolute inset-x-0 bottom-4 px-4 sm:px-6 lg:px-8 flex items-center justify-between pointer-events-none">
                    <div className="pointer-events-auto flex items-center gap-2">
                      {slides.map((dot, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                          <button
                            key={dot.id}
                            type="button"
                            onClick={() => scrollToSlide(idx)}
                            aria-label={dot.headline}
                            className={`h-1.5 rounded-lg transition-all cursor-pointer ${
                              isActive
                                ? dot.isFeature
                                  ? 'w-8 bg-black'
                                  : 'w-8 bg-gray-500'
                                : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <div className="pointer-events-auto flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => scrollToSlide(activeIndex - 1)}
                        aria-label="Previous slide"
                        className="w-9 h-9 rounded-lg bg-white border border-slate-200 hover:border-black flex items-center justify-center text-slate-800 hover:text-black transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollToSlide(activeIndex + 1)}
                        aria-label="Next slide"
                        className="w-9 h-9 rounded-lg bg-white border border-slate-200 hover:border-black flex items-center justify-center text-slate-800 hover:text-black transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
