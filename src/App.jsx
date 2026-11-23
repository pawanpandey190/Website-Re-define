import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PlatformOverview from './components/PlatformOverview';
import DetailSections from './components/DetailSections';
import BriefingModal from './components/BriefingModal';
import Footer from './components/Footer';

export default function App() {
  const [briefingModalOpen, setBriefingModalOpen] = useState(false);

  const openBriefingModal = () => setBriefingModalOpen(true);
  const closeBriefingModal = () => setBriefingModalOpen(false);

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Fixed Navigation */}
      <Navbar onBriefingClick={openBriefingModal} />

      {/* ═══════════════════════════════════════════════════════
          FIRST VIEWPORT — THE "ONE SWIPE" PAGE
          Hero (top) + Compact Executive Overview (bottom)
          CXOs get everything they need without scrolling past this.
          ═══════════════════════════════════════════════════════ */}
      <div className="first-viewport">
        {/* Hero Section (Untouched) */}
        <Hero onBriefingClick={openBriefingModal} />

        {/* Compact Executive Overview — high-level pillars with "Learn more" */}
        <PlatformOverview onBriefingClick={openBriefingModal} />
      </div>

      {/* ═══════════════════════════════════════════════════════
          BELOW THE FOLD — DEEP DIVE SECTIONS
          Only reached when user clicks "Learn more" from overview
          For technical evaluators, platform engineers, legal counsel
          ═══════════════════════════════════════════════════════ */}
      <DetailSections onBriefingClick={openBriefingModal} />

      {/* Footer */}
      <Footer onBriefingClick={openBriefingModal} />

      {/* Confidential CXO Briefing Modal */}
      <BriefingModal isOpen={briefingModalOpen} onClose={closeBriefingModal} />
    </div>
  );
}
