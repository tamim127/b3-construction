import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';
import { FallbackImage } from './FallbackImage';

function HorizontalLightFlare({ className = '', flareCenter = '48%', intensity = 1 }) {
  const uid = useId().replace(/:/g, '');
  const fAmb = `hf-amb-${uid}`;
  const fMed = `hf-med-${uid}`;
  const fInn = `hf-inn-${uid}`;
  const gOuter = `hf-out-${uid}`;
  const gInner = `hf-inr-${uid}`;
  const gCore = `hf-cor-${uid}`;
  const gFlare = `hf-flr-${uid}`;

  const cxNum = (parseFloat(flareCenter) / 100) * 400;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 32"
      preserveAspectRatio="none"
      className={`pointer-events-none block overflow-visible ${className}`}
    >
      <defs>
        <filter id={fAmb} x="-30%" y="-300%" width="160%" height="700%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={fMed} x="-25%" y="-220%" width="150%" height="540%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id={fInn} x="-15%" y="-150%" width="130%" height="400%">
          <feGaussianBlur stdDeviation="1.0" />
        </filter>

        <linearGradient id={gOuter} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6500" stopOpacity="0" />
          <stop offset="14%" stopColor="#FF4D00" stopOpacity="0.8" />
          <stop offset={flareCenter} stopColor="#FF7900" stopOpacity="1" />
          <stop offset="86%" stopColor="#FF4D00" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FF6500" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={gInner} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF7900" stopOpacity="0" />
          <stop offset="18%" stopColor="#FF7900" stopOpacity="0.88" />
          <stop offset={flareCenter} stopColor="#FFD19A" stopOpacity="1" />
          <stop offset="82%" stopColor="#FF7900" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={gCore} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF7900" stopOpacity="0" />
          <stop offset="22%" stopColor="#FFD19A" stopOpacity="0.75" />
          <stop offset={flareCenter} stopColor="#FFF4DE" stopOpacity="1" />
          <stop offset="78%" stopColor="#FFD19A" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={gFlare} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4DE" stopOpacity="1" />
          <stop offset="24%" stopColor="#FFD19A" stopOpacity="0.88" />
          <stop offset="56%" stopColor="#FF7900" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FF6500" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse
        cx={cxNum}
        cy="16"
        rx="175"
        ry={8.5 * intensity}
        fill={`url(#${gFlare})`}
        opacity={0.74 * intensity}
        filter={`url(#${fAmb})`}
      />

      <line
        x1="0"
        y1="16"
        x2="400"
        y2="16"
        stroke={`url(#${gOuter})`}
        strokeWidth={5 * intensity}
        opacity="0.95"
        filter={`url(#${fMed})`}
      />

      <line
        x1="4"
        y1="16"
        x2="396"
        y2="16"
        stroke={`url(#${gInner})`}
        strokeWidth="2.4"
        filter={`url(#${fInn})`}
      />

      <ellipse
        cx={cxNum}
        cy="16"
        rx="120"
        ry={2.4 * intensity}
        fill={`url(#${gFlare})`}
        filter={`url(#${fInn})`}
      />

      <line
        x1="10"
        y1="16"
        x2="390"
        y2="16"
        stroke={`url(#${gCore})`}
        strokeWidth="1.4"
      />
    </svg>
  );
}

