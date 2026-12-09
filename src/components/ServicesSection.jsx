import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { FallbackImage } from './FallbackImage';

export function ServicesSection({ onSelectService }) {
  const { services } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();

  const scrollToService = (id) => {
    const el = document.getElementById(`service-detail-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      className="relative w-full bg-[#101010] border-b border-white/[0.16]"
    >
      {/* Quick Discipline Index Bar */}
      <div className="w-full bg-[#0c0c0c] border-b border-white/[0.12]">
        <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12 py-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {services.map((service, idx) => (
            <button
              key={service.id}
              type="button"
              onClick={() => scrollToService(service.id)}
              className="px-3.5 py-2 border border-white/15 bg-[#151515] hover:border-[#FF6A00] hover:text-[#FF6A00] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#D5D5D5] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span className="text-[#FF6A00] mr-1.5 tabular-nums">0{idx + 1}</span>
              {service.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Alternating Editorial Service Bands (1 dedicated section per service) */}
      <div className="divide-y divide-white/[0.12]">
        {services.map((service, index) => {
          const isReversed = index % 2 === 1;
          const isAltBg = index % 2 === 1;

          return (
            <div
              key={service.id}
              id={`service-detail-${service.id}`}
              className={`scroll-mt-24 py-12 sm:py-16 lg:py-20 ${
                isAltBg ? 'bg-[#141414]' : 'bg-[#101010]'
              }`}
            >
              <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                <motion.div
                  initial={!shouldReduceMotion && { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-[#0b0b0b] border border-white/[0.14] ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <FallbackImage
                    src={service.image}
                    alt={service.alt}
                    loading={index < 2 ? 'eager' : 'lazy'}
                    fallbackLabel={service.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 bg-black/75 border border-white/20 font-display text-xs font-bold tracking-[0.2em] text-[#FF6A00] tabular-nums">
                    0{index + 1} / 0{services.length}
                  </span>
                </motion.div>

                <motion.div
                  initial={!shouldReduceMotion && { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-5 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
                    <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
                    SERVICE 0{index + 1}
                  </p>
                  <h2 className="font-display font-bold uppercase tracking-tight leading-[1.0] text-3xl sm:text-4xl lg:text-5xl text-white">
                    {service.title}
                  </h2>
                  <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#D5D5D5] max-w-[50ch]">
                    {service.description}
                  </p>

                  <div className="mt-8 pt-6 border-t border-white/[0.12] flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.shortLabel)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-4 sm:px-6 py-3.5 bg-[#FF6A00] hover:bg-[#FF8126] text-white font-display text-sm font-semibold tracking-[0.12em] uppercase text-center sm:text-left whitespace-normal sm:whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>REQUEST ESTIMATE FOR {service.shortLabel}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
