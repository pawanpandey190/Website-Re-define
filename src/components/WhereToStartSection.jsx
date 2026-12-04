import React, { useMemo } from 'react';
import {
  ArrowRight,
  Compass,
  Cpu,
  Database,
  GitBranch,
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

const FiveStepStageVisual = ({ steps, ctaLabel, onPrimaryClick, secondaryLabel, onSecondaryClick }) => (
  <div className="w-full space-y-5 my-auto">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-stretch">
      {steps.map(({ num, title, Icon }, idx) => {
        const isFinal = idx === steps.length - 1;
        return (
          <div
            key={num}
            className={`rounded-lg p-5 border flex flex-col justify-between space-y-5 ${
              isFinal
                ? 'bg-slate-950 text-white border-slate-800 shadow-sm'
                : 'bg-white text-slate-900 border-slate-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-lg ${
                  isFinal ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {num}
              </span>
              <Icon className={`w-4 h-4 ${isFinal ? 'text-white' : 'text-slate-600'}`} />
            </div>

            <div className={`text-sm sm:text-[15px] font-semibold leading-snug ${isFinal ? 'text-white' : 'text-slate-900'}`}>
              {title}
            </div>

            <div
              className={`pt-3 border-t text-[10px] font-mono uppercase tracking-wider ${
                isFinal ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-400'
              }`}
            >
              {isFinal ? 'Milestone Ready' : `Step ${num} →`}
            </div>
          </div>
        );
      })}
    </div>

    <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
      <button
        type="button"
        onClick={onPrimaryClick}
        className="px-5 py-2.5 rounded-lg bg-slate-950 hover:bg-black text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
      >
        <span>{ctaLabel}</span>
        <ArrowRight className="w-4 h-4" />
      </button>

      {secondaryLabel && onSecondaryClick && (
        <button
          type="button"
          onClick={onSecondaryClick}
          className="px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <span>{secondaryLabel}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  </div>
);

/**
 * Dedicated "Where to Start" page (`#where-to-start`) matching the exact format of Governance, Guardrails, and Deployment pages.
 */
export default function WhereToStartSection({ onSelectSolution, onBriefingClick }) {
  const slides = useMemo(
    () => [
      {
        id: 'stage-exploring-ai',
        buttonLabel: 'Exploring AI',
        isFeature: true,
        headline: 'Turn AI possibilities into a business-ready roadmap.',
        description: 'Stage 01 — Starting with AI · From zero to first AI implementation.',
        renderTopRight: () => (
          <ShowcaseStatStrip
            stats={[
              { metric: 'Stage 01', label: 'Starting with AI' },
              { metric: '0 → 1', label: 'First AI Implementation' },
              { metric: '5 Steps', label: 'Business-Ready Roadmap' }
            ]}
          />
        ),
        renderBottom: () => (
          <FiveStepStageVisual
            steps={[
              { num: '01', title: 'Understand business objectives.', Icon: Target },
              { num: '02', title: 'Identify high-impact AI use cases.', Icon: Sparkles },
              { num: '03', title: 'Define infrastructure and security requirements.', Icon: Server },
              { num: '04', title: 'Design an enterprise AI architecture.', Icon: Layers },
              { num: '05', title: 'Establish a deployment roadmap.', Icon: Compass }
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
        description: 'Stage 02 — Adopting Copilots · From isolated tools to connected AI.',
        renderTopRight: () => (
          <ShowcaseStatStrip
            stats={[
              { metric: 'Stage 02', label: 'Adopting Copilots' },
              { metric: 'Connected', label: 'Knowledge & Apps' },
              { metric: '5 Steps', label: 'Governed Workflows' }
            ]}
          />
        ),
        renderBottom: () => (
          <FiveStepStageVisual
            steps={[
              { num: '01', title: 'Assess existing copilots and AI tools.', Icon: Compass },
              { num: '02', title: 'Connect enterprise knowledge sources.', Icon: Database },
              { num: '03', title: 'Integrate ERP, CRM and business applications.', Icon: Network },
              { num: '04', title: 'Establish identity and access controls.', Icon: Key },
              { num: '05', title: 'Build governed AI assistants and workflows.', Icon: Workflow }
            ]}
            ctaLabel="Connect Your Enterprise AI"
            onPrimaryClick={() => onSelectSolution && onSelectSolution('guardrails')}
            secondaryLabel="Schedule CXO Briefing"
            onSecondaryClick={() => onBriefingClick && onBriefingClick()}
          />
        )
      },
      {
        id: 'stage-evaluating-frameworks',
        buttonLabel: 'Evaluating AI Frameworks',
        isFeature: true,
        headline: 'Build an AI architecture that works across your enterprise.',
        description: 'Stage 03 — Evaluating AI Frameworks · From experimentation to standardization.',
        renderTopRight: () => (
          <ShowcaseStatStrip
            stats={[
              { metric: 'Stage 03', label: 'Evaluating Frameworks' },
              { metric: 'POC → Std', label: 'Standardization' },
              { metric: '5 Steps', label: 'Enterprise Architecture' }
            ]}
          />
        ),
        renderBottom: () => (
          <FiveStepStageVisual
            steps={[
              { num: '01', title: 'Assess existing POCs and frameworks.', Icon: Compass },
              { num: '02', title: 'Evaluate agents, RAG and LLM architecture.', Icon: Cpu },
              { num: '03', title: 'Define integration and interoperability.', Icon: GitBranch },
              { num: '04', title: 'Establish governance and security architecture.', Icon: Lock },
              { num: '05', title: 'Validate through an enterprise POC.', Icon: ShieldCheck }
            ]}
            ctaLabel="Validate Your AI Architecture"
            onPrimaryClick={() => onSelectSolution && onSelectSolution('deployment-strategy')}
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
        description: 'Stage 04 — Scaling Enterprise AI · From production AI to enterprise-wide governance.',
        renderTopRight: () => (
          <ShowcaseStatStrip
            stats={[
              { metric: 'Stage 04', label: 'Scaling Enterprise AI' },
              { metric: '1 Layer', label: 'Unified Governance' },
              { metric: 'MCP', label: 'Orchestrated & Audited' }
            ]}
          />
        ),
        renderBottom: () => (
          <FiveStepStageVisual
            steps={[
              { num: '01', title: 'Connect existing AI applications and agents.', Icon: Network },
              { num: '02', title: 'Centralize AI governance and policies.', Icon: Lock },
              { num: '03', title: 'Orchestrate agents, skills and workflows.', Icon: Workflow },
              { num: '04', title: 'Integrate enterprise systems through MCP.', Icon: Layers },
              { num: '05', title: 'Monitor activities and maintain audit trails.', Icon: ShieldCheck }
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
