import { motion, useReducedMotion } from 'framer-motion';

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbLabel,
  bannerImage,
  onNavigateHome,
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative w-full bg-[#090909] pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-[clamp(124px,8.5vw,160px)] lg:pb-24 border-b border-white/[0.16] overflow-hidden">
      {/* Right-side feathered jobsite photo backdrop */}
      {bannerImage && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[62%] overflow-hidden"
          style={{
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.28) 32%, rgba(0,0,0,0.72) 100%)',
            maskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.28) 32%, rgba(0,0,0,0.72) 100%)',
          }}
        >
          <img
            src={bannerImage}
            alt=""
            className="w-full h-full object-cover object-center opacity-55 sm:opacity-65 scale-[1.03]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/45 to-[#090909]/75" />
        </div>
      )}

      {/* Cinematic diagonal orange light streak matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 25%, rgba(255,112,24,0.16), transparent 46%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -top-10 right-[34%] w-[2px] h-[160%] bg-gradient-to-b from-[#FFD19A] via-[#FF7900] to-transparent rotate-[20deg] origin-top opacity-80 shadow-[0_0_18px_rgba(255,121,0,0.65)]"
      />

      <div className="relative z-10 max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12">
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
          className="font-display font-bold uppercase tracking-tight leading-[0.98] text-[36px] sm:text-[52px] md:text-[62px] lg:text-[74px] text-white max-w-[16ch] whitespace-pre-line"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={!shouldReduceMotion && { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 max-w-[58ch] text-sm sm:text-base leading-relaxed text-[#E0E0E0]"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
