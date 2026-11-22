import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PlatformPillars from './components/PlatformPillars';
import BriefingModal from './components/BriefingModal';
import Footer from './components/Footer';

export default function App() {
  const [briefingModalOpen, setBriefingModalOpen] = useState(false);

  const openBriefingModal = () => setBriefingModalOpen(true);
  const closeBriefingModal = () => setBriefingModalOpen(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Top Executive Navigation */}
      <Navbar onBriefingClick={openBriefingModal} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section with Executive System Architecture Canvas */}
        <Hero onBriefingClick={openBriefingModal} />

        {/* 2. Five Sovereign Platform Pillars (Data Residency, Sovereignty, Air-Gap, Governance, Auditability) */}
        <PlatformPillars onBriefingClick={openBriefingModal} />
      </main>

      {/* Footer */}
      <Footer onBriefingClick={openBriefingModal} />

      {/* Confidential CXO Briefing Modal */}
      <BriefingModal isOpen={briefingModalOpen} onClose={closeBriefingModal} />
    </div>
  );
}
