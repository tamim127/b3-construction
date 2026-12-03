import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { FallbackImage } from './FallbackImage';

function ServiceCard({ service, index, onSelect, shouldReduceMotion }) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      initial={!shouldReduceMotion && { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative w-full h-[320px] sm:h-[360px] lg:h-[380px] overflow-hidden bg-[#171717] text-left border border-white/[0.12] hover:border-[#FF6A00]/80 transition-colors duration-500 cursor-pointer focus-visible:outline-[#FF6A00]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <FallbackImage
          src={service.image}
          alt={service.alt}
          loading="lazy"
          fallbackLabel={service.title}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b]/95 via-[#101010]/45 to-[#101010]/20 group-hover:from-[#0b0b0b]/90 group-hover:via-[#101010]/25 group-hover:to-transparent transition-opacity duration-500"
      />

      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-16 h-full pointer-events-none overflow-hidden"
      >
        <div className="w-[2px] h-[140%] bg-white/15 group-hover:bg-[#FF6A00]/60 rotate-[14deg] origin-top-right translate-x-6 -translate-y-4 transition-colors duration-500" />
      </div>

      <div className="relative z-10 flex items-center justify-between p-5 sm:p-6">
        <span className="font-display text-xs font-semibold tracking-[0.2em] text-[#D5D5D5] tabular-nums">
          0{index + 1}
        </span>
        <span className="inline-flex items-center justify-center w-9 h-9 bg-[#101010]/70 border border-white/20 text-white group-hover:bg-[#FF6A00] group-hover:border-[#FF6A00] transition-all duration-300">
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6 transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className="mt-1 shrink-0 w-2 h-6 bg-[#FF6A00] -skew-x-[18deg] transition-all duration-500 group-hover:h-7 group-hover:bg-[#FF8126]"
          />
          <div>
            <h3 className="font-display font-bold uppercase tracking-[0.04em] text-xl sm:text-[22px] leading-tight text-white">
              {service.title}
            </h3>
            <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#D5D5D5] line-clamp-2 opacity-90 group-hover:opacity-100 transition-opacity duration-300">
              {service.description}
            </p>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export function ServicesSection({ onSelectService }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative w-full bg-[#101010] py-14 sm:py-20 lg:py-28 border-b border-white/[0.16]"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6 mb-10 sm:mb-12 lg:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
        <motion.div
          initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
            <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
            FEATURED SERVICES
          </p>
          <h2 className="font-display font-bold uppercase tracking-tight leading-[1.02] text-[32px] sm:text-[44px] md:text-[50px] lg:text-[58px] text-white text-balance">
            SPECIALIZED <span className="text-[#FF6A00]">BUILDING</span> SOLUTIONS
          </h2>
        </motion.div>

        <motion.p
          initial={!shouldReduceMotion && { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[44ch] text-sm sm:text-[15px] leading-relaxed text-[#D5D5D5]"
        >
          From ranch working facilities to clear-span steel buildings and complete site preparation,
          select any discipline below to request a tailored estimate.
        </motion.p>
      </div>

      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
          {SERVICES.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onSelect={() => onSelectService(service.shortLabel)}
              shouldReduceMotion={!!shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
