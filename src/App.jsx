import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnthropicPlatformExperience from './components/AnthropicPlatformExperience';
import BriefingModal from './components/BriefingModal';
import Footer from './components/Footer';

export default function App() {
  const [briefingModalOpen, setBriefingModalOpen] = useState(false);

  const openBriefingModal = () => setBriefingModalOpen(true);
  const closeBriefingModal = () => setBriefingModalOpen(false);

  return (
    <div className="snap-scroll-container bg-[#f8fafc] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Top Executive Navigation — fixed on top, outside snap flow */}
      <Navbar onBriefingClick={openBriefingModal} />

      {/* ═══ SNAP PANEL 1: HERO (Full Viewport, One Swipe) ═══ */}
      <div className="snap-panel-hero">
        <Hero onBriefingClick={openBriefingModal} />
      </div>

      {/* ═══ SNAP PANELS 2–8: Anthropic-Style Editorial Chapters ═══ */}
      <AnthropicPlatformExperience onBriefingClick={openBriefingModal} />

      {/* ═══ FOOTER ═══ */}
      <div className="snap-panel-footer">
        <Footer onBriefingClick={openBriefingModal} />
      </div>

      {/* Confidential CXO Briefing Modal */}
      <BriefingModal isOpen={briefingModalOpen} onClose={closeBriefingModal} />
    </div>
  );
}
