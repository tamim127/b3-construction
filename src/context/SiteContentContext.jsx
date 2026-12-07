import { createContext, useContext, useEffect, useState } from 'react';
import {
  ABOUT_IMAGE,
  HERO_IMAGE,
  LOGO_IMAGE,
  PROCESS_STEPS,
  PROJECT_CATEGORIES,
  PROJECTS,
  REVIEWS,
  SERVICES,
  WHY_CHOOSE_ITEMS,
} from '../data/siteData';
import { fetchAllCmsContent, resolveWixImageUrl } from '../lib/wix';

const DEFAULT_SETTINGS = {
  brandName: 'B3 Construction',
  logoImage: LOGO_IMAGE,
  heroEyebrow: 'NORTH CENTRAL TEXAS',
  heroHeadline1: 'YOUR LAND.',
  heroHeadline2: 'YOUR VISION.',
  heroHeadline3: 'BUILT BY B3.',
  heroSubtitle:
    'Custom metal buildings, ranch improvements and property construction across North Central Texas.',
  heroPrimaryCta: 'REQUEST AN ESTIMATE',
  heroSecondaryCta: 'EXPLORE SERVICES',
  heroImage: HERO_IMAGE,
  servicesEyebrow: 'FEATURED SERVICES',
  servicesTitle: 'SPECIALIZED BUILDING SOLUTIONS',
  servicesSubtitle:
    'From ranch working facilities to clear-span steel buildings and complete site preparation, select any discipline below to request a tailored estimate.',
  aboutEyebrow: 'ABOUT B3 CONSTRUCTION',
  aboutTitle: 'FAMILY-OWNED. BUILT ON FAITH & CRAFTSMANSHIP.',
  aboutParagraph1:
    'My name is Mason Butler and my wife is Sydney Butler—proud owners of B3 Construction, LLC. B3 Construction had always been a dream of ours, and 3 years ago we made a bold move to make it happen.',
  aboutParagraph2:
    'We are very thankful for the guidance of our Lord Jesus Christ and every one of our loyal customers across Jack and surrounding counties. From custom metal buildings and carports to ranch fencing, gates, and site prep, we build with integrity and pride.',
  aboutImage: ABOUT_IMAGE,
  aboutSecondaryImage: '',
  aboutSecondaryCaption: 'Mason & Sydney Butler · Owners, B3 Construction, LLC',
  aboutPillar1Title: 'STRUCTURAL STEEL',
  aboutPillar1Desc: 'Heavy-gauge framing built for real-world load and weather demands.',
  aboutPillar2Title: 'TURNKEY SITE PREP',
  aboutPillar2Desc: 'Clearing, pad grading, and entrance access coordinated under one roof.',
  aboutPillar3Title: 'DIRECT COMMUNICATION',
  aboutPillar3Desc: 'Straightforward scopes, clean jobsites, and responsive project updates.',
  aboutCtaLabel: 'DISCOVER OUR COMPANY',
  aboutPageSubtitle:
    'Learn about Mason & Sydney Butler, our Jack County roots, structural steel standards, and how we build.',
  whyEyebrow: 'THE B3 STANDARD',
  whyTitle: 'WHY CHOOSE B3 CONSTRUCTION?',
  whySubtitle:
    'Six core commitments guide how we plan, fabricate, grade, and deliver every project on your property.',
  projectsEyebrow: 'OUR WORK',
  projectsTitle: 'BUILT WITH PURPOSE. BUILT TO LAST.',
  projectsSubtitle: 'Real B3 Construction builds · Hover to pause · Select any build for specs',
  projectsPageSubtitle:
    'Explore completed metal buildings, fences, gates, carports, awnings, outdoor kitchens, decks, and ranch projects.',
  featuredProjectsTitle: 'FEATURED RECENT BUILDS',
  projectsCtaLabel: 'EXPLORE ALL PROJECTS',
  mediaEyebrow: 'PROJECT MEDIA',
  mediaTitle: 'PICTURES & VIDEO.',
  mediaSubtitle:
    'Browse project photography now, with room for jobsite walkthroughs and final-build videos as your portfolio grows.',
  processEyebrow: 'HOW WE BUILD',
  processTitle: 'YOUR PROJECT. OUR PROCESS.',
  reviewsEyebrow: 'CLIENT REVIEWS',
  reviewsTitle: 'TRUST BUILT THROUGH EVERY PROJECT.',
  reviewBadgeLabel: 'Verified Client',
  contactEyebrow: 'GET STARTED',
  contactTitle: 'READY TO BUILD YOUR NEXT PROJECT?',
  contactSubtitle: 'Tell us about your project and let our team help you take the next step.',
  contactNote:
    'Share your target dimensions, building category, and property location to discuss site requirements, timelines, and custom options.',
  contactPhone: '940-229-1186',
  contactEmail: 'estimates@b3construction.example',
  contactAddress: 'Jack & Surrounding Counties, North Central Texas',
  contactHours: 'Mon – Fri: 7:00 AM – 5:00 PM',
  footerTagline: 'BUILT FOR STRENGTH · ENGINEERED TO ENDURE',
  footerDescription:
    'Delivering quality metal buildings, custom structures, ranch facilities, entrance gates, and site preparation built to last.',
  privacyPolicyText:
    'Information submitted through the B3 Construction estimate request form is securely processed via Wix CRM solely to respond to your project inquiry and provide construction estimates.',
  termsText:
    'Project specifications, timelines, and site estimates provided through this website are subject to on-site evaluation and formal project agreement with B3 Construction.',
};

