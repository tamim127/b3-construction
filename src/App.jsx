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
  const hash = window.location.hash.replace(/^#\/?|\/+$/g, '').toLowerCase();
  if (VALID_PAGES.includes(hash)) return hash;

  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (VALID_PAGES.includes(path)) return path;

  return 'home';
}

function getHashUrl(pageId) {
  const target = VALID_PAGES.includes(pageId) ? pageId : 'home';
  return target === 'home' ? '/#/' : `/#/${target}`;
}

function AppShell() {
  const { settings, services, projects } = useSiteContent();
  const [currentPage, setCurrentPage] = useState(resolvePageFromLocation);
  const [preselectedService, setPreselectedService] = useState('');

  useEffect(() => {
    const initialPage = resolvePageFromLocation();
    const expectedUrl = getHashUrl(initialPage);
    if (`${window.location.pathname}${window.location.hash}` !== expectedUrl) {
      window.history.replaceState({}, '', expectedUrl);
    }

    const handleLocationChange = () => {
      setCurrentPage(resolvePageFromLocation());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigate = (pageId) => {
    const target = VALID_PAGES.includes(pageId) ? pageId : 'home';
    const nextUrl = getHashUrl(target);
    if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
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
              bannerImage={settings.aboutImage}
              onNavigateHome={() => navigate('home')}
            />
            <AboutSection onDiscoverClick={() => navigate('services')} />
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
              bannerImage={services[0]?.image || settings.heroImage}
              onNavigateHome={() => navigate('home')}
            />
            <ServicesSection onSelectService={handleSelectService} />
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
              bannerImage={projects[0]?.image || settings.heroImage}
              onNavigateHome={() => navigate('home')}
            />
            <ProjectsSection onRequestEstimate={() => navigate('contact')} />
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
              bannerImage={settings.heroImage}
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
