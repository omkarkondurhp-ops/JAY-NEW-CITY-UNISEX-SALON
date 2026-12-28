import React from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Award,
  ShieldCheck,
  Scissors,
} from 'lucide-react';
import { PageRoute, SALON_INFO } from '../data/salonData';
import { FounderPortrait } from '../components/FounderPortrait';
import { SlantedButton } from '../components/SlantedButton';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const COMMITMENTS = [
  {
    title: 'Thoughtful Consultation',
    detail: 'Every appointment starts with listening to your preferences, hair type, and routine.',
  },
  {
    title: 'Strict Sterilization',
    detail: 'Fresh single-use blades and sanitized combs, shears, and styling tools for every guest.',
  },
  {
    title: 'Skin-Safe Products',
    detail: 'Gentle, reliable formulations selected for comfort across hair care, colour, and facials.',
  },
  {
    title: 'Punctual, Unhurried Service',
    detail: 'Respecting your schedule while never rushing the finishing details of your look.',
  },
  {
    title: 'Calm, Family-Welcoming Environment',
    detail: 'A clean, composed unisex space where men, women, and children feel immediately at ease.',
  },
  {
    title: 'Honest Grooming Advice',
    detail: 'Clear guidance on maintenance and treatments with no unnecessary recommendations.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-[#05070B] text-white pb-20 lg:pb-28">
      {/* Page Header */}
      <section className="relative pt-14 pb-16 lg:pt-20 lg:pb-20 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 0%, rgba(11,59,145,0.28) 0%, transparent 72%)',
          }}
        />
        <div className="relative max-w-[1040px] mx-auto px-6 text-center">
          <p className="font-mono-index text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-4">
            About Us · Est. {SALON_INFO.establishedDate}
          </p>
          <h1
            className="font-display font-bold text-gold-foil uppercase tracking-[0.10em] leading-[1.08] mb-6 text-balance"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}
          >
            Your Style, Our Passion
          </h1>
          <p className="font-editorial italic text-lg sm:text-xl text-white/88 leading-relaxed max-w-3xl mx-auto">
            “{SALON_INFO.founderBio}”
          </p>
        </div>
      </section>

      {/* Two balanced dark glass cards: Our Founder & Our Commitment */}
      <section className="max-w-[1260px] mx-auto px-6 lg:px-10 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Our Founder */}
          <div className="salon-glass-strong rounded-2xl p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-7 pb-5 border-b border-[#F5C928]/25">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-lg bg-[#0B3B91] border border-[#F5C928] flex items-center justify-center shrink-0">
                    <span className="font-heading text-xl font-bold text-[#F5C928] tracking-wider">
                      {SALON_INFO.founderInitials}
                    </span>
                  </div>
                  <div>
                    <p className="font-mono-index text-[11px] tracking-[0.2em] uppercase text-[#F5C928]">
                      Our Founder
                    </p>
                    <h2 className="font-heading text-2xl text-white font-semibold mt-0.5">
                      {SALON_INFO.founder}
                    </h2>
                  </div>
                </div>
                <Award className="w-6 h-6 text-[#F5C928] shrink-0" aria-hidden="true" />
              </div>

              <p className="text-white/82 leading-[1.8] text-[15px] sm:text-base mb-6">
                {SALON_INFO.founderBio}
              </p>

              <p className="text-white/75 leading-[1.8] text-[15px]">
                Built in Ashok Chowk, Solapur, the salon brings together classic barbering discipline
                and modern unisex hair and skin care. Every detail of the guest experience — from
                consultation to final mirror check — reflects a quiet promise of consistency and
                respect.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center gap-6 font-mono-index text-xs tracking-[0.14em] uppercase text-[#F5C928]">
              <span className="inline-flex items-center gap-2">
                <Scissors className="w-3.5 h-3.5" aria-hidden="true" />
                Est. {SALON_INFO.establishedDate}
              </span>
              <span className="text-white/30" aria-hidden="true">
                ·
              </span>
              <span className="text-white/80">{SALON_INFO.shortLocation}</span>
            </div>
          </div>

          {/* Card 2: Our Commitment */}
          <div className="salon-glass rounded-2xl p-8 sm:p-10 flex flex-col">
            <div className="flex items-center justify-between gap-4 mb-7 pb-5 border-b border-[#F5C928]/25">
              <div>
                <p className="font-mono-index text-[11px] tracking-[0.2em] uppercase text-[#F5C928]">
                  Our Standards
                </p>
                <h2 className="font-heading text-2xl text-white font-semibold mt-0.5">
                  Our Commitment
                </h2>
              </div>
              <ShieldCheck className="w-6 h-6 text-[#F5C928] shrink-0" aria-hidden="true" />
            </div>

            <ul className="space-y-4 flex-1">
              {COMMITMENTS.map((item) => (
                <li key={item.title} className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-4.5 h-4.5 text-[#F5C928] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-heading text-sm sm:text-[15px] font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-white/74 leading-relaxed mt-0.5">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Leadership Section — Uncropped Founder Portrait beside Profile Card */}
      <section className="max-w-[1260px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <FounderPortrait variant="dark-context" />
          </div>

          <div className="lg:col-span-7 salon-glass rounded-2xl p-8 sm:p-12">
            <p className="font-mono-index text-xs tracking-[0.24em] uppercase text-[#F5C928] mb-3">
              Leadership
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl text-white font-semibold mb-2">
              {SALON_INFO.founder}
            </h2>
            <p className="font-editorial italic text-lg text-[#F5C928] mb-6">
              Founder · {SALON_INFO.name}
            </p>
            <p className="text-white/80 text-[15px] sm:text-base leading-[1.8] mb-6">
              Under the direct stewardship of {SALON_INFO.founder}, {SALON_INFO.name} continues to
              welcome regulars, families, and grooms across Solapur seeking careful grooming in a
              well-kept salon environment.
            </p>
            <p className="font-mono-index text-xs text-white/65 tracking-[0.12em] uppercase mb-8 pb-6 border-b border-white/12">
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
      </section>
    </div>
  );
};
