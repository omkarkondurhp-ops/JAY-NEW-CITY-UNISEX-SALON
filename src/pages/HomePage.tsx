import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Clock,
  Crown,
  MapPin,
} from 'lucide-react';
import { MARQUEE_ITEMS, PageRoute, SALON_INFO } from '../data/salonData';
import { TransparentLogo } from '../components/TransparentLogo';
import { SALON_INSTRUMENTS } from '../components/SalonInstruments';
import { FounderPortrait } from '../components/FounderPortrait';
import { TiltFrame } from '../components/TiltFrame';
import { playLuxuryChime } from '../utils/chime';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

const SPREAD_DURATION_MS = 5000;

const GOLDEN_MOTES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${3 + ((i * 37) % 94)}%`,
  size: i % 3 === 0 ? 3.5 : i % 2 === 0 ? 2.5 : 2,
  dur: `${14 + (i % 7) * 2.6}s`,
  delay: `${-(i * 1.5)}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (14 + (i % 5) * 8)}px`,
}));

export const HomePage: React.FC<HomePageProps> = () => {
  const [spreadActive, setSpreadActive] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const checkWidth = () => setIsMobile(window.innerWidth < 768);
    checkWidth();
    window.addEventListener('resize', checkWidth, { passive: true });
    return () => {
      window.removeEventListener('resize', checkWidth);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleLogoActivate = useCallback(() => {
    playLuxuryChime();
    setPulseCount((c) => c + 1);
    setSpreadActive(true);

    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setSpreadActive(false);
      timerRef.current = null;
    }, SPREAD_DURATION_MS);
  }, []);

  const [founderFirst, ...founderRest] = SALON_INFO.founder.split(' ');
  const founderLast = founderRest.join(' ');

  return (
    <div className="bg-[#05070B] text-white">
      {/* 1. 2027 SPATIAL COCKPIT HERO — Perspective Grid, 3D Tilting Logo Pod (NO hero action buttons) */}
      <section
        aria-label="Hero Sanctuary"
        className="relative min-h-[calc(100vh-88px)] flex flex-col justify-between overflow-hidden tech-dot-matrix"
      >
        {/* Deep royal-blue spatial backlight */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 38%, rgba(11,59,145,0.42) 0%, rgba(5,7,11,0.92) 66%, #05070B 100%)',
          }}
        />

        {/* Receding 3D Perspective Horizon Grid Floor */}
        <div
          className="pointer-events-none absolute left-[-15%] right-[-15%] bottom-[-40px] h-[38vh] overflow-hidden"
          aria-hidden="true"
        >
          <div className="w-full h-[200%] tech-horizon-grid" />
        </div>

        {/* Rising ambient golden motes */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {GOLDEN_MOTES.map((mote) => (
            <span
              key={mote.id}
              className="hero-mote absolute bottom-[-20px] rounded-full bg-[#F5C928]"
              style={
                {
                  left: mote.left,
                  width: `${mote.size}px`,
                  height: `${mote.size}px`,
                  boxShadow: '0 0 12px rgba(245,201,40,0.85)',
                  '--mote-dur': mote.dur,
                  '--mote-delay': mote.delay,
                  '--mote-drift': mote.drift,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Main Hero Spatial Stage */}
        <div className="relative z-10 flex-1 max-w-[1400px] w-full mx-auto px-5 sm:px-8 pt-8 pb-6 flex flex-col items-center justify-center text-center">
          {/* Eyebrow Coordinate Bar */}
          <div className="inline-flex items-center gap-3 sm:gap-5 px-5 py-2 mb-7 tech-pod tech-chamfer-sm border-[#F5C928]/45">
            <span className="w-2 h-2 rotate-45 bg-[#F5C928]" aria-hidden="true" />
            <p className="font-mono-index text-[10px] sm:text-xs tracking-[0.22em] uppercase text-[#F5C928]">
              EST. {SALON_INFO.establishedDate.toUpperCase()} · {SALON_INFO.city.toUpperCase()}
            </p>
            <span className="w-2 h-2 rotate-45 bg-[#F5C928]" aria-hidden="true" />
          </div>

          {/* 3D Interactive Logo Chamber + 10 Spreading Salon Instruments */}
          <div className="relative flex items-center justify-center mb-6 sm:mb-7 w-full max-w-[1000px] min-h-[190px] sm:min-h-[250px]">
            {/* Ambient breathing aura */}
            <div
              className="hero-aura pointer-events-none absolute top-1/2 left-1/2 w-[320px] h-[220px] sm:w-[580px] sm:h-[320px] rounded-full transition-opacity duration-700"
              style={{
                background: spreadActive
                  ? 'radial-gradient(ellipse at center, rgba(245,201,40,0.38) 0%, rgba(11,59,145,0.45) 46%, transparent 74%)'
                  : 'radial-gradient(ellipse at center, rgba(11,59,145,0.44) 0%, rgba(245,201,40,0.16) 50%, transparent 74%)',
                filter: 'blur(38px)',
              }}
              aria-hidden="true"
            />

            {/* Shockwave ripple on tap/click */}
            <AnimatePresence>
              {pulseCount > 0 && (
                <motion.span
                  key={`ripple-${pulseCount}`}
                  initial={{ scale: 0.45, opacity: 0.72 }}
                  animate={{ scale: isMobile ? 2.2 : 2.85, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-44 sm:w-56 sm:h-56 rounded-full border-[1.5px] border-[#F5C928]/80"
                  aria-hidden="true"
                />
              )}
            </AnimatePresence>

            {/* 10 Custom Vector Salon Instruments gliding outward behind the logo chamber */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              {SALON_INSTRUMENTS.map((item) => {
                const targetX = isMobile ? item.mobileX : item.desktopX;
                const targetY = isMobile ? item.mobileY : item.desktopY;
                return (
                  <motion.div
                    key={item.id}
                    initial={false}
                    animate={
                      spreadActive
                        ? {
                            x: targetX,
                            y: targetY,
                            scale: isMobile ? 0.72 : 1,
                            rotate: item.rotate,
                            opacity: 0.96,
                          }
                        : {
                            x: 0,
                            y: 0,
                            scale: 0.25,
                            rotate: 0,
                            opacity: 0,
                          }
                    }
                    transition={{
                      type: 'spring',
                      stiffness: spreadActive ? 115 : 150,
                      damping: spreadActive ? 16 : 20,
                      mass: 0.9,
                      delay: spreadActive ? item.delay : 0,
                    }}
                    className="absolute flex flex-col items-center justify-center"
                  >
                    <div className="w-12 h-12 sm:w-16 sm:h-16 drop-shadow-[0_6px_22px_rgba(245,201,40,0.42)]">
                      {item.renderSvg()}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Chamfered 3D-Tilt Spatial Chamber Housing the Official Transparent Logo */}
            <TiltFrame maxTilt={6} className="relative z-10">
              <motion.button
                type="button"
                onClick={handleLogoActivate}
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.97 }}
                key={`logo-btn-${pulseCount}`}
                animate={pulseCount > 0 ? { scale: [1, 1.045, 1] } : { scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Touch the JAY NEW CITY Unisex Salon emblem to reveal our salon instruments"
                className="relative cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#F5C928] focus-visible:outline-offset-8 tech-pod tech-chamfer px-6 py-5 sm:px-10 sm:py-7 overflow-hidden"
              >
                {/* Subtle vertical scanning laser sheen inside logo chamber */}
                <span
                  className="tech-scanline pointer-events-none absolute inset-x-0 top-0 h-10"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 0%, rgba(245,201,40,0.18) 50%, transparent 100%)',
                  }}
                  aria-hidden="true"
                />

                <TransparentLogo
                  imgClassName="w-[240px] sm:w-[370px] md:w-[420px] h-auto max-h-[168px] object-contain relative z-10"
                  alt={`${SALON_INFO.name} Official Emblem`}
                />

                {pulseCount > 0 && (
                  <span
                    key={`shimmer-${pulseCount}`}
                    className="logo-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 z-20"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 0%, rgba(255,243,176,0.6) 50%, transparent 100%)',
                      mixBlendMode: 'screen',
                    }}
                    aria-hidden="true"
                  />
                )}
              </motion.button>
            </TiltFrame>
          </div>

          {/* Slim hairline 5-second gold countdown bar beneath the logo */}
          <div className="h-3 w-full max-w-[300px] flex items-center justify-center mb-4">
            <AnimatePresence>
              {spreadActive && (
                <motion.div
                  key={`timer-${pulseCount}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-[2.5px] bg-white/15 overflow-hidden"
                >
                  <motion.div
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: SPREAD_DURATION_MS / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full w-full bg-gradient-to-r from-[#0B3B91] via-[#F5C928] to-[#FFDF5C]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Monumental Pure Gold Headline */}
          <h1
            className="font-display font-bold text-gold-foil uppercase tracking-[0.12em] leading-[1.06] mb-4 text-balance max-w-5xl"
            style={{ fontSize: 'clamp(2.55rem, 6.2vw, 5.4rem)' }}
          >
            CRAFTED FOR THE BOLD
          </h1>

          {/* Tagline */}
          <p className="text-base sm:text-xl font-semibold text-[#F5C928] tracking-[0.1em]">
            {SALON_INFO.tagline}
          </p>
        </div>

        {/* 2027 3-Module Chamfered Horizon Telemetry Strip */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-4 sm:px-8 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="tech-pod tech-chamfer-sm px-5 py-3 flex items-center justify-center gap-2.5 text-xs text-white/95">
              <MapPin className="w-3.5 h-3.5 text-[#F5C928] shrink-0" aria-hidden="true" />
              <span className="font-mono-index">{SALON_INFO.shortLocation}</span>
            </div>
            <div className="tech-pod tech-chamfer-sm px-5 py-3 flex items-center justify-center gap-2.5 text-xs text-white/95">
              <Clock className="w-3.5 h-3.5 text-[#F5C928] shrink-0" aria-hidden="true" />
              <span className="font-mono-index">
                {SALON_INFO.hours.regularLabel}: {SALON_INFO.hours.regularTime}
              </span>
            </div>
            <div className="tech-pod-royal tech-chamfer-sm px-5 py-3 flex items-center justify-center gap-2 text-xs text-[#F5C928]">
              <span className="font-mono-index font-bold">
                {SALON_INFO.hours.saturdayLabel}: {SALON_INFO.hours.saturdayTime}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ANGLED KINETIC GOLD & ROYAL-BLUE RIBBON TICKER */}
      <div className="relative z-20 -my-2 bg-[#0B3B91] border-y-2 border-[#F5C928] py-3.5 overflow-hidden shadow-[0_14px_38px_rgba(0,0,0,0.65)] -skew-y-1">
        <div className="skew-y-1">
          <div className="animate-salon-marquee">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-7 px-7 font-heading text-xs sm:text-[13px] font-bold tracking-[0.22em] uppercase text-[#F5C928] whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="w-2 h-2 rotate-45 bg-[#FFFFFF]" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. 2027 MUSEUM-WHITE HOLOGRAPHIC 3D OWNER CHAMBER (ZERO salon history) */}
      <section className="relative bg-[#FFFFFF] text-[#05070B] py-24 sm:py-32 overflow-hidden">
        {/* Crisp geometric blue/gold background slices */}
        <div
          className="pointer-events-none hidden lg:block absolute top-0 right-0 bottom-0 w-1/3 bg-[#05070B]/[0.03] border-l border-[#0B3B91]/15"
          aria-hidden="true"
        />

        <div className="relative max-w-[1240px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-center">
            {/* Left: Interactive 3D Mouse-Tilt Owner Portrait Chamber */}
            <motion.div
              className="md:col-span-6 flex justify-center"
              initial={{ opacity: 0, y: 36, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <TiltFrame maxTilt={9} className="w-full max-w-[430px]">
                <div className="relative group p-2">
                  {/* Stepped Royal Blue & Gold Spatial Backing */}
                  <div
                    className="pointer-events-none absolute -bottom-4 -right-4 w-full h-full bg-[#0B3B91] tech-chamfer opacity-95"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute -top-2.5 -left-2.5 w-24 h-24 border-t-[3px] border-l-[3px] border-[#F5C928]"
                    aria-hidden="true"
                  />

                  {/* Uncropped Portrait with Glass Specular Sheen */}
                  <div className="relative z-10 overflow-hidden bg-[#05070B] shadow-[0_30px_68px_rgba(5,7,11,0.34)]">
                    <FounderPortrait variant="light-context" className="shadow-none" />

                    <span
                      className="portrait-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent 0%, rgba(255,243,176,0.48) 50%, transparent 100%)',
                      }}
                      aria-hidden="true"
                    />
                    <span
                      className="portrait-sheen-hover pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-0"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent 0%, rgba(255,243,176,0.45) 50%, transparent 100%)',
                      }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </TiltFrame>
            </motion.div>

            {/* Right: Bold Spatial Owner Console Identity */}
            <motion.div
              className="md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left"
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-3 px-4 py-2 mb-6 bg-[#05070B] text-[#F5C928] tech-chamfer-sm border border-[#F5C928]">
                <Crown className="w-4 h-4 text-[#F5C928]" strokeWidth={2.2} aria-hidden="true" />
                <span className="font-heading text-xs font-bold tracking-[0.2em] uppercase">
                  Meet The Owner
                </span>
              </div>

              <h2
                className="font-heading font-bold uppercase tracking-[0.11em] leading-[1.04] text-luxury-ink mb-6"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.3rem)' }}
              >
                <span className="block">{founderFirst}</span>
                {founderLast && <span className="block">{founderLast}</span>}
              </h2>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-[3px] w-44 bg-gradient-to-r from-[#F5C928] via-[#0B3B91] to-[#F5C928] mb-6"
                aria-hidden="true"
              />

              <p className="font-heading text-sm sm:text-base font-bold uppercase tracking-[0.16em] text-[#05070B] mb-5">
                Owner &amp; Founder
                <span className="mx-2.5 text-[#F5C928]" aria-hidden="true">
                  ◆
                </span>
                <span className="text-[#0B3B91]">{SALON_INFO.shortName}</span>
              </p>

              <p className="text-base sm:text-lg font-semibold text-[#05070B]/85 leading-relaxed max-w-md">
                “The visionary behind every chair at {SALON_INFO.name}.”
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. 2027 PANORAMIC LAUNCH DECK CTA */}
      <section className="relative bg-[#05070B] px-3 sm:px-6 pt-16 pb-8">
        <div className="max-w-[1400px] mx-auto tech-pod-royal tech-chamfer p-8 sm:p-12 lg:p-16 overflow-hidden">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-mono-index text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-3">
              {SALON_INFO.shortLocation}
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-gold-foil tracking-[0.1em] leading-[1.08] mb-5 text-balance">
              Your chair is ready.
            </h2>
            <p className="text-sm sm:text-base text-white/88 max-w-xl mx-auto leading-relaxed mb-8">
              Reserve your preferred date and time directly on WhatsApp, or visit us at Ashok
              Chowk for calm, dependable grooming.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
              <div className="bg-[#05070B]/65 border border-[#F5C928]/40 px-5 py-4 tech-chamfer-sm">
                <p className="text-xs text-white/80 font-semibold">
                  {SALON_INFO.hours.regularLabel}
                </p>
                <p className="font-mono-index text-sm sm:text-base font-bold text-[#F5C928] mt-1">
                  {SALON_INFO.hours.regularTime}
                </p>
              </div>
              <div className="bg-[#05070B]/65 border border-[#F5C928]/40 px-5 py-4 tech-chamfer-sm">
                <p className="text-xs text-white/80 font-semibold">
                  {SALON_INFO.hours.saturdayLabel}
                </p>
                <p className="font-mono-index text-sm sm:text-base font-bold text-[#F5C928] mt-1">
                  {SALON_INFO.hours.saturdayTime}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
