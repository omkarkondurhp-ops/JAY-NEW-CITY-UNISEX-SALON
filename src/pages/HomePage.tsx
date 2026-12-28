import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CalendarCheck,
  Clock,
  Crown,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { MARQUEE_ITEMS, PageRoute, SALON_INFO } from '../data/salonData';
import { TransparentLogo } from '../components/TransparentLogo';
import { SALON_INSTRUMENTS } from '../components/SalonInstruments';
import { FounderPortrait } from '../components/FounderPortrait';
import { SlantedButton } from '../components/SlantedButton';
import { playLuxuryChime } from '../utils/chime';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

const SPREAD_DURATION_MS = 5000;

// Deterministic rising golden motes — avoids layout jitter across renders
const GOLDEN_MOTES = Array.from({ length: 22 }, (_, i) => ({
  id: i,
  left: `${4 + ((i * 37) % 92)}%`,
  size: i % 3 === 0 ? 3.5 : i % 2 === 0 ? 2.5 : 2,
  dur: `${14 + (i % 7) * 2.8}s`,
  delay: `${-(i * 1.65)}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 8)}px`,
}));

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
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

  return (
    <div className="bg-[#05070B] text-white">
      {/* 1. FULL-VIEWPORT HERO — Interactive Logo Sanctuary (NO hero action buttons) */}
      <section
        aria-label="Hero Sanctuary"
        className="relative min-h-[calc(100vh-76px)] flex flex-col justify-between overflow-hidden"
      >
        {/* Dark architectural studio barber backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 72% 58% at 50% 42%, rgba(11,59,145,0.28) 0%, rgba(5,7,11,0.92) 66%, #05070B 100%)',
          }}
        />

        {/* Diagonal architectural studio light beams */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(122deg, transparent 30%, rgba(245,201,40,0.06) 44%, transparent 56%), linear-gradient(-122deg, transparent 32%, rgba(11,59,145,0.12) 48%, transparent 62%)',
          }}
        />

        {/* Fine studio vignette frame */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            boxShadow: 'inset 0 0 180px rgba(0,0,0,0.85)',
          }}
        />

        {/* Subtle rising golden motes */}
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
                  boxShadow: '0 0 10px rgba(245,201,40,0.75)',
                  '--mote-dur': mote.dur,
                  '--mote-delay': mote.delay,
                  '--mote-drift': mote.drift,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Center Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 pt-10 pb-8 text-center">
          {/* Eyebrow */}
          <p className="font-mono-index text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-7 sm:mb-9">
            EST. {SALON_INFO.establishedDate.toUpperCase()} · {SALON_INFO.city.toUpperCase()}
          </p>

          {/* Interactive Logo Sanctuary + 10 Spreading Salon Instruments */}
          <div className="relative flex items-center justify-center mb-7 sm:mb-9 w-full max-w-[980px] min-h-[150px] sm:min-h-[205px]">
            {/* Breathing royal-blue / gold ambient aura */}
            <div
              className="hero-aura pointer-events-none absolute top-1/2 left-1/2 w-[300px] h-[220px] sm:w-[540px] sm:h-[310px] rounded-full transition-opacity duration-700"
              style={{
                background: spreadActive
                  ? 'radial-gradient(ellipse at center, rgba(245,201,40,0.34) 0%, rgba(11,59,145,0.38) 46%, transparent 74%)'
                  : 'radial-gradient(ellipse at center, rgba(11,59,145,0.34) 0%, rgba(245,201,40,0.14) 48%, transparent 74%)',
                filter: 'blur(34px)',
              }}
              aria-hidden="true"
            />

            {/* Shockwave ripple on tap/click (expands and fades — never a spinning disk) */}
            <AnimatePresence>
              {pulseCount > 0 && (
                <motion.span
                  key={`ripple-${pulseCount}`}
                  initial={{ scale: 0.45, opacity: 0.65 }}
                  animate={{ scale: isMobile ? 2.15 : 2.75, opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 sm:w-52 sm:h-52 rounded-full border border-[#F5C928]/70"
                  aria-hidden="true"
                />
              )}
            </AnimatePresence>

            {/* 10 Custom Vector Salon Instruments gliding outward behind the logo */}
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
                            opacity: 0.92,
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
                    <div className="w-12 h-12 sm:w-16 sm:h-16 drop-shadow-[0_6px_20px_rgba(245,201,40,0.32)]">
                      {item.renderSvg()}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Interactive Official Transparent Logo Button */}
            <motion.button
              type="button"
              onClick={handleLogoActivate}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              key={`logo-btn-${pulseCount}`}
              animate={pulseCount > 0 ? { scale: [1, 1.045, 1] } : { scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Touch the JAY NEW CITY Unisex Salon emblem to reveal our salon instruments"
              className="relative z-10 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#F5C928] focus-visible:outline-offset-8 rounded-lg px-2 py-2 overflow-hidden"
            >
              <TransparentLogo
                imgClassName="w-[260px] sm:w-[390px] md:w-[440px] h-auto max-h-[180px] object-contain"
                alt={`${SALON_INFO.name} Official Emblem`}
              />

              {/* Masked gold shimmer sweep across the logo on click */}
              {pulseCount > 0 && (
                <span
                  key={`shimmer-${pulseCount}`}
                  className="logo-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3"
                  style={{
                    background:
                      'linear-gradient(90deg, transparent 0%, rgba(255,243,176,0.55) 50%, transparent 100%)',
                    mixBlendMode: 'screen',
                  }}
                  aria-hidden="true"
                />
              )}
            </motion.button>
          </div>

          {/* Slim hairline 5-second gold countdown bar beneath the logo */}
          <div className="h-3 w-full max-w-[260px] flex items-center justify-center mb-4">
            <AnimatePresence>
              {spreadActive && (
                <motion.div
                  key={`timer-${pulseCount}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full h-[2px] bg-white/15 overflow-hidden rounded-full"
                >
                  <motion.div
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: SPREAD_DURATION_MS / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full w-full bg-gradient-to-r from-[#0B3B91] via-[#F5C928] to-[#FFF3B0]"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Main luxury gold-foil headline */}
          <h1
            className="font-display font-bold text-gold-foil uppercase tracking-[0.11em] leading-[1.06] mb-4 text-balance"
            style={{ fontSize: 'clamp(2.65rem, 6.2vw, 5.4rem)' }}
          >
            CRAFTED FOR THE BOLD
          </h1>

          {/* Tagline */}
          <p className="font-editorial italic text-xl sm:text-2xl text-[#F5C928] tracking-[0.02em]">
            {SALON_INFO.tagline}
          </p>
        </div>

        {/* Bottom location & verbatim hours bar */}
        <div className="relative z-10 border-t border-[#F5C928]/25 bg-[#05070B]/80 backdrop-blur-sm">
          <div className="max-w-[1320px] mx-auto px-5 py-3.5 flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 text-xs text-white/80">
            <span className="inline-flex items-center gap-2 font-mono-index tracking-[0.06em]">
              <MapPin className="w-3.5 h-3.5 text-[#F5C928]" aria-hidden="true" />
              <span>{SALON_INFO.shortLocation}</span>
            </span>
            <span className="hidden md:inline text-[#F5C928]/50" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-2 font-mono-index">
              <Clock className="w-3.5 h-3.5 text-[#F5C928]" aria-hidden="true" />
              <span>
                {SALON_INFO.hours.regularLabel}: {SALON_INFO.hours.regularTime}
              </span>
            </span>
            <span className="hidden md:inline text-[#F5C928]/50" aria-hidden="true">
              ·
            </span>
            <span className="font-mono-index text-[#F5C928]">
              {SALON_INFO.hours.saturdayLabel}: {SALON_INFO.hours.saturdayTime}
            </span>
          </div>
        </div>
      </section>

      {/* 2. SLIM GOLD-ON-BLACK INFINITE SCROLLING MARQUEE TICKER */}
      <div
        aria-label="Salon Highlights Ticker"
        className="relative bg-[#05070B] border-y border-[#F5C928]/55 py-3.5 overflow-hidden"
      >
        <div className="animate-salon-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-6 px-6 font-heading text-xs sm:text-[13px] tracking-[0.2em] uppercase text-[#F5C928] whitespace-nowrap"
            >
              <span>{item}</span>
              <Sparkles className="w-3 h-3 text-white/75" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. WHITE CONTRAST SHOWCASE — Animated Owner Portrait & Clear Highlighted Owner Title */}
      <section className="relative bg-[#FFFFFF] text-[#05070B] py-16 sm:py-24 lg:py-28 overflow-hidden">
        {/* Subtle warm-gold radial halo behind the portrait */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 55% 60% at 32% 50%, rgba(245,201,40,0.12) 0%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-[1060px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Animated Owner Portrait Frame */}
            <motion.div
              className="md:col-span-6 flex justify-center"
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                className="relative group w-full max-w-[420px] p-3"
                whileHover={{ y: -6, scale: 1.015 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Animated luxury gold corner brackets drawing around the portrait */}
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute top-0 left-0 w-9 h-9 border-t-2 border-l-2 border-[#F5C928] origin-top-left"
                  aria-hidden="true"
                />
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute top-0 right-0 w-9 h-9 border-t-2 border-r-2 border-[#0B3B91] origin-top-right"
                  aria-hidden="true"
                />
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.39, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute bottom-0 left-0 w-9 h-9 border-b-2 border-l-2 border-[#0B3B91] origin-bottom-left"
                  aria-hidden="true"
                />
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute bottom-0 right-0 w-9 h-9 border-b-2 border-r-2 border-[#F5C928] origin-bottom-right"
                  aria-hidden="true"
                />

                {/* Uncropped portrait with gentle diagonal gold sheen sweep */}
                <div className="relative overflow-hidden rounded-xl shadow-[0_28px_65px_rgba(5,7,11,0.22)]">
                  <FounderPortrait variant="light-context" className="shadow-none" />

                  <span
                    className="portrait-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 0%, rgba(255,243,176,0.45) 50%, transparent 100%)',
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className="portrait-sheen-hover pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-0"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 0%, rgba(255,243,176,0.42) 50%, transparent 100%)',
                    }}
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            </motion.div>

            {/* Concise Highlighted Owner Identity Block (zero salon history) */}
            <motion.div
              className="md:col-span-6 flex flex-col items-center md:items-start text-center md:text-left"
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2.5 mb-5">
                <Crown className="w-4.5 h-4.5 text-[#0B3B91]" strokeWidth={1.8} aria-hidden="true" />
                <span className="luxury-spec-highlight text-xs sm:text-[13px] text-[#0B3B91]">
                  Meet The Owner
                </span>
              </div>

              <h2
                className="font-heading font-bold uppercase tracking-[0.11em] leading-[1.12] text-luxury-ink mb-4 text-balance"
                style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.55rem)' }}
              >
                {SALON_INFO.founder}
              </h2>

              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.75, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="w-28 h-[2px] bg-gradient-to-r from-[#F5C928] to-[#0B3B91] mb-5"
                aria-hidden="true"
              />

              <p className="font-heading text-base sm:text-lg font-semibold uppercase tracking-[0.14em] text-[#05070B] mb-4">
                Owner &amp; Founder
                <span className="mx-2 text-[#F5C928]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#0B3B91]">{SALON_INFO.shortName}</span>
              </p>

              <p className="font-editorial italic text-xl sm:text-2xl font-medium text-[#05070B]/80 leading-relaxed max-w-md">
                “The visionary behind every chair at {SALON_INFO.name}.”
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. CLOSING CALL TO ACTION — "Your chair is ready." */}
      <section className="relative bg-[#05070B] py-20 lg:py-28 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 50% 50%, rgba(11,59,145,0.28) 0%, rgba(5,7,11,0.96) 72%)',
          }}
        />

        <div className="relative max-w-[960px] mx-auto px-6 text-center">
          <div className="salon-glass-strong rounded-2xl px-6 py-12 sm:px-12 sm:py-16">
            <p className="font-mono-index text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-4">
              {SALON_INFO.shortLocation}
            </p>

            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-gold-foil tracking-[0.09em] mb-4 text-balance">
              Your chair is ready.
            </h2>

            <p className="font-editorial italic text-lg sm:text-xl text-white/85 mb-9 max-w-xl mx-auto leading-relaxed">
              Reserve your preferred date and time directly on WhatsApp, or visit us at Ashok Chowk
              for calm, dependable grooming.
            </p>

            {/* Verbatim Opening Hours */}
            <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 border-y border-[#F5C928]/25 py-5 px-6 sm:px-10 mb-10">
              <div className="text-center">
                <p className="text-sm font-medium text-white/90">
                  {SALON_INFO.hours.regularLabel}
                </p>
                <p className="font-mono-index text-sm sm:text-base text-[#F5C928] mt-1">
                  {SALON_INFO.hours.regularTime}
                </p>
              </div>
              <div className="hidden sm:block w-px h-9 bg-[#F5C928]/30" aria-hidden="true" />
              <div className="text-center">
                <p className="text-sm font-medium text-white/90">
                  {SALON_INFO.hours.saturdayLabel}
                </p>
                <p className="font-mono-index text-sm sm:text-base text-[#F5C928] mt-1">
                  {SALON_INFO.hours.saturdayTime}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <SlantedButton
                label="Book Online Now"
                icon={<CalendarCheck className="w-4 h-4" strokeWidth={2.2} />}
                size="lg"
                showChevron
                onClick={() => onNavigate('booking')}
              />
              <SlantedButton
                label="Directions & Contact"
                icon={<MapPin className="w-4 h-4" strokeWidth={2.2} />}
                size="lg"
                onClick={() => onNavigate('contact')}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
