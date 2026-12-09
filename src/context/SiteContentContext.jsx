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
  servicesEyebrow: 'WHAT WE DO',
  servicesTitle: 'FROM THE GROUND UP.',
  servicesSubtitle:
    "Whether you're building on raw land, improving a working ranch or adding to an existing property, B3 Construction offers the experience and capabilities to handle a wide range of construction, welding and land improvement projects.",
  servicesHomeCta: 'EXPLORE OUR SERVICES',
  aboutEyebrow: 'THE PEOPLE BEHIND B3',
  aboutTitle: 'ROOTED IN FAITH.\nBUILT ON HARD WORK.',
  aboutParagraph1:
    "Based in Jacksboro, Texas, B3 Construction is a family-owned construction and welding company founded by Mason Butler. With over a decade of hands-on industry experience, we've built our business around hard work, integrity and taking pride in what we leave behind.",
  aboutParagraph2:
    'From working ranches to residential and commercial properties, we understand that every piece of land serves a different purpose. Our job is to build something that works for yours.',
  aboutImage: 'https://static.wixstatic.com/media/81bfa3_bc515ea0ce8d48b4ab57f4fa990302a1~mv2.jpg',
  aboutSecondaryImage: 'https://static.wixstatic.com/media/81bfa3_6e12f094c8d8427ab9f8e44456957059~mv2.jpg',
  aboutSecondaryCaption: 'Mason & Sydney Butler · Owners, B3 Construction, LLC',
  aboutGalleryImage3: 'https://static.wixstatic.com/media/81bfa3_2b3a66a4e70b4900beea42c1d3dde5f7~mv2.jpg',
  aboutPillar1Title: 'STRUCTURAL STEEL',
  aboutPillar1Desc: 'Heavy-gauge framing built for real-world load and weather demands.',
  aboutPillar2Title: 'TURNKEY SITE PREP',
  aboutPillar2Desc: 'Clearing, pad grading, and entrance access coordinated under one roof.',
  aboutPillar3Title: 'DIRECT COMMUNICATION',
  aboutPillar3Desc: 'Straightforward scopes, clean jobsites, and responsive project updates.',
  aboutCtaLabel: 'MORE ABOUT B3',
  aboutPageSubtitle:
    'Meet Mason & Sydney Butler and the crew behind B3 Construction—family-owned in Jacksboro, Texas since 2022.',
  whyEyebrow: 'WHY B3 CONSTRUCTION',
  whyTitle: 'WHO YOU BUILD WITH MATTERS.',
  whySubtitle:
    "Hiring a contractor is a big decision. You want someone who understands what you're trying to accomplish, knows the work and takes responsibility for the finished product.",
  stat1Value: '130+',
  stat1Label: 'Projects Completed',
  stat2Value: '10+',
  stat2Label: 'Years of Industry Experience',
  stat3Value: '2022',
  stat3Label: 'Family-Owned Since',
  stat4Value: 'JACKSBORO, TX',
  stat4Label: 'Locally Owned & Operated',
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
          aboutGalleryImage3: resolveWixImageUrl(
            cms.settings?.aboutGalleryImage3,
            DEFAULT_SETTINGS.aboutGalleryImage3,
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
