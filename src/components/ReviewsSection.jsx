import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { FallbackImage } from './FallbackImage';

export function ReviewsSection() {
  const { settings, reviews } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(3);
      } else if (window.innerWidth >= 640) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, []);

  const maxIndex = Math.max(0, reviews.length - visibleCount);

  useEffect(() => {
    setCurrentIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const translatePct = (currentIndex * 100) / visibleCount;

  return (
    <section
      id="reviews"
      className="relative w-full bg-[#171717] py-14 sm:py-24 lg:py-32 border-b border-white/[0.16]"
    >
      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={!shouldReduceMotion && { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#FF6A00] mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="inline-block w-6 h-[2px] bg-[#FF6A00]" />
              {settings.reviewsEyebrow}
            </p>
            <h2 className="font-display font-bold uppercase tracking-tight leading-[1.02] text-[32px] sm:text-[46px] md:text-[52px] lg:text-[60px] text-white text-balance">
              {settings.reviewsTitle}
            </h2>
          </motion.div>

          <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 w-full md:w-auto">
            <span className="text-xs font-medium text-[#929292] tabular-nums mr-2">
              {currentIndex + 1}–{Math.min(currentIndex + visibleCount, reviews.length)} of{' '}
              {reviews.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Previous review card"
              className="inline-flex items-center justify-center w-12 h-12 border border-white/25 bg-[#101010] text-white hover:border-[#FF6A00] hover:bg-[#FF6A00] disabled:opacity-35 disabled:hover:border-white/25 disabled:hover:bg-[#101010] disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              aria-label="Next review card"
              className="inline-flex items-center justify-center w-12 h-12 border border-white/25 bg-[#101010] text-white hover:border-[#FF6A00] hover:bg-[#FF6A00] disabled:opacity-35 disabled:hover:border-white/25 disabled:hover:bg-[#101010] disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="mt-8 sm:mt-14 md:mt-20 overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out -mx-3"
            style={{ transform: `translate3d(-${translatePct}%, 0, 0)` }}
          >
            {reviews.map((review) => (
              <div key={review.id} className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-3">
                <article className="h-full flex flex-col justify-between bg-[#101010] border border-white/[0.14] p-5 sm:p-7 lg:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${review.rating} out of 5 sample rating`}
                      >
                        {Array.from({ length: review.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 fill-[#FF6A00] text-[#FF6A00]"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#929292]">
                        {settings.reviewBadgeLabel}
                      </span>
                    </div>

                    <blockquote className="text-[15px] leading-relaxed text-[#D5D5D5]">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/[0.12] flex items-center gap-4">
                    {review.avatar ? (
                      <FallbackImage
                        src={review.avatar}
                        alt={`Demo profile portrait of ${review.name}`}
                        loading="lazy"
                        fallbackLabel={review.initials}
                        className="w-12 h-12 rounded-full object-cover border border-[#FF6A00]/60 shrink-0"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="w-12 h-12 rounded-full bg-[#242424] border border-[#FF6A00]/60 flex items-center justify-center font-display font-bold text-sm tracking-wider text-white shrink-0"
                      >
                        {review.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-display font-semibold uppercase tracking-wide text-base text-white truncate">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#929292] truncate">
                        {review.role} · {review.projectLabel}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
