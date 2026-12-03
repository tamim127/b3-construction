import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SiteContentProvider } from './context/SiteContentContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [preselectedService, setPreselectedService] = useState('');

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (serviceLabel) => {
    setPreselectedService(serviceLabel);
    scrollToSection('contact');
  };

  return (
    <SiteContentProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#101010] text-white flex flex-col">
          <Navbar onRequestEstimate={() => scrollToSection('contact')} />
          <main className="flex-1">
            <HeroSection
              onRequestEstimate={() => scrollToSection('contact')}
              onExploreServices={() => scrollToSection('services')}
            />
            <ServicesSection onSelectService={handleSelectService} />
            <AboutSection onDiscoverClick={() => scrollToSection('why-us')} />
            <WhyChooseSection />
            <ProjectsSection />
            <ProcessSection />
            <ReviewsSection />
            <ContactSection preselectedService={preselectedService} />
          </main>
          <Footer onSelectService={handleSelectService} />
        </div>
      </MotionConfig>
    </SiteContentProvider>
  );
}

export default App;
