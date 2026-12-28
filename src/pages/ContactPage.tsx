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
    <div className="bg-[#05070B] text-white pb-20 lg:pb-28">
      {/* Header */}
      <section className="relative pt-14 pb-12 lg:pt-20 lg:pb-14 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 0%, rgba(11,59,145,0.28) 0%, transparent 72%)',
          }}
        />
        <div className="relative max-w-[1000px] mx-auto px-6 text-center">
          <p className="font-mono-index text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-4">
            Location &amp; Desk · Solapur
          </p>
          <h1
            className="font-display font-bold text-gold-foil uppercase tracking-[0.10em] leading-[1.08] mb-4 text-balance"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}
          >
            Contact Us
          </h1>
          <p className="font-editorial italic text-lg sm:text-xl text-white/85 max-w-2xl mx-auto">
            Visit us in Ashok Chowk, Solapur, call either salon number directly, or reach our desk
            instantly on WhatsApp.
          </p>
        </div>
      </section>

      {/* Main 2-column grid */}
      <section className="max-w-[1260px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-start">
          {/* Left Column: Contact Details, Opening Hours, Google Maps Directions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Card 1: Contact Details */}
            <div className="salon-glass rounded-2xl p-7 sm:p-9 space-y-6">
              <div className="pb-4 border-b border-[#F5C928]/25">
                <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928] mb-1">
                  Salon Information
                </p>
                <h2 className="font-heading text-2xl font-semibold text-white">
                  Contact Details
                </h2>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#F5C928] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-mono-index text-[11px] tracking-[0.18em] uppercase text-white/55 mb-1">
                    Address
                  </p>
                  <p className="text-[15px] text-white/90 leading-relaxed">
                    {SALON_INFO.address}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="pt-2 flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#F5C928] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-2">
                  <p className="font-mono-index text-[11px] tracking-[0.18em] uppercase text-white/55">
                    Phone
                  </p>
                  <div className="space-y-2">
                    {SALON_INFO.phones.map((phone) => (
                      <a
                        key={phone.tel}
                        href={`tel:${phone.tel}`}
                        className="block font-mono-index text-base text-white/95 hover:text-[#F5C928] transition-colors"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/12">
                <SlantedButton
                  label="WhatsApp"
                  icon={<MessageCircle className="w-4 h-4" strokeWidth={2.2} />}
                  size="md"
                  href={primaryWaUrl}
                  target="_blank"
                  showChevron
                />
              </div>
            </div>

            {/* Card 2: Opening Hours (verbatim) */}
            <div className="salon-glass rounded-2xl p-7 sm:p-9">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-[#F5C928]/25">
                <Clock className="w-5 h-5 text-[#F5C928]" aria-hidden="true" />
                <h2 className="font-heading text-2xl font-semibold text-white">
                  Opening Hours
                </h2>
              </div>

              <div className="space-y-5 text-[15px]">
                <div>
                  <p className="text-white font-medium">{SALON_INFO.hours.regularLabel}</p>
                  <p className="font-mono-index text-lg text-[#F5C928] mt-0.5">
                    {SALON_INFO.hours.regularTime}
                  </p>
                </div>
                <div>
                  <p className="text-white font-medium">{SALON_INFO.hours.saturdayLabel}</p>
                  <p className="font-mono-index text-lg text-[#F5C928] mt-0.5">
                    {SALON_INFO.hours.saturdayTime}
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3: Google Maps Directions */}
            <div className="salon-glass rounded-2xl p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928] mb-1">
                  Find Us in Solapur
                </p>
                <h2 className="font-heading text-2xl font-semibold text-white mb-2">
                  Google Maps Directions
                </h2>
                <p className="text-sm text-white/75 max-w-md leading-relaxed">
                  {SALON_INFO.address}
                </p>
              </div>

              <SlantedButton
                label="Open Directions"
                icon={<ExternalLink className="w-4 h-4" strokeWidth={2.2} />}
                size="md"
                href={SALON_INFO.mapsUrl}
                target="_blank"
                showChevron
              />
            </div>
          </div>

          {/* Right Sticky Column: Direct Concierge Inquiry (White card with gold border — NO form inputs) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-[#FFFFFF] text-[#05070B] rounded-2xl border-2 border-[#F5C928] p-8 sm:p-10 shadow-[0_28px_70px_rgba(0,0,0,0.48)]">
              <p className="font-mono-index text-xs tracking-[0.24em] uppercase text-[#0B3B91] font-semibold mb-3">
                MESSAGE OUR DESK
              </p>
              <h2 className="font-heading text-3xl font-semibold text-[#05070B] leading-tight mb-4">
                Direct Concierge Inquiry
              </h2>
              <p className="text-[15px] text-[#05070B]/78 leading-[1.75] mb-8">
                Message our desk on WhatsApp for service inquiries, chair availability, groom
                packages, or group bookings.
              </p>

              <SlantedButton
                label="WhatsApp"
                icon={<MessageCircle className="w-4 h-4" strokeWidth={2.2} />}
                size="lg"
                href={primaryWaUrl}
                target="_blank"
                showChevron
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
