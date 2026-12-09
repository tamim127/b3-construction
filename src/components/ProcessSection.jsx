import { motion, useReducedMotion } from 'framer-motion';
import { useSiteContent } from '../context/SiteContentContext';

export function ProcessSection() {
  const { settings, processSteps } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="relative w-full bg-[#101010] py-14 sm:py-24 lg:py-32 border-b border-white/[0.16]"
    >
      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-14 lg:mb-16"
        >
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
            <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
            {settings.processEyebrow}
          </p>
          <h2 className="font-display font-bold uppercase tracking-tight leading-[1.02] text-[32px] sm:text-[46px] md:text-[52px] lg:text-[60px] text-white text-balance">
            {settings.processTitle}
          </h2>
        </motion.div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-0 right-0 h-[1px] bg-white/[0.16]"
          >
            <motion.div
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full bg-[#FF6A00] origin-left"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={!shouldReduceMotion && { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col"
              >
                <div className="relative z-10 flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 flex items-center justify-center bg-[#171717] border border-[#FF6A00]/80 text-[#FF6A00] font-display font-bold text-2xl tracking-wider tabular-nums shadow-lg">
                    {step.number}
                  </div>
                  <div
                    aria-hidden="true"
                    className="lg:hidden flex-1 h-[1px] bg-white/[0.16]"
                  />
                </div>

                <div className="flex-1 bg-[#171717] border border-white/[0.14] p-6 sm:p-7">
                  <h3 className="font-display font-bold uppercase tracking-[0.06em] text-xl text-white mb-3">
                    {step.number} – {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#929292]">{step.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
