import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteData';
import { useSiteContent } from '../context/SiteContentContext';

export function Navbar({ onRequestEstimate }) {
  const { settings } = useSiteContent();
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el) => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (id) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky lg:fixed top-0 inset-x-0 h-[68px] lg:h-[clamp(68px,5.2vw,104px)] w-full max-w-[100vw] transition-colors duration-300 ${
        scrolled
          ? 'z-50 bg-[#080808]/95 backdrop-blur-md border-b border-white/[0.14]'
          : 'z-30 bg-[#080808]'
      }`}
    >
      {/* Hidden SVG filter to key out pure-black background pixels from the B3 logo */}
      <svg aria-hidden="true" className="absolute w-0 h-0 overflow-hidden pointer-events-none">
        <defs>
          <filter id="b3-logo-key-black" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  9 9 9 -0.18 0"
            />
          </filter>
        </defs>
      </svg>

      {/* Consistent unified near-black header background (no diagonal clipping, no left/right split) */}
      {!scrolled && (
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-b from-[#060606] via-[#090909] to-[#0d0d0d] pointer-events-none"
        />
      )}

      <div className="relative w-full h-full px-4 sm:px-6 lg:pl-[3.6%] lg:pr-[2.2%] flex items-center justify-between gap-6">
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="relative z-10 w-[128px] sm:w-[144px] lg:w-[clamp(144px,10.2vw,230px)] h-[86%] overflow-hidden shrink-0 focus-visible:outline-[#FF6A00]"
          aria-label="B3 Construction Home"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 74% 72% at 50% 52%, #000000 58%, transparent 96%)',
            maskImage:
              'radial-gradient(ellipse 74% 72% at 50% 52%, #000000 58%, transparent 96%)',
          }}
        >
          <img
            src={settings.logoImage}
            alt={settings.brandName}
            className="w-[126%] max-w-none h-auto absolute left-[46%] top-[51%] -translate-x-1/2 -translate-y-1/2 brightness-[1.15] contrast-[1.12]"
            style={{ filter: 'url(#b3-logo-key-black)' }}
            referrerPolicy="no-referrer"
          />
        </a>

        <div className="relative z-10 flex items-center gap-6 lg:gap-[clamp(24px,2.5vw,48px)]">
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 lg:gap-[clamp(24px,2.4vw,46px)]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`group relative py-1.5 font-nav-condensed text-[15px] lg:text-[clamp(14px,0.95vw,21px)] font-medium tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#E8E8E8] hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 bottom-0 h-[2px] bg-[#FF7900] transition-transform duration-200 origin-left ${
                      isActive ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onRequestEstimate}
            className="hidden lg:inline-flex items-center justify-center gap-1.5 px-4 lg:px-[clamp(14px,1.1vw,24px)] py-1.5 lg:py-[clamp(6px,0.45vw,11px)] border border-[#FF7900] bg-black/50 hover:bg-[#FF7900] text-white font-nav-condensed text-[14px] lg:text-[clamp(13px,0.9vw,19px)] font-medium tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
          >
            <span>{settings.heroPrimaryCta}</span>
            <span aria-hidden="true" className="text-white/90 font-normal">
              &gt;
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white hover:text-[#FF7900] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 top-[68px] bg-black/60 backdrop-blur-xs z-30"
          />
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden absolute top-[68px] inset-x-0 z-40 max-h-[calc(100dvh-68px)] overflow-y-auto bg-[#0c0c0c] border-b border-white/[0.16] shadow-2xl"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-6 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between px-3 py-3.5 text-sm font-semibold tracking-[0.12em] uppercase border-b border-white/10 transition-colors ${
                      isActive ? 'text-[#FF6A00]' : 'text-[#D5D5D5] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 bg-[#FF6A00] transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRequestEstimate();
                }}
                className="mt-4 w-full py-3.5 px-5 border border-[#FF6A00] bg-[#FF6A00]/15 hover:bg-[#FF6A00] text-white font-display text-base font-semibold tracking-[0.1em] uppercase text-center transition-colors cursor-pointer"
              >
                REQUEST AN ESTIMATE &gt;
              </button>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