const DEFAULT_VALUE = {
  settings: DEFAULT_SETTINGS,
  services: SERVICES,
  projects: PROJECTS,
  projectCategories: PROJECT_CATEGORIES,
  whyChooseItems: WHY_CHOOSE_ITEMS,
  processSteps: PROCESS_STEPS,
  reviews: REVIEWS,
  isLiveCmsLoaded: false,
};

const SiteContentContext = createContext(DEFAULT_VALUE);

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_VALUE);

  useEffect(() => {
    let active = true;

    const loadFromWix = async () => {
      try {
        const cms = await fetchAllCmsContent();
        if (!active) return;

        const mergedSettings = {
          ...DEFAULT_SETTINGS,
          ...(cms.settings || {}),
          logoImage: resolveWixImageUrl(cms.settings?.logoImage, DEFAULT_SETTINGS.logoImage),
          heroImage: resolveWixImageUrl(cms.settings?.heroImage, DEFAULT_SETTINGS.heroImage),
          aboutImage: resolveWixImageUrl(cms.settings?.aboutImage, DEFAULT_SETTINGS.aboutImage),
          aboutSecondaryImage: resolveWixImageUrl(
            cms.settings?.aboutSecondaryImage,
            DEFAULT_SETTINGS.aboutSecondaryImage,
          ),
        };

        const mappedServices =
          cms.services.length > 0
            ? cms.services.map((s, idx) => ({
                id: s.slug || s._id || `service-${idx}`,
                title: s.title || '',
                shortLabel: s.shortLabel || s.title || '',
                description: s.description || '',
                image: resolveWixImageUrl(s.image, SERVICES[idx % SERVICES.length]?.image || ''),
                alt: s.alt || s.title || 'B3 Construction Service',
              }))
            : SERVICES;

        const mappedProjects =
          cms.projects.length > 0
            ? cms.projects.map((p, idx) => ({
                id: p.slug || p._id || `project-${idx}`,
                row: Number(p.row) || ((idx % 3) + 1),
                title: p.title || '',
                category: p.category || 'Metal Buildings',
                location: p.location || 'North Central Texas',
                dimensions: p.dimensions || '',
                framing: p.framing || '',
                finish: p.finish || '',
                description: p.description || '',
                image: resolveWixImageUrl(p.image, PROJECTS[idx % PROJECTS.length]?.image || ''),
                alt: p.alt || p.title || 'B3 Construction Project',
                video: p.video || '',
              }))
            : PROJECTS;

        const dynamicCategories = [
          'All',
          ...Array.from(new Set(mappedProjects.map((p) => p.category).filter(Boolean))),
        ];

        const mappedWhy =
          cms.whyItems.length > 0
            ? cms.whyItems.map((w, idx) => ({
                id: w.slug || w._id || `why-${idx}`,
                title: w.title || '',
                description: w.description || '',
                iconName: w.iconName || 'hammer',
              }))
            : WHY_CHOOSE_ITEMS;

        const mappedProcess =
          cms.processSteps.length > 0
            ? cms.processSteps.map((step, idx) => ({
                number: step.number || `0${idx + 1}`,
                title: step.title || '',
                description: step.description || '',
              }))
            : PROCESS_STEPS;

        const mappedReviews =
          cms.reviews.length > 0
            ? cms.reviews.map((r, idx) => ({
                id: r._id || `rev-${idx}`,
                name: r.name || 'Client',
                role: r.role || 'Property Owner',
                projectLabel: r.projectLabel || 'Custom Build',
                quote: r.quote || '',
                avatar: resolveWixImageUrl(r.avatar, ''),
                initials:
                  r.initials ||
                  (r.name || 'B3')
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)
                    .toUpperCase(),
                rating: Number(r.rating) || 5,
              }))
            : REVIEWS;

        setContent({
          settings: mergedSettings,
          services: mappedServices,
          projects: mappedProjects,
          projectCategories: dynamicCategories.length > 1 ? dynamicCategories : PROJECT_CATEGORIES,
          whyChooseItems: mappedWhy,
          processSteps: mappedProcess,
          reviews: mappedReviews,
          isLiveCmsLoaded: true,
        });
      } catch {
        // Gracefully keep default content if Wix API is unreachable
      }
    };

    loadFromWix();

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        loadFromWix();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      active = false;
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
