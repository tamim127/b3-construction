import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Phone, Play } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { FallbackImage } from './FallbackImage';

export function AboutSection({ onDiscoverClick }) {
  const { settings } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const slides = [
    {
      id: 'owners',
      src: settings.aboutSecondaryImage || settings.aboutImage,
      alt: settings.aboutSecondaryCaption || 'Mason & Sydney Butler, Owners of B3 Construction',
      eyebrow: 'FAMILY-OWNED LEADERSHIP',
      caption: settings.aboutSecondaryCaption || 'Mason & Sydney Butler · Owners, B3 Construction, LLC',
    },
    {
      id: 'crew',
      src: settings.aboutImage,
      alt: 'B3 Construction field crew standing with company trucks and equipment',
      eyebrow: 'THE B3 FIELD CREW',
      caption: 'One Experienced Crew · Dirt Work, Concrete, Welding & Steel',
    },
    {
      id: 'jobsite-roots',
      src:
        settings.aboutGalleryImage3 ||
        'https://static.wixstatic.com/media/81bfa3_2b3a66a4e70b4900beea42c1d3dde5f7~mv2.jpg',
      alt: 'Mason Butler welding on the jobsite with family',
      eyebrow: 'FAITH & FAMILY VALUES',
      caption: 'Built on Hard Work, Integrity & Pride in What We Leave Behind',
    },
    {
      id: 'ranch-family',
      src: 'https://static.wixstatic.com/media/81bfa3_db12053f13c748b49392efb6f5c29c51~mv2.jpg',
      alt: 'Butler family standing beside a North Central Texas ranch pond',
      eyebrow: 'JACKSBORO, TEXAS ROOTS',
      caption: 'Proudly Serving Jack & Surrounding Counties Since 2022',
    },
  ].filter((s) => Boolean(s.src));

  useEffect(() => {
    if (isPaused || shouldReduceMotion || slides.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isPaused, shouldReduceMotion, slides.length]);

  const goTo = (nextIdx, dir = 1) => {
    setDirection(dir);
    setActiveIndex((nextIdx + slides.length) % slides.length);
  };

  const currentSlide = slides[activeIndex] || slides[0];

  const milestones = [
    {
      tag: settings.stat2Value || '10+',
      title: 'YEARS HANDS-ON INDUSTRY EXPERIENCE',
      detail:
        'Over a decade of real-world welding, fabrication, concrete, dirt work, and structural building.',
    },
    {
      tag: settings.stat3Value || '2022',
      title: 'FOUNDED B3 CONSTRUCTION, LLC',
      detail:
        'Mason and Sydney Butler stepped out in faith to build a family-owned company rooted in integrity.',
    },
    {
      tag: settings.stat4Value || 'JACKSBORO, TX',
      title: 'SERVING JACK & SURROUNDING COUNTIES',
      detail:
        'Proudly partnering with ranches, homeowners, and commercial property owners across North Central Texas.',
    },
  ];

  return (
    <section
      id="about"
      className="relative w-full bg-[#141414] py-14 sm:py-20 lg:py-28 border-b border-white/[0.16] overflow-hidden"
    >
      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12 space-y-16 lg:space-y-24">
        {/* Top Story Split: Owners Narrative + Infinite-Loop Photo Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] flex items-center gap-3">
              <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
              MASON & SYDNEY BUTLER · OWNERS
            </p>

            <blockquote className="font-display font-bold uppercase tracking-tight leading-[1.05] text-2xl sm:text-3xl lg:text-4xl text-white border-l-2 border-[#FF6A00] pl-5">
              “We take pride in what we leave behind—building structures and land improvements that
              serve your property for decades.”
            </blockquote>

            <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#D5D5D5] max-w-[62ch]">
              <p>{settings.aboutParagraph1}</p>
              <p>{settings.aboutParagraph2}</p>
              <p className="text-sm text-[#BDBDBD]">
                We are very thankful for the guidance of our Lord Jesus Christ and every one of our
                loyal customers who trust our crew on their land.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDiscoverClick}
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#FF6A00] hover:bg-[#FF8126] text-white font-display text-sm font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={`tel:${(settings.contactPhone || '940-229-1186').replace(/[^0-9+]/g, '')}`}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/25 bg-[#101010] hover:border-[#FF6A00] text-white font-display text-sm font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                <Phone className="w-4 h-4 text-[#FF6A00]" aria-hidden="true" />
                <span>CALL OR TEXT {settings.contactPhone}</span>
              </a>
            </div>
          </motion.div>

          {/* Infinite Loop Photo Carousel */}
          <div
            className="lg:col-span-6 w-full"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0c0c0c] border border-white/[0.16] shadow-2xl">
              <AnimatePresence mode="popLayout" initial={false} custom={direction}>
                <motion.div
                  key={currentSlide.id}
                  custom={direction}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction > 0 ? '8%' : '-8%', scale: 1.02 }
                  }
                  animate={{ opacity: 1, x: '0%', scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: direction > 0 ? '-8%' : '8%', scale: 0.98 }
                  }
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full"
                >
                  <FallbackImage
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    loading="eager"
                    fallbackLabel={currentSlide.eyebrow}
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/25 pointer-events-none"
              />

              {/* Top Controls: Slide Counter & Pause/Play */}
              <div className="absolute top-4 inset-x-4 z-10 flex items-center justify-between">
                <span className="px-3 py-1 bg-black/70 border border-white/20 font-display text-xs font-semibold tracking-[0.18em] text-[#FF6A00] tabular-nums">
                  0{activeIndex + 1} / 0{slides.length}
                </span>
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                  className="inline-flex items-center justify-center w-9 h-9 bg-black/70 border border-white/20 hover:border-[#FF6A00] text-white hover:text-[#FF6A00] transition-colors cursor-pointer"
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Bottom Caption + Prev/Next Controls */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-6 flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FF6A00]">
                    {currentSlide.eyebrow}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-white leading-snug">
                    {currentSlide.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex - 1, -1)}
                    aria-label="Previous photo"
                    className="inline-flex items-center justify-center w-10 h-10 bg-black/70 border border-white/25 hover:border-[#FF6A00] hover:bg-[#FF6A00] text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex + 1, 1)}
                    aria-label="Next photo"
                    className="inline-flex items-center justify-center w-10 h-10 bg-black/70 border border-white/25 hover:border-[#FF6A00] hover:bg-[#FF6A00] text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip / Indicator */}
            <div className="mt-3 grid grid-cols-4 gap-2.5">
              {slides.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => goTo(idx, idx > activeIndex ? 1 : -1)}
                    aria-label={`View slide ${idx + 1}: ${slide.eyebrow}`}
                    className={`relative aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                      isCurrent
                        ? 'border-[#FF6A00] opacity-100 ring-1 ring-[#FF6A00]/60'
                        : 'border-white/15 opacity-55 hover:opacity-90'
                    }`}
                  >
                    <FallbackImage
                      src={slide.src}
                      alt=""
                      loading="lazy"
                      fallbackLabel={slide.eyebrow}
                      className="w-full h-full object-cover object-[center_20%]"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Company History & Roots Timeline */}
        <div className="pt-12 border-t border-white/[0.14]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {milestones.map((m) => (
              <div key={m.title} className="border-l-2 border-[#FF6A00]/70 pl-5">
                <p className="font-display font-bold uppercase text-3xl sm:text-4xl text-[#FF6A00] tabular-nums">
                  {m.tag}
                </p>
                <h3 className="mt-2 font-display font-bold uppercase tracking-[0.04em] text-lg text-white">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#BDBDBD]">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
