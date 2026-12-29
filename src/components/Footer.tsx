import React from 'react';
import { Phone, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import { PageRoute, SALON_INFO } from '../data/salonData';
import { TransparentLogo } from './TransparentLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const FOOTER_LINKS: { num: string; route: PageRoute; label: string }[] = [
  { num: '01', route: 'home', label: 'Home' },
  { num: '02', route: 'about', label: 'About Us' },
  { num: '03', route: 'services', label: 'Services' },
  { num: '04', route: 'reviews', label: 'Client Reviews' },
  { num: '05', route: 'booking', label: 'Book Appointment' },
  { num: '06', route: 'contact', label: 'Location & Contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#05070B] px-3 sm:px-5 pt-10 pb-6">
      <div className="max-w-[1400px] mx-auto tech-pod tech-chamfer overflow-hidden">
        {/* Top illuminated seam */}
        <div
          className="h-[2px] w-full"
          style={{
            background: 'linear-gradient(90deg, #0B3B91 0%, #F5C928 50%, #0B3B91 100%)',
          }}
        />

        {/* Horizontal 2027 Quick Navigation Dock */}
        <div className="px-6 sm:px-10 py-5 border-b border-[#F5C928]/25 bg-[#0B3B91]/18 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rotate-45 bg-[#F5C928]" aria-hidden="true" />
            <span className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928]">
              EST. {SALON_INFO.establishedYear} · SOLAPUR, MAHARASHTRA
            </span>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.route}
                type="button"
                onClick={() => onNavigate(link.route)}
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-white/85 hover:text-[#F5C928] transition-colors cursor-pointer"
              >
                <span className="font-mono-index text-[10px] text-[#F5C928]/75">{link.num}</span>
                <span>{link.label}</span>
                <ArrowUpRight className="w-3 h-3 text-[#F5C928]/50 group-hover:text-[#F5C928]" aria-hidden="true" />
              </button>
            ))}
          </nav>
        </div>

        {/* 3-Bay Spatial Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#F5C928]/25">
          {/* Bay 1: Brand Emblem & Tagline */}
          <div className="lg:col-span-4 p-8 sm:p-10 flex flex-col justify-between gap-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5C928] focus-visible:outline-offset-4 self-start"
              aria-label={`Return to ${SALON_INFO.name} Home`}
            >
              <TransparentLogo
                imgClassName="h-14 sm:h-16 w-auto object-contain"
                eager={false}
              />
            </button>
            <p className="text-base font-semibold text-[#F5C928] leading-snug">
              {SALON_INFO.tagline}
            </p>
          </div>

          {/* Bay 2: Location & Phone */}
          <div className="lg:col-span-4 p-8 sm:p-10 space-y-6">
            <div>
              <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928] flex items-center gap-2 mb-2">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                Location
              </p>
              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/90 hover:text-[#F5C928] transition-colors leading-relaxed block"
              >
                {SALON_INFO.address}
              </a>
            </div>

            <div>
              <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928] flex items-center gap-2 mb-2">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                Phone
              </p>
              <div className="space-y-1.5">
                {SALON_INFO.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="block font-mono-index text-sm text-white/95 hover:text-[#F5C928] transition-colors"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Bay 3: Verbatim Opening Hours */}
          <div className="lg:col-span-4 p-8 sm:p-10 space-y-4">
            <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928] flex items-center gap-2">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              Opening Hours
            </p>
            <div className="space-y-4 text-sm">
              <div className="pb-3 border-b border-white/10">
                <p className="text-white/95 font-semibold">{SALON_INFO.hours.regularLabel}</p>
                <p className="font-mono-index text-base text-[#F5C928] font-bold mt-0.5">
                  {SALON_INFO.hours.regularTime}
                </p>
              </div>
              <div>
                <p className="text-white/95 font-semibold">{SALON_INFO.hours.saturdayLabel}</p>
                <p className="font-mono-index text-base text-[#F5C928] font-bold mt-0.5">
                  {SALON_INFO.hours.saturdayTime}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright bar */}
        <div className="px-6 sm:px-10 py-4 border-t border-[#F5C928]/20 bg-[#05070B]/90 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/65">
          <p>
            © {year} {SALON_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono-index tracking-[0.18em] uppercase text-[#F5C928]/80">
            Ashok Chowk · Solapur
          </p>
        </div>
      </div>
    </footer>
  );
};