function MobileDiagonalSeparator() {
  const uid = useId().replace(/:/g, '');
  const fAmb = `ms-amb-${uid}`;
  const fMed = `ms-med-${uid}`;
  const fInn = `ms-inn-${uid}`;
  const gOuter = `ms-out-${uid}`;
  const gInner = `ms-inr-${uid}`;
  const gCore = `ms-cor-${uid}`;
  const gFlare = `ms-flr-${uid}`;

  // Starts lower on left (0, 96) and rises ~7 degrees to higher on right (1000, 4)
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      className="w-full h-full block overflow-visible pointer-events-none"
    >
      <defs>
        <filter id={fAmb} x="-15%" y="-150%" width="130%" height="400%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id={fMed} x="-10%" y="-120%" width="120%" height="340%">
          <feGaussianBlur stdDeviation="3.4" />
        </filter>
        <filter id={fInn} x="-10%" y="-80%" width="120%" height="260%">
          <feGaussianBlur stdDeviation="1.3" />
        </filter>

        <linearGradient id={gOuter} x1="0" y1="100" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.45" />
          <stop offset="48%" stopColor="#FF7900" stopOpacity="1" />
          <stop offset="100%" stopColor="#FF4D00" stopOpacity="0.55" />
        </linearGradient>

        <linearGradient id={gInner} x1="0" y1="100" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7900" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#FFD19A" stopOpacity="1" />
          <stop offset="100%" stopColor="#FF7900" stopOpacity="0.6" />
        </linearGradient>

        <linearGradient id={gCore} x1="0" y1="100" x2="1000" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD19A" stopOpacity="0.5" />
          <stop offset="50%" stopColor="#FFF4DE" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFD19A" stopOpacity="0.55" />
        </linearGradient>

        <radialGradient id={gFlare} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4DE" stopOpacity="0.98" />
          <stop offset="28%" stopColor="#FFD19A" stopOpacity="0.82" />
          <stop offset="60%" stopColor="#FF7900" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FF6500" stopOpacity="0" />
        </radialGradient>
      </defs>

      <line
        x1="0"
        y1="100"
        x2="1000"
        y2="0"
        stroke={`url(#${gOuter})`}
        strokeWidth="10"
        opacity="0.6"
        filter={`url(#${fAmb})`}
      />
      <line
        x1="0"
        y1="100"
        x2="1000"
        y2="0"
        stroke={`url(#${gOuter})`}
        strokeWidth="4.4"
        opacity="0.9"
        filter={`url(#${fMed})`}
      />
      <line
        x1="0"
        y1="100"
        x2="1000"
        y2="0"
        stroke={`url(#${gInner})`}
        strokeWidth="2.2"
        filter={`url(#${fInn})`}
      />
      {/* Elongated central flare aligned to -5.71 deg in viewBox space */}
      <ellipse
        cx="500"
        cy="50"
        rx="210"
        ry="2.6"
        transform="rotate(-5.71 500 50)"
        fill={`url(#${gFlare})`}
        filter={`url(#${fInn})`}
      />
      <line
        x1="0"
        y1="100"
        x2="1000"
        y2="0"
        stroke={`url(#${gCore})`}
        strokeWidth="1.4"
      />
    </svg>
  );
}

function IndustrialTextureMaskLayer() {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:block absolute inset-0 pointer-events-none z-10"
    >
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        className="w-full h-full block"
      >
        <defs>
          <filter id="b3-edge-tight" x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>

          <filter id="b3-center-feather" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="22" />
          </filter>

          <filter id="b3-dark-industrial-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.036"
              numOctaves="4"
              seed="11"
              result="mottle"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.05  0 0 0 0 0.05  0 0 0 0 0.05  0 0 0 0.22 0"
              in="mottle"
              result="mottleDark"
            />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.26"
              numOctaves="3"
              seed="5"
              result="microGrain"
            />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.11  0 0 0 0 0.11  0 0 0 0 0.11  0 0 0 0.12 0"
              in="microGrain"
              result="grainSubtle"
            />
            <feMerge>
              <feMergeNode in="mottleDark" />
              <feMergeNode in="grainSubtle" />
            </feMerge>
          </filter>

          <linearGradient id="b3-near-black-base" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#040404" />
            <stop offset="50%" stopColor="#0A0A0A" />
            <stop offset="100%" stopColor="#050505" />
          </linearGradient>

          <linearGradient id="b3-upper-fade-y" x1="0" y1="280" x2="0" y2="410" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="b3-lower-fade-y" x1="0" y1="570" x2="0" y2="660" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </linearGradient>

          <mask id="b3-feathered-panel-mask">
            <rect width="1000" height="1000" fill="black" />
            <rect x="-20" y="-20" width="275" height="1040" fill="white" />
            <polygon
              points="-80,220 354,220 326,740 -80,740"
              fill="white"
              filter="url(#b3-center-feather)"
            />
            <polygon
              points="-20,-20 412,-20 335,410 -20,410"
              fill="url(#b3-upper-fade-y)"
              filter="url(#b3-edge-tight)"
            />
            <polygon
              points="-20,570 337,570 257,1020 -20,1020"
              fill="url(#b3-lower-fade-y)"
              filter="url(#b3-edge-tight)"
            />
          </mask>
        </defs>

        <g mask="url(#b3-feathered-panel-mask)">
          <rect width="1000" height="1000" fill="url(#b3-near-black-base)" />
          <rect width="1000" height="1000" filter="url(#b3-dark-industrial-grain)" />
        </g>
      </svg>
    </div>
  );
}

