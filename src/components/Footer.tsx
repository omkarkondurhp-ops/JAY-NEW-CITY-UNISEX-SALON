import React from 'react';
import { Phone, MapPin, Clock, ChevronRight } from 'lucide-react';
import { PageRoute, SALON_INFO } from '../data/salonData';
import { TransparentLogo } from './TransparentLogo';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const FOOTER_LINKS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'about', label: 'About Us' },
  { route: 'services', label: 'Services' },
  { route: 'reviews', label: 'Client Reviews' },
  { route: 'booking', label: 'Book Appointment' },
  { route: 'contact', label: 'Location & Contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#05070B] border-t border-[#F5C928]/30 overflow-hidden">
      {/* Subtle royal-blue ambient footer illumination */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(11,59,145,0.16) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-[1320px] mx-auto px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/12">
          {/* Left: Official transparent logo, tagline, established mark */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="mb-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5C928] focus-visible:outline-offset-4 rounded"
              aria-label={`Return to ${SALON_INFO.name} Home`}
            >
              <TransparentLogo
                imgClassName="h-14 sm:h-16 w-auto object-contain"
                eager={false}
              />
            </button>

            <p className="font-editorial italic text-lg text-[#F5C928] mb-3 leading-snug">
              {SALON_INFO.tagline}
            </p>

            <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-white/65">
              EST. {SALON_INFO.establishedYear} · SOLAPUR, MAHARASHTRA
            </p>
          </div>

          {/* Center: Navigation links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm tracking-[0.18em] uppercase text-[#F5C928] mb-5">
              Navigation
            </h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="group inline-flex items-center gap-2 text-sm text-white/80 hover:text-[#F5C928] transition-colors cursor-pointer"
                  >
                    <ChevronRight
                      className="w-3.5 h-3.5 text-[#F5C928]/60 group-hover:translate-x-0.5 group-hover:text-[#F5C928] transition-transform"
                      aria-hidden="true"
                    />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Address, Phone numbers, WhatsApp numbers, verbatim opening hours */}
          <div className="lg:col-span-5 space-y-5">
            <h3 className="font-heading text-sm tracking-[0.18em] uppercase text-[#F5C928]">
              Salon Desk &amp; Hours
            </h3>

            {/* Address */}
            <div className="flex items-start gap-3 text-sm text-white/80 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#F5C928] shrink-0 mt-1" aria-hidden="true" />
              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5C928] transition-colors"
              >
                {SALON_INFO.address}
              </a>
            </div>

            {/* Phone */}
            <div className="pt-1 space-y-2.5">
              <p className="font-mono-index text-[10px] tracking-[0.2em] uppercase text-white/55 flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#F5C928]" aria-hidden="true" />
                Phone
              </p>
              <div className="space-y-2">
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

            {/* Verbatim Opening Hours */}
            <div className="pt-2 border-t border-white/10">
              <p className="font-mono-index text-[10px] tracking-[0.2em] uppercase text-white/55 flex items-center gap-1.5 mb-2">
                <Clock className="w-3.5 h-3.5 text-[#F5C928]" aria-hidden="true" />
                Opening Hours
              </p>
              <div className="space-y-2.5 text-sm">
                <div>
                  <p className="text-white/90 font-medium">{SALON_INFO.hours.regularLabel}</p>
                  <p className="font-mono-index text-[#F5C928]">{SALON_INFO.hours.regularTime}</p>
                </div>
                <div>
                  <p className="text-white/90 font-medium">{SALON_INFO.hours.saturdayLabel}</p>
                  <p className="font-mono-index text-[#F5C928]">{SALON_INFO.hours.saturdayTime}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>
            © {year} {SALON_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono-index tracking-[0.14em] uppercase text-white/50">
            Ashok Chowk · Solapur
          </p>
        </div>
      </div>
    </footer>
  );
};
