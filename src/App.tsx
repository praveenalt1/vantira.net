import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { BackToTop } from './components/BackToTop';
import { LegalModal } from './components/LegalModal';
import { Navbar } from './components/Navbar';
import { PageLoader } from './components/PageLoader';
import { ProductPage } from './pages/ProductPage';
import { useGsapScrollAnimations } from './hooks/useGsapScrollAnimations';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { DemoSection } from './sections/DemoSection';
import { FaqSection } from './sections/FaqSection';
import { FeaturesSection } from './sections/FeaturesSection';
import { FooterSection } from './sections/FooterSection';
import { HeroSection } from './sections/HeroSection';
import { HowItWorksSection } from './sections/HowItWorksSection';
import { PricingSection } from './sections/PricingSection';
import { ProblemSolutionSection } from './sections/ProblemSolutionSection';
import { TeamSection } from './sections/TeamSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { UseCasesSection } from './sections/UseCasesSection';

const LandingPage: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const location = useLocation();
  const pageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGsapScrollAnimations(pageRef, progressRef);

  useEffect(() => {
    if (!location.hash) return;

    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1));
      target?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  return (
    <div ref={pageRef} className="min-h-screen bg-alabaster-100 text-ink-900 flex flex-col">
      {/* GSAP ScrollTrigger Top Progress Bar */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 h-[2px] bg-limevolt-400 origin-left z-[60] pointer-events-none"
        style={{ transform: 'scaleX(0)' }}
        aria-hidden="true"
      />
      <PageLoader />
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <DemoSection />
        <ProblemSolutionSection />
        <HowItWorksSection />
        <UseCasesSection />
        <PricingSection />
        <TeamSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>

      <FooterSection onOpenLegal={setLegalModal} />
      <BackToTop />
      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/product" element={<ProductPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