function DiagonalLightStreaksLayer() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-40"
    >
      <defs>
        <filter id="b3-dl-ambient" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        <filter id="b3-dl-medium" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4.2" />
        </filter>
        <filter id="b3-dl-inner" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
        <filter id="b3-dl-core-micro" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.4" />
        </filter>

        <linearGradient id="b3-up-outer" x1="412" y1="0" x2="344" y2="365" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF4D00" stopOpacity="0.6" />
          <stop offset="46%" stopColor="#FF7900" stopOpacity="1" />
          <stop offset="76%" stopColor="#FF4D00" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#FF6500" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="b3-up-inner" x1="412" y1="0" x2="344" y2="365" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7900" stopOpacity="0.68" />
          <stop offset="48%" stopColor="#FFD19A" stopOpacity="1" />
          <stop offset="74%" stopColor="#FF7900" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="b3-up-core" x1="412" y1="0" x2="344" y2="365" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFD19A" stopOpacity="0.65" />
          <stop offset="48%" stopColor="#FFF4DE" stopOpacity="1" />
          <stop offset="72%" stopColor="#FFD19A" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="b3-up-flare" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4DE" stopOpacity="0.96" />
          <stop offset="28%" stopColor="#FFD19A" stopOpacity="0.82" />
          <stop offset="60%" stopColor="#FF7900" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#FF6500" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="b3-lo-outer" x1="328" y1="620" x2="257" y2="1000" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF6500" stopOpacity="0" />
          <stop offset="26%" stopColor="#FF4D00" stopOpacity="0.7" />
          <stop offset="68%" stopColor="#FF7900" stopOpacity="1" />
          <stop offset="93%" stopColor="#FF4D00" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FF6500" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="b3-lo-inner" x1="328" y1="620" x2="257" y2="1000" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF4D00" stopOpacity="0" />
          <stop offset="28%" stopColor="#FF7900" stopOpacity="0.8" />
          <stop offset="70%" stopColor="#FFD19A" stopOpacity="1" />
          <stop offset="92%" stopColor="#FF7900" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#FF4D00" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="b3-lo-core" x1="328" y1="620" x2="257" y2="1000" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF7900" stopOpacity="0" />
          <stop offset="30%" stopColor="#FFD19A" stopOpacity="0.75" />
          <stop offset="70%" stopColor="#FFF4DE" stopOpacity="1" />
          <stop offset="92%" stopColor="#FFD19A" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="b3-lo-flare" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4DE" stopOpacity="1" />
          <stop offset="26%" stopColor="#FFD19A" stopOpacity="0.86" />
          <stop offset="58%" stopColor="#FF7900" stopOpacity="0.54" />
          <stop offset="100%" stopColor="#FF6500" stopOpacity="0" />
        </radialGradient>
      </defs>

      <line
        x1="412"
        y1="0"
        x2="344"
        y2="365"
        stroke="url(#b3-up-outer)"
        strokeWidth="13"
        opacity="0.52"
        filter="url(#b3-dl-ambient)"
      />
      <line
        x1="412"
        y1="0"
        x2="344"
        y2="365"
        stroke="url(#b3-up-outer)"
        strokeWidth="5.4"
        opacity="0.9"
        filter="url(#b3-dl-medium)"
      />
      <line
        x1="412"
        y1="0"
        x2="344"
        y2="365"
        stroke="url(#b3-up-inner)"
        strokeWidth="2.5"
        filter="url(#b3-dl-inner)"
      />
      <ellipse
        cx="379.5"
        cy="174"
        rx="2.6"
        ry="92"
        transform="rotate(10.55 379.5 174)"
        fill="url(#b3-up-flare)"
        filter="url(#b3-dl-inner)"
      />
      <line
        x1="412"
        y1="0"
        x2="344"
        y2="365"
        stroke="url(#b3-up-core)"
        strokeWidth="1.4"
        filter="url(#b3-dl-core-micro)"
      />

      <line
        x1="328"
        y1="620"
        x2="257"
        y2="1000"
        stroke="url(#b3-lo-outer)"
        strokeWidth="14"
        opacity="0.56"
        filter="url(#b3-dl-ambient)"
      />
      <line
        x1="328"
        y1="620"
        x2="257"
        y2="1000"
        stroke="url(#b3-lo-outer)"
        strokeWidth="5.8"
        opacity="0.92"
        filter="url(#b3-dl-medium)"
      />
      <line
        x1="328"
        y1="620"
        x2="257"
        y2="1000"
        stroke="url(#b3-lo-inner)"
        strokeWidth="2.7"
        filter="url(#b3-dl-inner)"
      />
      <ellipse
        cx="277.6"
        cy="890"
        rx="2.8"
        ry="98"
        transform="rotate(10.58 277.6 890)"
        fill="url(#b3-lo-flare)"
        filter="url(#b3-dl-inner)"
      />
      <line
        x1="328"
        y1="620"
        x2="257"
        y2="1000"
        stroke="url(#b3-lo-core)"
        strokeWidth="1.5"
        filter="url(#b3-dl-core-micro)"
      />
    </svg>
  );
}

