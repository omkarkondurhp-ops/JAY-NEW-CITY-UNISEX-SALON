import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Award,
  CalendarCheck,
  Scissors,
  ShieldCheck,
} from 'lucide-react';
import { PageRoute, SALON_INFO } from '../data/salonData';
import { FounderPortrait } from '../components/FounderPortrait';
import { SlantedButton } from '../components/SlantedButton';
import { TiltFrame } from '../components/TiltFrame';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const COMMITMENTS = [
  {
    num: '01',
    title: 'Thoughtful Consultation',
    detail: 'Every appointment starts with listening to your preferences, hair type, and routine.',
  },
  {
    num: '02',
    title: 'Strict Sterilization',
    detail: 'Fresh single-use blades and sanitized combs, shears, and styling tools for every guest.',
  },
  {
    num: '03',
    title: 'Skin-Safe Products',
    detail: 'Gentle, reliable formulations selected for comfort across hair care, colour, and facials.',
  },
  {
    num: '04',
    title: 'Punctual, Unhurried Service',
    detail: 'Respecting your schedule while never rushing the finishing details of your look.',
  },
  {
    num: '05',
    title: 'Calm, Family-Welcoming Environment',
    detail: 'A clean, composed unisex space where men, women, and children feel immediately at ease.',
  },
  {
    num: '06',
    title: 'Honest Grooming Advice',
    detail: 'Clear guidance on maintenance and treatments with no unnecessary recommendations.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentCommitment = COMMITMENTS[activeIdx];

  return (
    <div className="bg-[#05070B] text-white">
      {/* 2027 Bento Console Masthead */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-10 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Primary Title Pod */}
          <div className="lg:col-span-8 tech-pod tech-chamfer p-8 sm:p-12 lg:p-14 flex flex-col justify-between">
            <p className="font-mono-index text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-6">
              About Us · Est. {SALON_INFO.establishedDate}
            </p>
            <h1
              className="font-display font-bold text-gold-foil uppercase tracking-[0.10em] leading-[1.06] mb-6 text-balance"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.3rem)' }}
            >
              Your Style, Our Passion
            </h1>
            <p className="text-sm sm:text-base text-white/90 leading-[1.85] max-w-2xl">
              “{SALON_INFO.founderBio}”
            </p>
          </div>

          {/* 2015 Monolith Year Pod */}
          <div className="lg:col-span-4 tech-pod-royal tech-chamfer p-8 sm:p-10 flex flex-col items-center justify-center text-center">
            <Scissors className="w-7 h-7 text-[#F5C928] mb-4" aria-hidden="true" />
            <span className="font-display text-6xl sm:text-7xl font-bold text-gold-foil leading-none mb-3">
              {SALON_INFO.establishedYear}
            </span>
            <div className="atelier-rule w-24 my-3" aria-hidden="true" />
            <p className="font-mono-index text-xs tracking-[0.2em] uppercase text-white/90">
              {SALON_INFO.establishedDate}
            </p>
            <p className="font-mono-index text-[11px] tracking-[0.18em] uppercase text-[#F5C928] mt-1">
              {SALON_INFO.shortLocation}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Spatial Standards Console + Royal Founder Vault */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Royal SK Founder Identity Vault */}
          <div className="lg:col-span-5 tech-pod tech-chamfer tech-brackets p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-[#F5C928]/30">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[#0B3B91] border-[1.5px] border-[#F5C928] tech-chamfer-sm flex items-center justify-center shrink-0">
                    <span className="font-heading text-2xl font-bold text-gold-foil tracking-wider">
                      {SALON_INFO.founderInitials}
                    </span>
                  </div>
                  <div>
                    <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928]">
                      Our Founder
                    </p>
                    <h2 className="font-heading text-2xl font-bold text-white mt-0.5">
                      {SALON_INFO.founder}
                    </h2>
                  </div>
                </div>
                <Award className="w-6 h-6 text-[#F5C928] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-white/90 leading-[1.85] text-sm sm:text-[15px] mb-5">
                {SALON_INFO.founderBio}
              </p>
              <p className="text-white/78 leading-[1.85] text-sm sm:text-[15px]">
                Built in Ashok Chowk, Solapur, the salon brings together classic barbering
                discipline and modern unisex hair and skin care.
              </p>
            </div>

            <div className="mt-8 pt-5 border-t border-[#F5C928]/25 font-mono-index text-xs text-[#F5C928] uppercase tracking-[0.16em]">
              {SALON_INFO.name}
            </div>
          </div>

          {/* Right: Interactive 6-Tile Commitment Selector */}
          <div className="lg:col-span-7 tech-pod tech-chamfer p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-[#F5C928]/30">
                <div>
                  <p className="font-mono-index text-[11px] tracking-[0.24em] uppercase text-[#F5C928] mb-1">
                    Interactive Standards
                  </p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                    Our Commitment
                  </h2>
                </div>
                <ShieldCheck className="w-7 h-7 text-[#F5C928] shrink-0" aria-hidden="true" />
              </div>

              {/* 6 Interactive Selector Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-7">
                {COMMITMENTS.map((item, idx) => {
                  const selected = idx === activeIdx;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className={`text-left p-4 transition-all duration-200 cursor-pointer border tech-chamfer-sm ${
                        selected
                          ? 'bg-[#0B3B91] border-[#F5C928] text-white shadow-[0_0_24px_rgba(11,59,145,0.5)]'
                          : 'bg-[#05070B]/70 border-[#F5C928]/25 text-white/80 hover:border-[#F5C928]'
                      }`}
                    >
                      <span
                        className={`block font-mono-index text-xs font-bold mb-1.5 ${
                          selected ? 'text-[#F5C928]' : 'text-[#F5C928]/70'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span className="font-heading text-xs font-bold leading-snug block">
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Commitment Spotlight Readout */}
            <div className="bg-[#05070B]/85 border border-[#F5C928]/50 tech-chamfer-sm p-6 min-h-[112px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCommitment.num}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="font-mono-index text-xs text-[#F5C928] tracking-[0.2em] uppercase mb-1.5">
                    Principle {currentCommitment.num}
                  </p>
                  <h3 className="font-heading text-lg font-bold text-white mb-1">
                    {currentCommitment.title}
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed">
                    {currentCommitment.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* White Spatial 3D Leadership Chamber */}
      <section className="relative bg-[#FFFFFF] text-[#05070B] py-20 lg:py-28 border-y-2 border-[#F5C928]">
        <div className="max-w-[1260px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex justify-center">
              <TiltFrame maxTilt={8} className="w-full max-w-[400px]">
                <div className="relative">
                  <div
                    className="pointer-events-none absolute -bottom-4 -left-4 w-full h-full bg-[#0B3B91] tech-chamfer"
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <FounderPortrait variant="light-context" />
                  </div>
                </div>
              </TiltFrame>
            </div>

            <div className="lg:col-span-7">
              <p className="luxury-spec-highlight text-xs text-[#0B3B91] mb-4">
                Leadership
              </p>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-luxury-ink tracking-[0.09em] mb-3">
                {SALON_INFO.founder}
              </h2>
              <p className="font-heading text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-[#05070B] mb-6">
                Founder <span className="text-[#F5C928] mx-2">◆</span> {SALON_INFO.name}
              </p>

              <div className="atelier-rule w-32 mb-7" aria-hidden="true" />

              <p className="text-sm sm:text-base text-[#05070B]/85 leading-[1.85] mb-6 max-w-2xl">
                Under the direct stewardship of {SALON_INFO.founder}, {SALON_INFO.name} continues to
                welcome regulars, families, and grooms across Solapur seeking careful grooming in a
                well-kept salon environment.
              </p>
              <p className="font-mono-index text-xs text-[#0B3B91] font-bold tracking-[0.12em] uppercase mb-9 pb-6 border-b border-[#05070B]/15">
                {SALON_INFO.address}
              </p>

              <SlantedButton
                label="Book a Chair"
                icon={<CalendarCheck className="w-4 h-4" strokeWidth={2.2} />}
                size="lg"
                showChevron
                onClick={() => onNavigate('booking')}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
