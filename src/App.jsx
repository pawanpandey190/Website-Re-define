import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EntropyCrisisSection from './components/EntropyCrisisSection';
import PillarsSection from './components/PillarsSection';
import InteractiveSimulator from './components/InteractiveSimulator';
import ArchitectureSection from './components/ArchitectureSection';
import ExecutiveTrust from './components/ExecutiveTrust';
import BriefingModal from './components/BriefingModal';
import Footer from './components/Footer';

export default function App() {
  const [briefingModalOpen, setBriefingModalOpen] = useState(false);

  const openBriefingModal = () => setBriefingModalOpen(true);
  const closeBriefingModal = () => setBriefingModalOpen(false);

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Top Executive Navigation */}
      <Navbar onBriefingClick={openBriefingModal} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section with Interactive 3D Earth Chaos-to-Order Canvas */}
        <Hero onBriefingClick={openBriefingModal} />

        {/* 2. The Enterprise AI Entropy Crisis (Why CXOs face chaos) */}
        <EntropyCrisisSection />

        {/* 3. The Four Pillars of NXPI Order (Governance, Audit, Sovereignty, Air-Gap) */}
        <PillarsSection onBriefingClick={openBriefingModal} />

        {/* 4. Interactive CXO Policy & Audit Simulator */}
        <InteractiveSimulator onBriefingClick={openBriefingModal} />

        {/* 5. Enterprise Architecture Blueprint */}
        <ArchitectureSection onBriefingClick={openBriefingModal} />

        {/* 6. Executive Trust, Compliance Badges, & CXO Personas */}
        <ExecutiveTrust onBriefingClick={openBriefingModal} />
      </main>

      {/* Footer */}
      <Footer onBriefingClick={openBriefingModal} />

      {/* Confidential CXO Briefing Modal */}
      <BriefingModal isOpen={briefingModalOpen} onClose={closeBriefingModal} />
    </div>
  );
}
