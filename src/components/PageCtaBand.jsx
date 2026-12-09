import { ArrowRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export function PageCtaBand({
  eyebrow,
  title,
  subtitle,
  primaryLabel,
  onPrimaryClick,
  secondaryLabel,
  onSecondaryClick,
}) {
  const { settings } = useSiteContent();

  return (
    <section className="relative w-full bg-[#121212] py-12 sm:py-18 lg:py-20 border-b border-white/[0.16] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 15% 50%, rgba(255,106,0,0.12), transparent 45%)',
        }}
      />
      <div className="relative z-10 max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-7 sm:gap-8">
        <div>
          <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
            <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
            {eyebrow || settings.contactEyebrow}
          </p>
          <h2 className="font-display font-bold uppercase tracking-tight leading-[1.0] text-[28px] sm:text-[42px] lg:text-[48px] text-white">
            {title || settings.contactTitle}
          </h2>
          <p className="mt-3 max-w-[58ch] text-sm sm:text-[15px] leading-relaxed text-[#D5D5D5]">
            {subtitle || settings.contactSubtitle}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0 w-full sm:w-auto">
          {secondaryLabel && onSecondaryClick && (
            <button
              type="button"
              onClick={onSecondaryClick}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-white/25 bg-[#171717] hover:border-[#FF6A00] hover:text-[#FF6A00] text-white font-display text-sm font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>{secondaryLabel}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onPrimaryClick}
            className="inline-flex items-center justify-center gap-3 px-7 py-3.5 bg-[#FF6A00] hover:bg-[#FF8126] text-white font-display text-sm sm:text-[15px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>{primaryLabel || settings.heroPrimaryCta}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
