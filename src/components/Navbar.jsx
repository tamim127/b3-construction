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
      className={`sticky top-0 z-40 h-[72px] w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/[0.14]'
          : 'bg-[#0b0b0b]'
      }`}
    >
      <div className="relative max-w-[1680px] mx-auto h-full px-4 sm:px-5 lg:px-6 flex items-center justify-between gap-6">
        {!scrolled && (
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 inset-x-4 sm:inset-x-5 lg:inset-x-6 pointer-events-none overflow-hidden"
          >
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#080808] via-[#0e0e0e] to-[#141414]"
              style={{ clipPath: 'polygon(41.12% 0, 100% 0, 100% 100%, 38.44% 100%)' }}
            />
            <div className="absolute bottom-0 left-[38.44%] right-0 h-[1px] bg-white/[0.14]" />
            <div className="w-full h-full industrial-dark-texture navbar-left-panel-clip" />
            <svg
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
            >
              <defs>
                <filter id="b3-nav-glow" x="-30%" y="-20%" width="160%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <line
                x1="411.2"
                y1="0"
                x2="384.4"
                y2="1000"
                stroke="#FF6A00"
                strokeWidth="7"
                strokeOpacity="0.45"
                filter="url(#b3-nav-glow)"
              />
              <line
                x1="411.2"
                y1="0"
                x2="384.4"
                y2="1000"
                stroke="#FFA45B"
                strokeWidth="2.1"
                filter="url(#b3-nav-glow)"
              />
            </svg>
          </div>
        )}

        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="relative z-10 w-[124px] sm:w-[138px] h-[64px] overflow-hidden shrink-0 focus-visible:outline-[#FF6A00]"
          aria-label="B3 Construction Home"
        >
          <img
            src={settings.logoImage}
            alt={settings.brandName}
            className="w-[126%] max-w-none h-auto absolute left-[46%] top-[51%] -translate-x-1/2 -translate-y-1/2 mix-blend-lighten brightness-[1.75] contrast-[1.15]"
            referrerPolicy="no-referrer"
          />
        </a>

        <div className="relative z-10 flex items-center gap-6 xl:gap-10">
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7 xl:gap-10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={`group relative py-1.5 text-[13px] font-medium tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#EFEFEF] hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 bottom-0 h-[2px] bg-[#FF7315] transition-transform duration-200 origin-left ${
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
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-4 py-2 border border-[#FF6A00] bg-black/45 hover:bg-[#FF6A00] text-white font-body text-[12px] font-medium tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
          >
            <span>REQUEST AN ESTIMATE</span>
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
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-white/20 bg-[#171717] text-white hover:border-[#FF6A00] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-0 top-[72px] bg-black/60 backdrop-blur-xs z-30"
          />
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden absolute top-[72px] inset-x-0 z-40 max-h-[calc(100dvh-72px)] overflow-y-auto bg-[#0c0c0c] border-b border-white/[0.16] shadow-2xl"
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
