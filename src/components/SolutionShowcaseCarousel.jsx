import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Users,
  Zap
} from 'lucide-react';

/**
 * Shared top-right telemetry 3-metric strip rendered as open hairline-divided columns (no boxes).
 */
export const ShowcaseStatStrip = ({ stats }) => (
  <div className="w-full grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 border-y sm:border-y-0 sm:border-l border-slate-200">
    {stats.map((stat) => (
      <div key={stat.label} className="px-0 sm:px-5 py-2.5 sm:py-1 flex flex-col justify-center">
        <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">{stat.metric}</div>
        <div className="text-xs text-slate-500 truncate">{stat.label}</div>
      </div>
    ))}
  </div>
);

/**
 * Shared Organization-Wise isolation schematic driven directly from PILLAR_BENEFITS[id].organization.
 */
export const OrganizationIsolationVisual = ({ organization, footerNote = 'Verified Enterprise Posture' }) => (
  <div className="w-full border border-slate-200 grid grid-cols-1 lg:grid-cols-[1fr_240px_1fr] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 my-auto bg-white">
    <div className="p-5 sm:p-6 divide-y divide-slate-100">
      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-400 pb-3">
        <Lock className="w-3.5 h-3.5" />
        <span>Eliminated Failure Modes</span>
      </div>
      {organization.flowFrom.map((risk) => (
        <div key={risk} className="flex items-center justify-between py-3.5 gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="text-sm font-medium text-slate-500 line-through decoration-slate-400">{risk}</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Blocked</span>
        </div>
      ))}
    </div>

    <div className="bg-slate-950 text-white p-6 flex flex-col items-center justify-center text-center">
      <ShieldCheck className="w-7 h-7 text-white mb-3" />
      <div className="text-4xl font-black tracking-tight mb-1">{organization.centerMetric}</div>
      <div className="text-[11px] uppercase tracking-wider text-slate-300">{organization.centerLabel}</div>
    </div>

    <div className="p-5 sm:p-6 divide-y divide-slate-100">
      <div className="text-[11px] font-bold uppercase tracking-widest text-slate-900 pb-3">{footerNote}</div>
      {organization.flowTo.map((outcome) => (
        <div key={outcome} className="flex items-center justify-between py-3.5 gap-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-slate-900 shrink-0" />
            <span className="text-sm font-semibold text-slate-900">{outcome}</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-900">Enforced</span>
        </div>
      ))}
    </div>
  </div>
);

/**
 * Shared 4-column Stakeholder hairline grid driven directly from PILLAR_BENEFITS[id].role.
 */
