import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Hammer, Handshake, HardHat, Ruler, ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/siteData';

const ICON_MAP = {
  hammer: Hammer,
  shield: ShieldCheck,
  compass: Compass,
  ruler: Ruler,
  hardhat: HardHat,
  handshake: Handshake,
};

export function WhyChooseSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="why-us"
      className="relative w-full bg-[#101010] py-14 sm:py-24 lg:py-32 border-b border-white/[0.16]"
    >
      <div className="max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-14">
          <motion.div
            initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
              THE B3 STANDARD
            </p>
            <h2 className="font-display font-bold uppercase tracking-tight leading-[1.02] text-[32px] sm:text-[46px] md:text-[52px] lg:text-[60px] text-white text-balance">
              WHY CHOOSE <span className="text-[#FF6A00]">B3 CONSTRUCTION?</span>
            </h2>
          </motion.div>

          <motion.p
            initial={!shouldReduceMotion && { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[44ch] text-sm sm:text-[15px] leading-relaxed text-[#D5D5D5]"
          >
            Six core commitments guide how we plan, fabricate, grade, and deliver every project on
            your property.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {WHY_CHOOSE_ITEMS.map((item, index) => {
            const IconComponent = ICON_MAP[item.iconName];
            return (
              <motion.article
                key={item.id}
                initial={!shouldReduceMotion && { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative bg-[#171717] border border-white/[0.14] hover:border-[#FF6A00] p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1.5"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 left-0 w-0 h-[2px] bg-[#FF6A00] group-hover:w-full transition-all duration-400"
                />

                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#242424] border border-white/10 text-[#FF6A00] group-hover:bg-[#FF6A00] group-hover:text-white transition-all duration-300">
                    <IconComponent
                      className="w-5 h-5 transition-transform duration-300 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-display text-sm font-semibold tracking-[0.18em] text-[#929292] group-hover:text-[#FF6A00] tabular-nums transition-colors duration-300">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-display font-bold uppercase tracking-[0.04em] text-xl text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#D5D5D5]">{item.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
