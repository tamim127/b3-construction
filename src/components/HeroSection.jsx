import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { FallbackImage } from './FallbackImage';

export function HeroSection({ onRequestEstimate, onExploreServices }) {
  const { settings } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <section
      id="home"
      className="relative w-full bg-[#0b0b0b] border-b border-white/[0.16] overflow-hidden"
    >
      <div className="relative max-w-[1680px] mx-auto px-0 sm:px-5 lg:px-6">
        <div className="relative w-full lg:min-h-[680px] xl:min-h-[760px] flex flex-col lg:block overflow-hidden bg-[#0b0b0b]">
          {/* Hero Photo: stacked on mobile/tablet, full-bleed background on desktop */}
          <div className="relative w-full h-[250px] sm:h-[340px] md:h-[400px] lg:absolute lg:inset-0 lg:h-full overflow-hidden">
            <FallbackImage
              src={settings.heroImage}
              alt="Custom black metal building with white roll-up door built by B3 Construction in North Central Texas"
              loading="eager"
              fallbackLabel="B3 Construction Metal Building"
              className="w-full h-full object-cover object-[68%_bottom] sm:object-[65%_bottom] lg:object-[80%_bottom] block select-none"
            />
            {/* Mobile bottom fade into dark content panel */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b0b0b] via-[#0b0b0b]/60 to-transparent"
            />
            {/* Desktop subtle left-side readability vignette */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0b0b0b]/85 via-[#0b0b0b]/25 to-transparent"
            />
          </div>

          {/* Mobile & Tablet glowing orange divider */}
          <div aria-hidden="true" className="lg:hidden relative h-[2px] w-full bg-[#FF6A00]/80">
            <div className="absolute inset-0 bg-[#FFA45B] blur-[3px] opacity-80" />
          </div>

          {/* Desktop diagonal industrial dark panel + continuous glowing orange line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 pointer-events-none"
          >
            <div className="w-full h-full industrial-dark-texture hero-left-panel-clip" />

            <svg
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full hero-glow-pulse"
            >
              <defs>
                <filter id="b3-hero-glow" x="-30%" y="-20%" width="160%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <line
                x1="384.4"
                y1="0"
                x2="250"
                y2="1000"
                stroke="#FF6A00"
                strokeWidth="7"
                strokeOpacity="0.5"
                filter="url(#b3-hero-glow)"
              />
              <line
                x1="384.4"
                y1="0"
                x2="250"
                y2="1000"
                stroke="#FFA45B"
                strokeWidth="2.1"
                filter="url(#b3-hero-glow)"
              />
            </svg>

            {/* Bottom-left orange glow bar */}
            <div className="absolute bottom-0 left-0 w-[25%] h-[2px] bg-gradient-to-r from-[#FF6A00] via-[#FFA45B] to-transparent opacity-85" />
          </div>

          {/* Foreground Hero Content (real responsive HTML elements) */}
          <div className="relative z-10 px-4 py-9 sm:px-8 sm:py-12 lg:px-8 xl:px-12 lg:py-20 xl:py-24 lg:min-h-[680px] xl:min-h-[760px] flex items-center">
            <div
              aria-hidden="true"
              className="lg:hidden absolute inset-0 industrial-dark-texture pointer-events-none"
            />
            <div className="relative z-10 w-full lg:max-w-[29%] xl:max-w-[31%]">
              <motion.p
                {...fadeUp(0)}
                className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3.5 sm:mb-4 flex items-center gap-3"
              >
                <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
                {settings.heroEyebrow}
              </motion.p>

              <motion.h1
                {...fadeUp(0.08)}
                className="font-display font-bold italic uppercase tracking-[0.01em] leading-[0.98] text-[36px] sm:text-[50px] lg:text-[46px] xl:text-[60px] text-white"
              >
                <span className="block">{settings.heroHeadline1}</span>
                <span className="block">{settings.heroHeadline2}</span>
                <span className="block text-[#FF6A00]">{settings.heroHeadline3}</span>
              </motion.h1>

              <motion.div
                {...fadeUp(0.14)}
                aria-hidden="true"
                className="mt-5 mb-5 w-40 sm:w-48 h-[2px] bg-gradient-to-r from-[#FF6A00] via-[#FFA45B] to-transparent"
              />

              <motion.p
                {...fadeUp(0.18)}
                className="text-[15px] sm:text-base lg:text-[15px] xl:text-[17px] leading-relaxed text-[#D5D5D5] max-w-[38ch]"
              >
                {settings.heroSubtitle}
              </motion.p>

              <motion.div
                {...fadeUp(0.24)}
                className="mt-7 sm:mt-8 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center gap-3 sm:gap-4"
              >
                <button
                  type="button"
                  onClick={onRequestEstimate}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FF6A00] hover:bg-[#FF8126] text-white font-display text-sm sm:text-[15px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 cursor-pointer"
                >
                  <span>{settings.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onExploreServices}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-white/25 hover:border-[#FF6A00] bg-white/[0.04] hover:bg-white/[0.08] text-white font-display text-sm sm:text-[15px] font-semibold tracking-[0.12em] uppercase transition-colors duration-200 cursor-pointer"
                >
                  <span>{settings.heroSecondaryCta}</span>
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
