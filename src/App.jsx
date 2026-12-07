import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SiteContentProvider, useSiteContent } from './context/SiteContentContext';
import { Navbar } from './components/Navbar';
import { PageHeader } from './components/PageHeader';
import { PageCtaBand } from './components/PageCtaBand';
import { HeroSection } from './components/HeroSection';
import {
  HomeFeaturedServices,
  HomeIntroSection,
  HomeProjectsPreview,
  HomeStatsStrip,
} from './components/HomeSections';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessSection } from './components/ProcessSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const VALID_PAGES = ['home', 'about', 'services', 'projects', 'contact'];

function resolvePageFromLocation() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (VALID_PAGES.includes(path)) return path;

  const hash = window.location.hash.replace(/^#\/?|\/+$/g, '').toLowerCase();
  if (VALID_PAGES.includes(hash)) return hash;

  return 'home';
}

function AppShell() {
  const { settings } = useSiteContent();
  const [currentPage, setCurrentPage] = useState(resolvePageFromLocation);
  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolvePageFromLocation());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (pageId) => {
    const target = VALID_PAGES.includes(pageId) ? pageId : 'home';
    const nextUrl = target === 'home' ? '/' : `/${target}`;
    if (window.location.pathname !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setCurrentPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectService = (serviceLabel) => {
    setPreselectedService(serviceLabel);
    navigate('contact');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return (
          <>
            <PageHeader
              eyebrow={settings.aboutEyebrow}
              title={settings.aboutTitle}
              subtitle={settings.aboutPageSubtitle}
              breadcrumbLabel="ABOUT US"
              onNavigateHome={() => navigate('home')}
            />
            <AboutSection onDiscoverClick={() => navigate('services')} hideHeader />
            <ProcessSection />
            <PageCtaBand
              secondaryLabel="VIEW OUR PROJECTS"
              onSecondaryClick={() => navigate('projects')}
              onPrimaryClick={() => navigate('contact')}
            />
          </>
        );

      case 'services':
        return (
          <>
            <PageHeader
              eyebrow={settings.servicesEyebrow}
              title={settings.servicesTitle}
              subtitle={settings.servicesSubtitle}
              breadcrumbLabel="OUR SERVICES"
              onNavigateHome={() => navigate('home')}
            />
            <ServicesSection onSelectService={handleSelectService} hideHeader />
            <PageCtaBand
              secondaryLabel="EXPLORE OUR WORK"
              onSecondaryClick={() => navigate('projects')}
              onPrimaryClick={() => navigate('contact')}
            />
          </>
        );

      case 'projects':
        return (
          <>
            <PageHeader
              eyebrow={settings.projectsEyebrow}
              title={settings.projectsTitle}
              subtitle={settings.projectsPageSubtitle}
              breadcrumbLabel="OUR PROJECTS"
              onNavigateHome={() => navigate('home')}
            />
            <ProjectsSection onRequestEstimate={() => navigate('contact')} hideHeader />
            <ReviewsSection />
            <PageCtaBand
              secondaryLabel="OUR SERVICES"
              onSecondaryClick={() => navigate('services')}
              onPrimaryClick={() => navigate('contact')}
            />
          </>
        );

      case 'contact':
        return (
          <>
            <PageHeader
              eyebrow={settings.contactEyebrow}
              title={settings.contactTitle}
              subtitle={settings.contactSubtitle}
              breadcrumbLabel="CONTACT US"
              onNavigateHome={() => navigate('home')}
            />
            <ContactSection preselectedService={preselectedService} hideHeader />
          </>
        );

      case 'home':
      default:
        return (
          <>
            <HeroSection onRequestEstimate={() => navigate('contact')} />
            <HomeStatsStrip />
            <HomeIntroSection onLearnMore={() => navigate('about')} />
            <HomeFeaturedServices
              onViewAllServices={() => navigate('services')}
              onSelectService={handleSelectService}
            />
            <HomeProjectsPreview onViewProjects={() => navigate('projects')} />
            <WhyChooseSection />
            <ReviewsSection />
            <PageCtaBand
              secondaryLabel="VIEW OUR PROJECTS"
              onSecondaryClick={() => navigate('projects')}
              onPrimaryClick={() => navigate('contact')}
            />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-clip bg-[#101010] text-white flex flex-col">
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        onRequestEstimate={() => navigate('contact')}
      />
      <main className="flex-1 w-full min-w-0 overflow-x-clip">{renderPage()}</main>
      <Footer onNavigate={navigate} onSelectService={handleSelectService} />
    </div>
  );
}

export function App() {
  return (
    <SiteContentProvider>
      <MotionConfig reducedMotion="user">
        <AppShell />
      </MotionConfig>
    </SiteContentProvider>
  );
}

export default App;
