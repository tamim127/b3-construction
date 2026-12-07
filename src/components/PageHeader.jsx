import { motion, useReducedMotion } from 'framer-motion';

export function PageHeader({ eyebrow, title, subtitle, breadcrumbLabel, onNavigateHome }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full bg-[#090909] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-[clamp(120px,8.5vw,156px)] lg:pb-20 border-b border-white/[0.16] overflow-hidden">
      {/* Subtle dark industrial grid & orange diagonal accent matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 82% 18%, rgba(255,106,0,0.16), transparent 44%), linear-gradient(125deg, transparent 58%, rgba(255,106,0,0.06) 72%, transparent 86%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[18%] w-[1px] h-[140%] bg-gradient-to-b from-[#FF6A00]/60 via-[#FF6A00]/20 to-transparent rotate-[22deg] origin-top"
      />

      <div className="relative z-10 max-w-[1680px] mx-auto px-4 sm:px-5 lg:px-6">
        <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#929292] mb-5">
          <button
            type="button"
            onClick={onNavigateHome}
            className="hover:text-[#FF6A00] transition-colors cursor-pointer"
          >
            HOME
          </button>
          <span aria-hidden="true" className="text-[#FF6A00]">
            /
          </span>
          <span className="text-white">{breadcrumbLabel}</span>
        </div>

        <motion.p
          initial={!shouldReduceMotion && { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3"
        >
          <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={!shouldReduceMotion && { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold uppercase tracking-tight leading-[0.98] text-[36px] sm:text-[52px] md:text-[62px] lg:text-[72px] text-white max-w-[18ch]"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={!shouldReduceMotion && { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-[62ch] text-sm sm:text-base leading-relaxed text-[#D5D5D5]"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
