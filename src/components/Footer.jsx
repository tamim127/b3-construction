import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

export function Footer({ onNavigate, onSelectService }) {
  const { settings, services } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();
  const [legalModal, setLegalModal] = useState(null);

  useEffect(() => {
    if (!legalModal) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLegalModal(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [legalModal]);

  return (
    <footer className="relative w-full bg-[#0A0A0A] pt-14 sm:pt-20 pb-8 sm:pb-10 overflow-hidden">
      <div className="max-w-[1760px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="pb-10 sm:pb-14 border-b border-white/[0.16] overflow-hidden">
          <motion.div
            initial={!shouldReduceMotion && { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-4">
              <span aria-hidden="true" className="w-12 h-[3px] bg-[#FF6A00]" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#D5D5D5]">
                {settings.footerTagline}
              </span>
            </div>
            <p className="font-display font-bold uppercase tracking-[-0.02em] leading-[0.9] text-[clamp(2.25rem,10.2vw,9.625rem)] text-white select-none">
              B3 <span className="text-[#FF6A00]">CONSTRUCTION</span>
            </p>
          </motion.div>
        </div>

        <div className="py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 border-b border-white/[0.14]">
          <div className="lg:col-span-4">
            <a
              href="/#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('home');
              }}
              aria-label="Back to Home"
              className="inline-block"
            >
              <img
                src={settings.logoImage}
                alt={settings.brandName}
                className="h-14 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#929292] max-w-[36ch]">
              {settings.footerDescription}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="/#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('contact');
                }}
                aria-label="Connect via Instagram"
                className="w-11 h-11 flex items-center justify-center border border-white/[0.16] bg-[#141414] text-[#D5D5D5] hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="/#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('contact');
                }}
                aria-label="Connect via Facebook"
                className="w-11 h-11 flex items-center justify-center border border-white/[0.16] bg-[#141414] text-[#D5D5D5] hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="/#/contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('contact');
                }}
                aria-label="Connect via LinkedIn"
                className="w-11 h-11 flex items-center justify-center border border-white/[0.16] bg-[#141414] text-[#D5D5D5] hover:border-[#FF6A00] hover:text-[#FF6A00] transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display font-bold uppercase tracking-[0.14em] text-sm text-white mb-5">
              QUICK LINKS
            </h3>
            <ul className="space-y-3 text-sm text-[#929292]">
              <li>
                <a
                  href="/#/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('home');
                  }}
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('about');
                  }}
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/#/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('services');
                  }}
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="/#/projects"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('projects');
                  }}
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  Our Projects
                </a>
              </li>
              <li>
                <a
                  href="/#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('contact');
                  }}
                  className="hover:text-[#FF6A00] transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display font-bold uppercase tracking-[0.14em] text-sm text-white mb-5">
              SERVICES
            </h3>
            <ul className="space-y-3 text-sm text-[#929292]">
              {services.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.shortLabel)}
                    className="text-left hover:text-[#FF6A00] transition-colors cursor-pointer"
                  >
                    {service.shortLabel}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display font-bold uppercase tracking-[0.14em] text-sm text-white mb-5">
              CONTACT
            </h3>
            <ul className="space-y-3 text-sm text-[#929292]">
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#D5D5D5]">Phone</span>
                {settings.contactPhone}
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#D5D5D5]">Email</span>
                <span className="break-all sm:break-normal">{settings.contactEmail}</span>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#D5D5D5]">
                  Business Address
                </span>
                {settings.contactAddress}
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-[#D5D5D5]">Hours</span>
                {settings.contactHours}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#929292]">
          <p>© {new Date().getFullYear()} {settings.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {legalModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalModal(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-[#171717] border border-white/20 p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.14]">
                <h3
                  id="legal-modal-title"
                  className="font-display font-bold uppercase text-xl text-white"
                >
                  {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
                </h3>
                <button
                  type="button"
                  onClick={() => setLegalModal(null)}
                  aria-label="Close dialog"
                  className="w-9 h-9 flex items-center justify-center border border-white/20 text-white hover:border-[#FF6A00] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#D5D5D5]">
                {legalModal === 'privacy' ? settings.privacyPolicyText : settings.termsText}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
