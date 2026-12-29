import React from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, SALON_INFO } from '../data/salonData';
import { SlantedButton } from '../components/SlantedButton';

export const ContactPage: React.FC = () => {
  const primaryWaUrl = buildWhatsAppUrl(
    `Hello ${SALON_INFO.name}, I would like to inquire about availability, groom packages, or services.`,
    SALON_INFO.whatsappPrimary.number
  );

  return (
    <div className="bg-[#05070B] text-white">
      {/* 2027 Spatial Location & Concierge Masthead */}
      <section className="relative tech-dot-matrix overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 50% 0%, rgba(11,59,145,0.34) 0%, transparent 72%)',
          }}
        />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8 pt-10 pb-8">
          <div className="tech-pod tech-chamfer p-8 sm:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="font-mono-index text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-3">
                Location &amp; Concierge Command · {SALON_INFO.shortLocation}
              </p>
              <h1
                className="font-display font-bold text-gold-foil uppercase tracking-[0.11em] leading-[1.06] text-balance"
                style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.3rem)' }}
              >
                Location &amp; Contact
              </h1>
            </div>
            <p className="text-sm text-white/80 max-w-md leading-relaxed">
              Visit us at Ashok Chowk in Solapur, call either salon number, or message our desk
              directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* Main Bento Command Deck */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-4 pb-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: 3-Module Bento Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Module A: Full-span Address & Animated Radar-Grid Pin Visual */}
            <div className="sm:col-span-2 tech-pod tech-chamfer p-7 sm:p-9 space-y-7">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F5C928]/25 pb-4">
                <div>
                  <p className="font-mono-index text-[11px] tracking-[0.24em] uppercase text-[#F5C928] mb-1">
                    01 · Location Coordinates
                  </p>
                  <h2 className="font-heading text-2xl font-bold text-white">
                    Salon Address
                  </h2>
                </div>
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#F5C928]">
                  Solapur · 413006
                </span>
              </div>

              {/* Animated Non-Spinning Radar Grid Pin Visual */}
              <div className="relative h-56 w-full overflow-hidden border border-[#F5C928]/35 bg-[#05070B] tech-chamfer-sm flex items-center justify-center">
                <svg
                  className="absolute inset-0 w-full h-full opacity-55"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="radar-grid-2027"
                      width="36"
                      height="36"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 36 0 L 0 0 0 36"
                        fill="none"
                        stroke="#0B3B91"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#radar-grid-2027)" />
                  <line
                    x1="0"
                    y1="50%"
                    x2="100%"
                    y2="50%"
                    stroke="#F5C928"
                    strokeOpacity="0.28"
                    strokeDasharray="6 6"
                  />
                  <line
                    x1="50%"
                    y1="0"
                    x2="50%"
                    y2="100%"
                    stroke="#F5C928"
                    strokeOpacity="0.28"
                    strokeDasharray="6 6"
                  />
                </svg>

                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(11,59,145,0.42) 0%, transparent 66%)',
                  }}
                />

                {/* Pulsing Beacon Rings */}
                <div className="relative flex items-center justify-center">
                  <span
                    className="tech-ping-ring absolute w-20 h-20 border border-[#F5C928]/70 rotate-45"
                    aria-hidden="true"
                  />
                  <span
                    className="tech-ping-ring absolute w-14 h-14 border border-[#FFFFFF]/50 rotate-45"
                    style={{ animationDelay: '0.9s' }}
                    aria-hidden="true"
                  />
                  <div className="relative z-10 w-12 h-12 bg-[#0B3B91] border-2 border-[#F5C928] flex items-center justify-center shadow-[0_0_28px_rgba(245,201,40,0.45)] tech-chamfer-sm">
                    <MapPin className="w-6 h-6 text-[#F5C928]" aria-hidden="true" />
                  </div>
                </div>

                {/* Corner coordinate tags */}
                <span className="absolute top-3 left-3 text-[10px] font-mono-index tracking-[0.2em] uppercase text-[#F5C928]">
                  Ashok Chowk
                </span>
                <span className="absolute bottom-3 right-3 text-[10px] font-mono-index tracking-[0.2em] uppercase text-white/75">
                  MIDC Road
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <p className="text-sm sm:text-[15px] text-white/90 leading-relaxed max-w-lg">
                  {SALON_INFO.address}
                </p>
                <SlantedButton
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="md"
                  label="Open Directions"
                  icon={<ExternalLink className="w-4 h-4" />}
                  active
                />
              </div>
            </div>

            {/* Module B: Verbatim Opening Hours Console */}
            <div className="tech-pod tech-chamfer p-7 space-y-6">
              <div className="flex items-center justify-between gap-3 border-b border-[#F5C928]/25 pb-4">
                <div>
                  <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928] mb-1">
                    02 · Schedule
                  </p>
                  <h2 className="font-heading text-xl font-bold text-white">
                    Opening Hours
                  </h2>
                </div>
                <Clock className="w-5 h-5 text-[#F5C928] shrink-0" aria-hidden="true" />
              </div>

              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="text-xs text-[#F5C928] uppercase tracking-[0.14em]">
                    {SALON_INFO.hours.regularLabel}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white tabular-nums">
                    {SALON_INFO.hours.regularTime}
                  </p>
                </div>

                <div className="atelier-rule" />

                <div className="space-y-1">
                  <p className="text-xs text-[#F5C928] uppercase tracking-[0.14em]">
                    {SALON_INFO.hours.saturdayLabel}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white tabular-nums">
                    {SALON_INFO.hours.saturdayTime}
                  </p>
                </div>
              </div>
            </div>

            {/* Module C: Exact Phone Console (heading strictly "Phone") */}
            <div className="tech-pod-royal tech-chamfer p-7 space-y-6">
              <div className="flex items-center justify-between gap-3 border-b border-[#F5C928]/35 pb-4">
                <div>
                  <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928] mb-1">
                    03 · Direct Line
                  </p>
                  <h2 className="font-heading text-xl font-bold text-white">
                    Phone
                  </h2>
                </div>
                <Phone className="w-5 h-5 text-[#F5C928] shrink-0" aria-hidden="true" />
              </div>

              <div className="flex flex-col gap-3">
                {SALON_INFO.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="text-xl sm:text-2xl font-bold text-white hover:text-[#F5C928] transition-colors tabular-nums tracking-[0.1em]"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Sticky White Direct Concierge Inquiry Card (NO form inputs) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="tech-chamber-white tech-chamfer tech-brackets p-8 sm:p-11 space-y-7">
              <div className="space-y-2.5">
                <p className="font-mono-index text-[11px] tracking-[0.26em] uppercase text-[#0B3B91]">
                  MESSAGE OUR DESK
                </p>
                <h2
                  className="font-display font-bold text-luxury-ink uppercase tracking-[0.09em] leading-[1.1]"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.45rem)' }}
                >
                  Direct Concierge Inquiry
                </h2>
              </div>

              <div className="atelier-rule" />

              <p className="text-sm text-[#05070B]/85 leading-relaxed">
                Reach our salon desk directly on WhatsApp for appointment availability, styling
                questions, groom packages, or pre-wedding shoot inquiries.
              </p>

              <div className="pt-2">
                <SlantedButton
                  href={primaryWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="lg"
                  label="WhatsApp"
                  icon={<MessageCircle className="w-4 h-4" />}
                  active
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
