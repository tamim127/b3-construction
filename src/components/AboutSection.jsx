import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowLeftRight, ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { FallbackImage } from './FallbackImage';

export function AboutSection({ onDiscoverClick, hideHeader = false }) {
  const { settings } = useSiteContent();
  const sectionRef = useRef(null);
  const [isSwapped, setIsSwapped] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const crewPhoto = {
    id: 'crew',
    src: settings.aboutImage,
    alt: 'B3 Construction crew standing in front of company work trucks and equipment',
    fallbackLabel: 'B3 Construction Crew',
    badgeTitle: 'THE B3 CREW',
    caption: 'Our Field Crew · Built on Craftsmanship',
  };

  const familyPhoto = {
    id: 'family',
    src: settings.aboutSecondaryImage,
    alt: settings.aboutSecondaryCaption || 'B3 Construction Family',
    fallbackLabel: 'B3 Family',
    badgeTitle: 'OUR ROOTS',
    caption: settings.aboutSecondaryCaption || 'Family-Owned & Operated · North Central Texas',
  };

  const hasSecondary = Boolean(settings.aboutSecondaryImage);
  const mainPhoto = hasSecondary && isSwapped ? familyPhoto : crewPhoto;
  const insetPhoto = hasSecondary && isSwapped ? crewPhoto : familyPhoto;

  const toggleSwap = () => {
    if (!hasSecondary) return;
    setIsSwapped((prev) => !prev);
  };
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduceMotion ? ['0%', '0%'] : ['-5%', '5%']
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-[#171717] py-14 sm:py-24 lg:py-32 border-b border-white/[0.16] overflow-hidden"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            {!hideHeader && (
              <>
                <motion.p
                  initial={!shouldReduceMotion && { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-4 flex items-center gap-3"
                >
                  <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
                  {settings.aboutEyebrow}
                </motion.p>

                <motion.h2
                  initial={!shouldReduceMotion && { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display font-bold uppercase tracking-tight leading-[1.0] text-[34px] sm:text-[48px] md:text-[54px] lg:text-[62px] text-white text-balance"
                >
                  {settings.aboutTitle}
                </motion.h2>
              </>
            )}

            <motion.div
              initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className={`${hideHeader ? '' : 'mt-6'} space-y-4 text-[15px] sm:text-base leading-relaxed text-[#D5D5D5] max-w-[60ch]`}
            >
              <p>{settings.aboutParagraph1}</p>
              <p>{settings.aboutParagraph2}</p>
            </motion.div>

            <motion.div
              initial={!shouldReduceMotion && { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 pt-7 border-t border-white/[0.16] grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              <div>
                <p className="font-display text-lg font-semibold uppercase tracking-wide text-white">
                  {settings.aboutPillar1Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#929292]">
                  {settings.aboutPillar1Desc}
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold uppercase tracking-wide text-white">
                  {settings.aboutPillar2Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#929292]">
                  {settings.aboutPillar2Desc}
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-semibold uppercase tracking-wide text-white">
                  {settings.aboutPillar3Title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#929292]">
                  {settings.aboutPillar3Desc}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={!shouldReduceMotion && { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9"
            >
              <button
                type="button"
                onClick={onDiscoverClick}
                className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#FF6A00] hover:bg-[#FF8126] text-white font-display text-sm sm:text-[15px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{settings.aboutCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </motion.div>
          </div>

          <div className="lg:col-span-6 relative min-h-[360px] sm:min-h-[440px] lg:min-h-[540px]">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3 -right-3 w-24 h-24 border-t-2 border-r-2 border-[#FF6A00] pointer-events-none z-10"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3 -left-3 w-24 h-24 border-b-2 border-l-2 border-white/25 pointer-events-none z-10"
            />
            <motion.div
              initial={!shouldReduceMotion && { opacity: 0, scale: 1.04 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 overflow-hidden bg-[#101010] border border-white/[0.16]"
            >
              <motion.div style={{ y: imageY }} className="relative w-full h-[112%] -mt-[6%]">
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
                      loading="eager"
                      fallbackLabel={mainPhoto.fallbackLabel}
                      className="w-full h-full object-cover object-[center_22%]"
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-transparent pointer-events-none"
              />
              {hasSecondary && (
                <motion.button
                  type="button"
                  onClick={toggleSwap}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -2 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  aria-label={`Swap main photo to ${insetPhoto.fallbackLabel}`}
                  className="hidden sm:block group absolute bottom-4 right-4 z-20 w-44 md:w-48 bg-[#101010]/95 border border-white/25 hover:border-[#FF6A00] p-1.5 shadow-2xl text-left transition-colors duration-300 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF6A00]"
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
                          className="w-full h-full object-cover object-[center_22%] transition-transform duration-500 ease-out group-hover:scale-105"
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
                  <p className="mt-1.5 px-1 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF6A00] text-center leading-tight">
                    {insetPhoto.caption}
                  </p>
                </motion.button>
              )}
            </motion.div>
          </div>
          {hasSecondary && (
            <button
              type="button"
              onClick={toggleSwap}
              aria-label={`Swap main photo to ${insetPhoto.fallbackLabel}`}
              className="sm:hidden w-full bg-[#101010] border border-white/15 hover:border-[#FF6A00] active:scale-[0.99] p-3 flex items-center gap-4 text-left transition-all cursor-pointer"
            >
              <div className="relative w-20 h-20 shrink-0 overflow-hidden bg-[#171717] border border-white/15">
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
                      className="w-full h-full object-cover object-[center_22%]"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6A00] flex items-center gap-1.5">
                  <span>{insetPhoto.badgeTitle}</span>
                  <ArrowLeftRight className="w-3 h-3" aria-hidden="true" />
                </p>
                <p className="mt-1 text-xs font-medium text-[#D5D5D5] leading-relaxed">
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
