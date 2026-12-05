import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { FallbackImage } from './FallbackImage';

export function AboutSection({ onDiscoverClick }) {
  const { settings } = useSiteContent();
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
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

            <motion.div
              initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 space-y-4 text-[15px] sm:text-base leading-relaxed text-[#D5D5D5] max-w-[60ch]"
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
              <motion.div style={{ y: imageY }} className="w-full h-[112%] -mt-[6%]">
                <FallbackImage
                  src={settings.aboutImage}
                  alt="B3 Construction crew standing in front of company work trucks and equipment"
                  loading="eager"
                  fallbackLabel="B3 Construction Crew"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101010]/65 via-transparent to-transparent pointer-events-none"
              />
              {settings.aboutSecondaryImage && (
                <div className="hidden sm:block absolute bottom-4 right-4 z-20 w-44 md:w-48 bg-[#101010]/95 border border-white/25 p-1.5 shadow-2xl">
                  <div className="aspect-square overflow-hidden bg-[#171717]">
                    <FallbackImage
                      src={settings.aboutSecondaryImage}
                      alt={settings.aboutSecondaryCaption || 'B3 Construction Family'}
                      loading="lazy"
                      fallbackLabel="B3 Family"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <p className="mt-1.5 px-1 pb-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF6A00] text-center leading-tight">
                    {settings.aboutSecondaryCaption || 'Family-Owned & Operated'}
                  </p>
                </div>
              )}
            </motion.div>
          </div>
          {settings.aboutSecondaryImage && (
            <div className="sm:hidden bg-[#101010] border border-white/15 p-3 flex items-center gap-4">
              <div className="w-20 h-20 shrink-0 overflow-hidden bg-[#171717] border border-white/15">
                <FallbackImage
                  src={settings.aboutSecondaryImage}
                  alt={settings.aboutSecondaryCaption || 'B3 Construction Family'}
                  loading="lazy"
                  fallbackLabel="B3 Family"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FF6A00]">
                  OUR ROOTS
                </p>
                <p className="mt-1 text-xs font-medium text-[#D5D5D5] leading-relaxed">
                  {settings.aboutSecondaryCaption || 'Family-Owned & Operated · North Central Texas'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
