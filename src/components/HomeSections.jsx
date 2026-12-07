import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeftRight, ArrowRight, ArrowUpRight, Phone } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { FallbackImage } from './FallbackImage';

export function HomeStatsStrip() {
  const { settings, projects, services } = useSiteContent();
  const stats = [
    { value: `${projects.length}+`, label: 'COMPLETED PROJECT PHOTOS' },
    { value: `${services.length}`, label: 'CORE CONSTRUCTION SERVICES' },
    { value: 'JACK COUNTY', label: '& SURROUNDING TEXAS COUNTIES' },
    { value: settings.contactPhone || '940-229-1186', label: 'CALL OR TEXT FOR ESTIMATES' },
  ];

  return (
    <section className="w-full bg-[#0b0b0b] border-b border-white/[0.16]">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6 grid grid-cols-2 lg:grid-cols-4 [&>*:nth-child(odd)]:border-r [&>*:nth-child(-n+2)]:border-b lg:[&>*]:border-b-0 lg:[&>*:not(:last-child)]:border-r border-white/[0.1]">
        {stats.map((item) => (
          <div key={item.label} className="py-4 px-3 sm:py-6 sm:px-6 border-white/[0.1]">
            <p className="font-display font-bold uppercase tracking-tight text-lg sm:text-2xl lg:text-3xl text-[#FF6A00] tabular-nums leading-tight">
              {item.value}
            </p>
            <p className="mt-1 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D5D5D5] leading-snug">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HomeIntroSection({ onLearnMore }) {
  const { settings } = useSiteContent();
  const [isSwapped, setIsSwapped] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const crewPhoto = {
    id: 'crew',
    src: settings.aboutImage,
    alt: 'B3 Construction crew on site in North Central Texas',
    fallbackLabel: 'B3 Construction Crew',
    badgeTitle: 'THE B3 CREW',
    caption: 'Our Field Crew · Built on Craftsmanship',
  };

  const ownersPhoto = {
    id: 'owners',
    src: settings.aboutSecondaryImage,
    alt: settings.aboutSecondaryCaption || 'Mason & Sydney Butler',
    fallbackLabel: 'Owners',
    badgeTitle: 'OWNERS',
    caption: settings.aboutSecondaryCaption || 'Mason & Sydney Butler · Owners, B3 Construction, LLC',
  };

  const hasSecondary = Boolean(settings.aboutSecondaryImage);
  const mainPhoto = hasSecondary && isSwapped ? ownersPhoto : crewPhoto;
  const insetPhoto = hasSecondary && isSwapped ? crewPhoto : ownersPhoto;

  const toggleSwap = () => {
    if (!hasSecondary) return;
    setIsSwapped((prev) => !prev);
  };

  return (
    <section className="relative w-full bg-[#141414] py-14 sm:py-20 lg:py-24 border-b border-white/[0.16] overflow-hidden">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={!shouldReduceMotion && { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
              {settings.aboutEyebrow}
            </p>
            <h2 className="font-display font-bold uppercase tracking-tight leading-[1.0] text-[32px] sm:text-[44px] lg:text-[54px] text-white text-balance">
              {settings.aboutTitle}
            </h2>
            <div className="mt-5 space-y-3.5 text-[15px] sm:text-base leading-relaxed text-[#D5D5D5] max-w-[60ch]">
              <p>{settings.aboutParagraph1}</p>
              <p>{settings.aboutParagraph2}</p>
            </div>

            <div className="mt-7 pt-6 border-t border-white/[0.14] grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <p className="font-display text-base font-semibold uppercase tracking-wide text-white">
                  {settings.aboutPillar1Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#929292]">
                  {settings.aboutPillar1Desc}
                </p>
              </div>
              <div>
                <p className="font-display text-base font-semibold uppercase tracking-wide text-white">
                  {settings.aboutPillar2Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#929292]">
                  {settings.aboutPillar2Desc}
                </p>
              </div>
              <div>
                <p className="font-display text-base font-semibold uppercase tracking-wide text-white">
                  {settings.aboutPillar3Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#929292]">
                  {settings.aboutPillar3Desc}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center justify-center gap-3 px-6 py-3.5 bg-[#FF6A00] hover:bg-[#FF8126] text-white font-display text-sm font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{settings.aboutCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={`tel:${(settings.contactPhone || '940-229-1186').replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/20 bg-[#101010] hover:border-[#FF6A00] text-white font-display text-sm font-semibold tracking-[0.1em] uppercase transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FF6A00]" aria-hidden="true" />
                <span>{settings.contactPhone}</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={!shouldReduceMotion && { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative aspect-[4/3] overflow-hidden bg-[#101010] border border-white/[0.16]"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={mainPhoto.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.72, x: '26%', y: '26%' }
                }
                animate={{ opacity: 1, scale: 1, x: '0%', y: '0%' }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.55, x: '30%', y: '30%' }
                }
                transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full"
              >
                <FallbackImage
                  src={mainPhoto.src}
                  alt={mainPhoto.alt}
                  loading="lazy"
                  fallbackLabel={mainPhoto.fallbackLabel}
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent pointer-events-none"
            />
            {hasSecondary && (
              <motion.button
                type="button"
                onClick={toggleSwap}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                aria-label={`Swap main photo to ${insetPhoto.fallbackLabel}`}
                className="hidden sm:block group absolute bottom-4 right-4 z-20 w-40 md:w-44 bg-[#101010]/95 border border-white/25 hover:border-[#FF6A00] p-1.5 shadow-2xl text-left transition-colors duration-300 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6A00]"
              >
                <div className="relative aspect-square overflow-hidden bg-[#171717]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.div
                      key={insetPhoto.id}
                      initial={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 1.32, x: '-22%', y: '-22%' }
                      }
                      animate={{ opacity: 1, scale: 1, x: '0%', y: '0%' }}
                      exit={
                        shouldReduceMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 1.28, x: '-18%', y: '-18%' }
                      }
                      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <FallbackImage
                        src={insetPhoto.src}
                        alt={insetPhoto.alt}
                        loading="lazy"
                        fallbackLabel={insetPhoto.fallbackLabel}
                        className="w-full h-full object-cover object-[center_20%] transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <span
                    aria-hidden="true"
                    className="absolute top-2 right-2 z-10 inline-flex items-center justify-center w-7 h-7 bg-black/70 border border-white/20 text-white group-hover:bg-[#FF6A00] group-hover:border-[#FF6A00] transition-colors duration-200"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <p className="mt-1 px-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FF6A00] text-center leading-tight">
                  {insetPhoto.caption}
                </p>
              </motion.button>
            )}
            <div className="absolute left-3 sm:left-4 bottom-3 sm:bottom-5 z-10">
              <span className="inline-block px-3 py-1 bg-[#101010]/85 border border-white/15 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FF6A00]">
                {settings.contactAddress}
              </span>
            </div>
          </motion.div>
          {hasSecondary && (
            <button
              type="button"
              onClick={toggleSwap}
              aria-label={`Swap main photo to ${insetPhoto.fallbackLabel}`}
              className="sm:hidden w-full bg-[#101010] border border-white/15 hover:border-[#FF6A00] active:scale-[0.99] p-3 flex items-center gap-3.5 text-left transition-all cursor-pointer"
            >
              <div className="relative w-16 h-16 shrink-0 overflow-hidden bg-[#171717] border border-white/15">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={insetPhoto.id}
                    initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.25 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <FallbackImage
                      src={insetPhoto.src}
                      alt={insetPhoto.alt}
                      loading="lazy"
                      fallbackLabel={insetPhoto.fallbackLabel}
                      className="w-full h-full object-cover object-[center_20%]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF6A00] flex items-center gap-1.5">
                  <span>{insetPhoto.badgeTitle}</span>
                  <ArrowLeftRight className="w-3 h-3" aria-hidden="true" />
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#D5D5D5] leading-snug">
                  {insetPhoto.caption}
                </p>
              </div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export function HomeFeaturedServices({ onViewAllServices, onSelectService }) {
  const { settings, services } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full bg-[#101010] py-14 sm:py-20 lg:py-24 border-b border-white/[0.16]">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div>
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
            <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
            {settings.servicesEyebrow}
          </p>
          <h2 className="font-display font-bold uppercase tracking-tight leading-[1.02] text-[30px] sm:text-[42px] lg:text-[52px] text-white">
            {settings.servicesTitle}
          </h2>
          <p className="mt-3 max-w-[54ch] text-sm leading-relaxed text-[#D5D5D5]">
            {settings.servicesSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAllServices}
          className="inline-flex items-center justify-center gap-2.5 px-5 py-3 border border-[#FF6A00] bg-transparent hover:bg-[#FF6A00] text-white font-display text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <span>OUR SERVICES PAGE</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service, index) => (
          <motion.button
            key={service.id}
            type="button"
            onClick={() => onSelectService(service.shortLabel)}
            initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group relative h-[300px] sm:h-[330px] overflow-hidden bg-[#171717] text-left border border-white/[0.12] hover:border-[#FF6A00] transition-colors cursor-pointer"
          >
            <FallbackImage
              src={service.image}
              alt={service.alt}
              loading="lazy"
              fallbackLabel={service.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15"
            />
            <div className="relative z-10 flex items-center justify-between p-5">
              <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#D5D5D5]">
                0{index + 1}
              </span>
              <span className="inline-flex items-center justify-center w-9 h-9 bg-[#101010]/70 border border-white/20 text-white group-hover:bg-[#FF6A00] group-hover:border-[#FF6A00] transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 z-10 p-5">
              <h3 className="font-display font-bold uppercase tracking-[0.04em] text-xl text-white">
                {service.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#D5D5D5] line-clamp-2">
                {service.description}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}

export function HomeProjectsPreview({ onViewProjects }) {
  const { settings, projects } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();

  // Pick 8 diverse projects across categories for a strong Home showcase
  const picks = [];
  const seenCats = new Set();
  for (const p of projects) {
    if (!seenCats.has(p.category)) {
      picks.push(p);
      seenCats.add(p.category);
    }
  }
  for (const p of projects) {
    if (picks.length >= 8) break;
    if (!picks.includes(p)) picks.push(p);
  }

  return (
    <section className="relative w-full bg-[#171717] py-14 sm:py-20 lg:py-24 border-b border-white/[0.16]">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div>
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
            <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
            {settings.projectsEyebrow}
          </p>
          <h2 className="font-display font-bold uppercase tracking-tight leading-[1.02] text-[30px] sm:text-[42px] lg:text-[52px] text-white">
            {settings.featuredProjectsTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={onViewProjects}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#FF6A00] hover:bg-[#FF8126] text-white font-display text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <span>VIEW ALL {projects.length} PROJECTS</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {picks.map((project, idx) => (
          <motion.button
            key={project.id}
            type="button"
            onClick={onViewProjects}
            initial={!shouldReduceMotion && { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: (idx % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group relative aspect-[4/3] overflow-hidden bg-[#101010] border border-white/[0.14] hover:border-[#FF6A00] text-left transition-colors cursor-pointer"
          >
            <FallbackImage
              src={project.image}
              alt={project.alt}
              loading="lazy"
              fallbackLabel={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF6A00]">
                {project.category}
              </p>
              <h3 className="mt-1 font-display font-bold uppercase tracking-wide text-sm text-white leading-snug line-clamp-1">
                {project.title}
              </h3>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