export const RoleAccountabilityVisual = ({ cards, roleDetails }) => (
  <div className="w-full border border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 my-auto bg-white">
    {cards.map((card, i) => (
      <div
        key={card.role}
        className={`p-6 flex flex-col justify-between ${
          i === 0 ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-4">
            <span
              className={`text-[11px] font-bold uppercase tracking-widest ${
                i === 0 ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {card.role}
            </span>
            <Users className={`w-4 h-4 ${i === 0 ? 'text-slate-400' : 'text-slate-400'}`} />
          </div>
          <div className="text-lg font-bold tracking-tight mb-2">{card.title}</div>
          <p className={`text-xs leading-relaxed ${i === 0 ? 'text-slate-300' : 'text-slate-600'}`}>
            {roleDetails[card.role]}
          </p>
        </div>
        <div
          className={`mt-6 pt-3.5 border-t text-xs font-bold ${
            i === 0 ? 'border-slate-800 text-white' : 'border-slate-100 text-slate-900'
          }`}
        >
          {card.stat}
        </div>
      </div>
    ))}
  </div>
);

/**
 * Shared Before/After productivity comparison using unified hairline layout.
 */
export const ProductivityComparisonVisual = ({ productivity, beforeDetail, afterDetail }) => (
  <div className="w-full border border-slate-200 divide-y divide-slate-200 my-auto bg-white">
    <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Without NXπ</span>
          <Zap className="w-4 h-4 text-slate-300" />
        </div>
        <div className="text-base font-semibold text-slate-500 mb-1.5">{productivity.beforeLabel}</div>
        <div className="text-xs text-slate-500 leading-relaxed">{beforeDetail}</div>
      </div>

      <div className="bg-slate-950 text-white p-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">With NXπ</span>
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div className="text-base font-bold text-white mb-1.5">{productivity.afterLabel}</div>
        <div className="text-xs text-slate-300 leading-relaxed">{afterDetail}</div>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
      {productivity.metrics.map((m) => (
        <div key={m.label} className="p-6 flex flex-col justify-center">
          <div className="text-3xl sm:text-4xl font-black text-slate-900 mb-1">{m.value}</div>
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">{m.label}</div>
        </div>
      ))}
    </div>
  </div>
);

/**
 * Shared 3-column hairline scalability meter grid + clean typographic inline guarantee bar.
 */
export const ScalabilityMetricsVisual = ({ scalability, note = 'Enforced uniformly across teams and environments' }) => (
  <div className="w-full border border-slate-200 divide-y divide-slate-200 my-auto bg-white">
    <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200">
      {scalability.bars.map((bar) => (
        <div key={bar.name} className="p-6">
          <div className="flex items-baseline justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{bar.name}</span>
            <span className="text-2xl font-black text-slate-900">{bar.value}</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 overflow-hidden mb-3">
            <div className="h-full bg-slate-900" style={{ width: `${bar.pct}%` }} />
          </div>
          <div className="text-[11px] text-slate-500">{note}</div>
        </div>
      ))}
    </div>

    <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 bg-slate-50/60">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
        <TrendingUp className="w-4 h-4 text-slate-700" />
        <span>Verified Structural Guarantees</span>
      </div>
      <div className="text-xs font-medium text-slate-600">
        {scalability.chips.join('  ·  ')}
      </div>
    </div>
  </div>
);

/**
 * Shared edge-to-edge Video Hero across Solution and Where to Start pages.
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

/**
 * Shared borderless, hairline-driven horizontal showcase carousel.
 * Eliminates nested outer frames in favor of Vercel/Stripe open-canvas typography & clean hairline underlines.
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
    const container = trackRef.current;
    if (!container || slides.length === 0) return;
    const clamped = ((idx % slides.length) + slides.length) % slides.length;
    setActiveIndex(clamped);
    const width = container.getBoundingClientRect().width;
    container.scrollTo({ left: clamped * width, behavior: 'smooth' });
  };

  useEffect(() => {
    if (isPaused || slides.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      const next = (activeIndex + 1) % slides.length;
      const container = trackRef.current;
      if (container) {
        const width = container.getBoundingClientRect().width;
        container.scrollTo({ left: next * width, behavior: 'smooth' });
      }
      setActiveIndex(next);
    }, 8500);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, slides.length]);

  const handleTrackScroll = () => {
    const container = trackRef.current;
    if (!container) return;
    const width = container.getBoundingClientRect().width;
    if (!width) return;
    const nextIdx = Math.round(container.scrollLeft / width);
    if (nextIdx >= 0 && nextIdx < slides.length && nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  };

  return (
    <div className="w-full min-w-0 bg-white border-b border-slate-200">
      {/* Hairline Underline Navigation Tabs (Zero button-box clutter) */}
      <div className="w-full bg-white pt-6 px-6 sm:px-10 lg:px-16 xl:px-20">
        <div className="w-full border-b border-slate-200 flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar">
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                className={`flex-1 min-w-fit shrink-0 whitespace-nowrap px-3 py-3 text-xs sm:text-[13px] border-b-2 text-center transition-colors cursor-pointer ${
                  isActive
                    ? 'border-black text-black font-bold bg-slate-50/70'
                    : 'border-transparent text-slate-500 hover:text-black hover:border-slate-300 font-medium'
                }`}
              >
                {slide.buttonLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Borderless Open-Canvas Architectural Stage */}
      <section
        className="relative w-full min-w-0 bg-white pt-8 pb-12 sm:pb-16 overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="w-full min-w-0 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar flex items-start lg:items-stretch"
        >
          {slides.map((slide) => (
            <article
              key={slide.id}
              className="shrink-0 w-full min-w-full snap-start px-6 sm:px-10 lg:px-16 xl:px-20 select-none flex"
            >
              <div className="w-full min-h-[460px] lg:min-h-[580px] flex flex-col justify-between gap-8">
                {/* Top Header Row: Open Editorial Headline + Hairline Metric Columns */}
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-start gap-6 pb-6 border-b border-slate-200">
                  <div className="lg:col-span-5 lg:pr-4">
                    <div className="space-y-2.5 text-slate-900">
                      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight leading-snug text-black">
                        {slide.headline}
                      </h2>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600 font-normal">
                        {slide.description}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex items-center">
                    {slide.renderTopRight()}
                  </div>
                </div>

                {/* Open Content Visual Canvas */}
                <div className="flex-1 min-h-0 w-full flex flex-col justify-center">
                  {slide.renderBottom()}
                </div>

                {/* Minimal Inline Pagination Bar */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {slides.map((dot, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={dot.id}
                          type="button"
                          onClick={() => scrollToSlide(idx)}
                          aria-label={dot.headline}
                          className={`h-1.5 transition-all cursor-pointer ${
                            isActive ? 'w-8 bg-black' : 'w-2.5 bg-slate-200 hover:bg-slate-400'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => scrollToSlide(activeIndex - 1)}
                      aria-label="Previous slide"
                      className="w-8 h-8 rounded-full border border-slate-200 hover:border-black flex items-center justify-center text-slate-700 hover:text-black transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSlide(activeIndex + 1)}
                      aria-label="Next slide"
                      className="w-8 h-8 rounded-full border border-slate-200 hover:border-black flex items-center justify-center text-slate-700 hover:text-black transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
