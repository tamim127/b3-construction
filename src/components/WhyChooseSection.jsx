import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Hammer, Handshake, HardHat, Ruler, ShieldCheck } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

const ICON_MAP = {
  hammer: Hammer,
  shield: ShieldCheck,
  compass: Compass,
  ruler: Ruler,
  hardhat: HardHat,
  handshake: Handshake,
};

export function WhyChooseSection() {
  const { settings, whyChooseItems } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      className="relative w-full bg-[#101010] py-16 sm:py-24 lg:py-28 border-b border-white/[0.16]"
    >
      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <motion.div
          initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 lg:sticky lg:top-28"
        >
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
            <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
            {settings.whyEyebrow}
          </p>
          <h2 className="font-display font-bold uppercase tracking-tight leading-[1.0] text-[34px] sm:text-[48px] lg:text-[58px] text-white text-balance">
            {settings.whyTitle}
          </h2>
          <p className="mt-5 max-w-[44ch] text-[15px] sm:text-base leading-relaxed text-[#D5D5D5]">
            {settings.whySubtitle}
          </p>
        </motion.div>

        <div className="lg:col-span-7 divide-y divide-white/[0.14] border-t border-b border-white/[0.14]">
          {whyChooseItems.map((item, index) => {
            const IconComponent = ICON_MAP[item.iconName] || Hammer;
            return (
              <motion.article
                key={item.id}
                initial={!shouldReduceMotion && { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group py-7 sm:py-8 flex items-start gap-5 sm:gap-7"
              >
                <div className="shrink-0 flex flex-col items-center gap-2 pt-0.5">
                  <span className="font-display text-lg font-bold tracking-[0.14em] text-[#FF6A00] tabular-nums">
                    0{index + 1}
                  </span>
                  <div className="w-10 h-10 flex items-center justify-center bg-[#181818] border border-white/15 text-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-display font-bold uppercase tracking-[0.04em] text-xl sm:text-2xl text-white group-hover:text-[#FF6A00] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#D5D5D5] max-w-[60ch]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
