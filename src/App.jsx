import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SovereignControlPlaneSection from './components/SovereignControlPlaneSection';
import PlatformDetailPage from './pages/PlatformDetailPage';
import BriefingModal from './components/BriefingModal';
import Footer from './components/Footer';

export default function App() {
  // 'home' | 'details'
  const [currentView, setCurrentView] = useState('home');
  const [detailTargetSection, setDetailTargetSection] = useState('detail-control-plane');
  const [briefingModalOpen, setBriefingModalOpen] = useState(false);

  const openBriefingModal = () => setBriefingModalOpen(true);
  const closeBriefingModal = () => setBriefingModalOpen(false);

  // Sync with browser hash routing (#platform, #governed-run, etc.)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && (hash.startsWith('detail-') || ['platform', 'governed-run', 'architecture', 'metrics', 'industries', 'perspectives'].includes(hash))) {
        setCurrentView('details');
        setDetailTargetSection(hash.startsWith('detail-') ? hash : `detail-${hash === 'metrics' ? 'engineering' : hash}`);
      } else if (!hash || hash === 'home') {
        setCurrentView('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Navigation handlers
  const navigateToHome = () => {
    setCurrentView('home');
    window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToSection = (sectionId) => {
    setDetailTargetSection(sectionId);
    setCurrentView('details');
    window.location.hash = sectionId;

    // If already in details view, scroll directly
    if (currentView === 'details') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900 flex flex-col justify-between">
      
      {/* Executive Sticky Navbar */}
      <Navbar 
        currentView={currentView}
        onNavigateHome={navigateToHome}
        onNavigateSection={navigateToSection}
        onBriefingClick={openBriefingModal}
      />

      {/* VIEW 1: PALANTIR-STYLE HOMEPAGE (Hero -> Sovereign Control Plane -> Footer) */}
      {currentView === 'home' && (
        <main className="flex-1">
          {/* 1. Hero Section (100% UNTOUCHED, Full Palantir Breathable Scale) */}
          <Hero onBriefingClick={openBriefingModal} />

          {/* 2. Big Sovereign AI Control Plane Section (Palantir-Style Monumental Cards) */}
          <SovereignControlPlaneSection 
            onExploreDetails={navigateToSection}
            onBriefingClick={openBriefingModal}
          />
        </main>
      )}

      {/* VIEW 2: DEDICATED TECHNICAL DETAIL PAGE */}
      {currentView === 'details' && (
        <main className="flex-1 pt-20">
          <PlatformDetailPage 
            initialSectionId={detailTargetSection}
            onBackHome={navigateToHome}
            onBriefingClick={openBriefingModal}
          />
        </main>
      )}

      {/* Executive Footer */}
      <Footer 
        onBriefingClick={openBriefingModal}
        onNavigateSection={navigateToSection}
      />

      {/* Confidential CXO Briefing Modal */}
      <BriefingModal isOpen={briefingModalOpen} onClose={closeBriefingModal} />
    </div>
  );
}
