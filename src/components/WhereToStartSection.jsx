import React, { useMemo } from 'react';
import {
  ArrowRight,
  Clock,
  Compass,
  Database,
  Key,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow
} from 'lucide-react';
import SolutionShowcaseCarousel, {
  ShowcaseStatStrip,
  SolutionVideoHero
} from './SolutionShowcaseCarousel';

/**
 * Stripe / Temporal-inspired connected timeline rail (zero step card boxes).
 */
const TimelineRailStageVisual = ({
  timelineSummary,
  timelineSpan,
  steps,
  ctaLabel,
  onPrimaryClick,
  secondaryLabel,
  onSecondaryClick
}) => (
  <div className="w-full space-y-8 my-auto">
    {/* Open Track Header */}
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-200">
      <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-900">
        <Clock className="w-4 h-4 text-slate-700 shrink-0" />
        <span>{timelineSummary}</span>
      </div>
      <span className="text-xs font-bold uppercase tracking-wider text-slate-900">{timelineSpan}</span>
    </div>

    {/* Connected Horizontal Timeline Rail (Desktop) & Vertical Rail (Mobile) */}
    <div className="relative">
      {/* Continuous horizontal rail line on desktop */}
      <div className="hidden lg:block absolute top-[11px] left-0 right-0 h-px bg-slate-300 z-0" />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-4 border-l lg:border-l-0 border-slate-300 pl-5 lg:pl-0">
        {steps.map(({ phase, timeline, title, Icon }, idx) => {
          const isFinal = idx === steps.length - 1;
          return (
            <div key={phase} className="relative lg:pt-8 space-y-2.5 lg:pr-3">
              {/* Timeline anchor dot */}
              <div
                className={`absolute -left-[26px] top-1 lg:left-0 lg:top-[5px] w-3 h-3 rounded-full z-10 ${
                  isFinal
                    ? 'bg-black ring-4 ring-slate-200'
                    : 'bg-white border-2 border-slate-900'
                }`}
              />

              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold uppercase tracking-wider text-slate-900">{phase}</span>
                <Icon className="w-4 h-4 text-slate-500 shrink-0" />
              </div>

              <div className="text-sm sm:text-[15px] font-semibold leading-snug text-slate-900">
                {title}
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 pt-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{timeline}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>

    {/* Minimal Action Row */}
    <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
      <button
        type="button"
        onClick={onPrimaryClick}
        className="px-6 py-2.5 rounded-lg bg-slate-950 hover:bg-black text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <span>{ctaLabel}</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      {secondaryLabel && onSecondaryClick && (
        <button
          type="button"
          onClick={onSecondaryClick}
          className="px-4 py-2.5 text-slate-900 hover:text-black text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer underline-offset-4 hover:underline"
        >
          <span>{secondaryLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  </div>
);

/**
 * Dedicated "Where to Start" page (`#where-to-start`) featuring 3 open timeline rail tracks.
 */
export default function WhereToStartSection({ onSelectSolution, onBriefingClick }) {
  const slides = useMemo(
    () => [
      {
        id: 'stage-exploring-ai',
        buttonLabel: 'Exploring AI',
        isFeature: true,
        headline: 'Turn AI possibilities into a business-ready roadmap.',
        description: 'Starting with AI · From zero to your first production-ready AI implementation in 2 weeks.',
        renderTopRight: () => (
          <ShowcaseStatStrip
            stats={[
              { metric: 'Exploring AI', label: 'Starting with AI' },
              { metric: '2 Weeks', label: 'End-to-End Timeline' },
              { metric: 'Roadmap', label: 'First AI Blueprint' }
            ]}
          />
        ),
        renderBottom: () => (
          <TimelineRailStageVisual
            timelineSummary="Roadmap Timeline: Business Alignment through Approved Deployment Plan"
            timelineSpan="Total Duration: 2 Weeks"
            steps={[
              { phase: 'Alignment', timeline: 'Days 1–2', title: 'Understand business objectives.', Icon: Target },
              { phase: 'Use Cases', timeline: 'Days 3–4', title: 'Identify high-impact AI use cases.', Icon: Sparkles },
              { phase: 'Security', timeline: 'Days 5–6', title: 'Define infrastructure and security requirements.', Icon: Server },
              { phase: 'Architecture', timeline: 'Days 7–8', title: 'Design an enterprise AI architecture.', Icon: Layers },
              { phase: 'Launch Plan', timeline: 'Days 9–10', title: 'Establish a deployment roadmap.', Icon: Compass }
            ]}
            ctaLabel="Start Your AI Journey"
            onPrimaryClick={() => onBriefingClick && onBriefingClick()}
            secondaryLabel="Explore Deployment Strategy"
            onSecondaryClick={() => onSelectSolution && onSelectSolution('deployment-strategy')}
          />
        )
      },
      {
        id: 'stage-adopting-copilots',
        buttonLabel: 'Adopting Copilots',
        isFeature: true,
        headline: 'Make AI work with your enterprise knowledge and applications.',
        description: 'Adopting Copilots · Connect knowledge, ERP/CRM apps, and identity controls across 3 weeks.',
        renderTopRight: () => (
          <ShowcaseStatStrip
            stats={[
              { metric: 'Adopting Copilots', label: 'Connected Workflows' },
              { metric: '2–3 Weeks', label: 'Integration Timeline' },
              { metric: 'Governed', label: 'Identity & App Scope' }
            ]}
          />
        ),
        renderBottom: () => (
          <TimelineRailStageVisual
            timelineSummary="Integration Timeline: Copilot Assessment to Governed Enterprise Assistants"
            timelineSpan="Total Duration: 2–3 Weeks"
            steps={[
              { phase: 'Discovery', timeline: 'Days 1–3', title: 'Assess existing copilots and AI tools.', Icon: Compass },
              { phase: 'Knowledge', timeline: 'Days 4–6', title: 'Connect enterprise knowledge sources.', Icon: Database },
              { phase: 'Systems', timeline: 'Week 2', title: 'Integrate ERP, CRM and business applications.', Icon: Network },
              { phase: 'Access', timeline: 'Week 2–3', title: 'Establish identity and access controls.', Icon: Key },
              { phase: 'Production', timeline: 'Week 3', title: 'Build governed AI assistants and workflows.', Icon: Workflow }
            ]}
            ctaLabel="Connect Your Enterprise AI"
            onPrimaryClick={() => onSelectSolution && onSelectSolution('guardrails')}
            secondaryLabel="Schedule CXO Briefing"
            onSecondaryClick={() => onBriefingClick && onBriefingClick()}
          />
        )
      },
      {
        id: 'stage-scaling-enterprise',
        buttonLabel: 'Scaling Enterprise AI',
        isFeature: true,
        headline: 'Bring every AI activity under one governance layer.',
        description: 'Scaling Enterprise AI · Unify agents, MCP connectors, policies, and audit trails in 4 weeks.',
        renderTopRight: () => (
          <ShowcaseStatStrip
            stats={[
              { metric: 'Scaling Enterprise', label: 'Unified Control Plane' },
              { metric: '3–4 Weeks', label: 'Enterprise Rollout' },
              { metric: 'Auditable', label: 'MCP & Central Policies' }
            ]}
          />
        ),
        renderBottom: () => (
          <TimelineRailStageVisual
            timelineSummary="Rollout Timeline: Onboarding Production Agents through Org-Wide Auditability"
            timelineSpan="Total Duration: 3–4 Weeks"
            steps={[
              { phase: 'Onboard', timeline: 'Week 1', title: 'Connect existing AI applications and agents.', Icon: Network },
              { phase: 'Govern', timeline: 'Week 2', title: 'Centralize AI governance and policies.', Icon: Lock },
              { phase: 'Orchestrate', timeline: 'Week 2–3', title: 'Orchestrate agents, skills and workflows.', Icon: Workflow },
              { phase: 'MCP Mesh', timeline: 'Week 3', title: 'Integrate enterprise systems through MCP.', Icon: Layers },
              { phase: 'Audit Live', timeline: 'Week 4', title: 'Monitor activities and maintain audit trails.', Icon: ShieldCheck }
            ]}
            ctaLabel="See NXπ in Action"
            onPrimaryClick={() => onSelectSolution && onSelectSolution('govern-audit')}
            secondaryLabel="Explore Guardrails"
            onSecondaryClick={() => onSelectSolution && onSelectSolution('guardrails')}
          />
        )
      }
    ],
    [onSelectSolution, onBriefingClick]
  );

  return (
    <div className="min-h-screen w-full min-w-0 bg-white text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      <div className="w-full min-w-0">
        <SolutionVideoHero />
        <SolutionShowcaseCarousel slides={slides} />
      </div>
    </div>
  );
}