function RequestEstimateButton({ onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 sm:px-6 py-2.5 border border-[#FF7900] bg-black/60 hover:bg-[#FF7900] active:bg-[#FF7900]/90 text-white font-nav-condensed text-[15px] sm:text-[16px] lg:text-[clamp(14px,0.95vw,19px)] font-medium tracking-[0.07em] uppercase rounded-none whitespace-nowrap transition-colors duration-200 cursor-pointer ${className}`}
    >
      <span>REQUEST AN ESTIMATE</span>
      <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </button>
  );
}

export function HeroSection({ onRequestEstimate }) {
  const { settings } = useSiteContent();
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
  });

  return (
    <section id="home" className="relative w-full bg-[#060606] overflow-hidden">
      {/* ================================================================ */}
      {/* MOBILE & TABLET HERO (< 1024px) — "Headline First" Layout        */}
      {/* ================================================================ */}
      <div className="lg:hidden relative w-full flex flex-col">
        {/* Dark Industrial Content Area with 7-deg angled bottom edge */}
        <div className="relative z-20 pt-8 pb-[14vw] px-5 sm:px-8 overflow-hidden">
          {/* Rich near-black textured background clipped along exact 7-deg upward slope */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 12.3vw), 0 100%)',
            }}
          >
            <div className="absolute inset-0 industrial-dark-texture" />
            <div className="absolute inset-0 hero-stone-grain opacity-75" />
          </div>

          <div className="relative z-10 w-full min-w-0 flex flex-col items-start">
            <h1 className="font-hero-display font-extrabold italic uppercase tracking-[-0.015em] leading-[0.98] text-[clamp(2.25rem,10.2vw,4.25rem)] text-white max-w-full">
              <span className="block">{settings.heroHeadline1}</span>
              <span className="block">{settings.heroHeadline2}</span>
              <span className="block text-[#FF7900]">{settings.heroHeadline3}</span>
            </h1>

            {/* Short Horizontal Orange Light Flare */}
            <div aria-hidden="true" className="my-4 w-[170px] sm:w-[215px] h-[20px]">
              <HorizontalLightFlare className="w-full h-full" flareCenter="44%" intensity={1.15} />
            </div>

            <p className="font-body text-[15px] sm:text-[17px] leading-[1.5] text-[#EAEAEA] w-full max-w-[36ch]">
              {settings.heroSubtitle}
            </p>

            <div className="mt-6">
              <RequestEstimateButton onClick={onRequestEstimate} />
            </div>
          </div>

          {/* 7-degree Diagonal Orange Glowing Separator aligned perfectly to panel boundary */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 h-[12.3vw] pointer-events-none z-30"
          >
            <MobileDiagonalSeparator />
          </div>
        </div>

        {/* Full-Width Building Photograph tucked seamlessly behind the 7-deg slanted edge */}
        <div className="relative z-10 -mt-[12.3vw] w-full h-[270px] sm:h-[360px] md:h-[460px] overflow-hidden">
          <FallbackImage
            src={settings.heroImage}
            alt="Custom black metal building with white roll-up door built by B3 Construction in North Central Texas"
            loading="eager"
            fallbackLabel="B3 Construction Metal Building"
            className="w-full h-full object-cover object-[58%_58%] block select-none"
          />
        </div>
      </div>

      {/* ================================================================ */}
      {/* DESKTOP HERO (>= 1024px) — Preserved Layout + Outlined CTA       */}
      {/* ================================================================ */}
      <div className="hidden lg:block relative w-full h-[100dvh] min-h-[640px] overflow-hidden">
        {/* Layer 1: Hero Background Image */}
        <div className="absolute inset-0 h-full overflow-hidden">
          <FallbackImage
            src={settings.heroImage}
            alt="Custom black metal building with white roll-up door built by B3 Construction in North Central Texas"
            loading="eager"
            fallbackLabel="B3 Construction Metal Building"
            className="w-full h-full object-cover object-[64%_54%] block select-none"
          />
        </div>

        {/* Layers 2 & 3: Industrial Texture + Independent Feathered Mask */}
        <IndustrialTextureMaskLayer />

        {/* Layers 4 & 5: Upper & Lower Parallel Non-Collinear Diagonal Light Streaks */}
        <DiagonalLightStreaksLayer />

        {/* Layer 6: Bottom-Left Horizontal Light Flare (~4.5% above bottom edge) */}
        <div
          aria-hidden="true"
          className="absolute bottom-[4.5%] left-0 w-[26%] h-[28px] z-30 pointer-events-none"
        >
          <HorizontalLightFlare className="w-full h-full" flareCenter="44%" intensity={1.25} />
        </div>

        {/* Layers 7 & 8: Hero Content + Heading Horizontal Light Flare + Outlined CTA */}
        <div className="relative z-20 pl-[4.0%] pr-10 h-full flex items-center pt-[72px]">
          <div className="relative z-10 w-full max-w-none flex flex-col items-start">
            <motion.h1
              {...fadeUp(0.05)}
              className="font-hero-display font-extrabold italic uppercase tracking-[-0.015em] leading-[0.98] text-[clamp(3.15rem,4.85vw,7.4rem)] text-white"
            >
              <span className="block">{settings.heroHeadline1}</span>
              <span className="block">{settings.heroHeadline2}</span>
              <span className="block text-[#FF7900]">{settings.heroHeadline3}</span>
            </motion.h1>

            {/* Heading Horizontal Light Flare */}
            <motion.div
              {...fadeUp(0.12)}
              aria-hidden="true"
              className="my-[1.4vh] w-[16.5vw] min-w-[195px] max-w-[380px] h-[clamp(22px,1.5vw,34px)]"
            >
              <HorizontalLightFlare className="w-full h-full" flareCenter="58%" intensity={1.2} />
            </motion.div>

            <motion.p
              {...fadeUp(0.18)}
              className="font-body text-[clamp(1rem,1.35vw,1.95rem)] leading-[1.46] text-[#EAEAEA] max-w-[34ch]"
            >
              Custom metal buildings, ranch
              <br />
              improvements and property
              <br />
              construction across
              <br />
              North Central Texas.
            </motion.p>

            {/* Desktop Outlined Request an Estimate CTA */}
            <motion.div {...fadeUp(0.24)} className="mt-6 lg:mt-[clamp(24px,2.4vh,32px)]">
              <RequestEstimateButton onClick={onRequestEstimate} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
