import React, { useEffect, useState } from 'react';
import { SolutionVideoHero } from '../components/SolutionShowcaseCarousel';
import { GuardrailsShowcaseCarousel } from '../components/GuardrailsShowcaseSections';
import { GovernanceFeaturesBenefitsCarousel } from '../components/GovernanceShowcaseSections';
import { DeploymentShowcaseCarousel } from '../components/DeploymentShowcaseSections';

/**
 * Dedicated Solution Explainability Page routing smoothly between:
 *  - guardrails
 *  - govern-audit
 *  - deployment-strategy
 */
export default function SolutionExplainabilityPage({ initialSolutionId = 'guardrails' }) {
  const [selectedId, setSelectedId] = useState(initialSolutionId);

  useEffect(() => {
    if (initialSolutionId) {
      setSelectedId(initialSolutionId);
    }
  }, [initialSolutionId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [selectedId]);

  return (
    <div className="min-h-screen w-full min-w-0 bg-white text-slate-900 font-sans selection:bg-slate-900 selection:text-white">
      <div className="w-full min-w-0">
        <SolutionVideoHero />
        {selectedId === 'guardrails' ? (
          <GuardrailsShowcaseCarousel />
        ) : selectedId === 'govern-audit' ? (
          <GovernanceFeaturesBenefitsCarousel />
        ) : (
          <DeploymentShowcaseCarousel />
        )}
      </div>
    </div>
  );
}
