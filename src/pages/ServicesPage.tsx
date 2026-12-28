import React from 'react';
import {
  CalendarCheck,
  Camera,
  Crown,
  Droplets,
  MessageCircle,
  Palette,
  Scissors,
  Sparkles,
  Wind,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  PageRoute,
  SALON_INFO,
  SERVICE_CATEGORIES,
  ServiceCategory,
} from '../data/salonData';
import { SlantedButton } from '../components/SlantedButton';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
  onPreselectService?: (categoryId: string, serviceName: string) => void;
}

function getCategoryIcon(key: ServiceCategory['iconKey'], className = 'w-5 h-5') {
  switch (key) {
    case 'scissors':
      return <Scissors className={className} strokeWidth={1.8} aria-hidden="true" />;
    case 'razor':
      return <Sparkles className={className} strokeWidth={1.8} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} strokeWidth={1.8} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} strokeWidth={1.8} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} strokeWidth={1.8} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} strokeWidth={1.8} aria-hidden="true" />;
    case 'wind':
      return <Wind className={className} strokeWidth={1.8} aria-hidden="true" />;
  }
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onPreselectService,
}) => {
  const scrollToSection = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const preWeddingWhatsappUrl = buildWhatsAppUrl(
    `Hello ${SALON_INFO.name}, I would like to inquire about Pre-Wedding Shoot grooming and availability.`
  );

  return (
    <div className="bg-[#05070B] text-white pb-20 lg:pb-28">
      {/* Typographic Page Header (completely image-free, zero prices) */}
      <section className="relative pt-14 pb-14 lg:pt-20 lg:pb-16 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 50% 0%, rgba(11,59,145,0.28) 0%, transparent 72%)',
          }}
        />
        <div className="relative max-w-[1040px] mx-auto px-6 text-center">
          <p className="font-mono-index text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-4">
            Complete Service Menu · 7 Categories
          </p>
          <h1
            className="font-display font-bold text-gold-foil uppercase tracking-[0.11em] leading-[1.08] mb-5 text-balance"
            style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.3rem)' }}
          >
            Our Services
          </h1>
          <p className="font-editorial italic text-lg sm:text-xl text-white/85 max-w-2xl mx-auto leading-relaxed">
            Sixty-two dedicated beauty, grooming, hair care, skin care, and celebratory rituals —
            consult our desk for personalised guidance and scheduling.
          </p>
        </div>
      </section>

      {/* Balanced 2×4 Quick-Jump Grid (7 Categories + 8th Pre-Wedding Shoot card) */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICE_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => scrollToSection(`cat-${category.id}`)}
              className="group text-left salon-glass rounded-xl p-5 hover:border-[#F5C928] transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[126px]"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="w-10 h-10 rounded-lg bg-[#05070B] border border-[#F5C928]/60 flex items-center justify-center text-[#F5C928] group-hover:bg-[#0B3B91] transition-colors">
                  {getCategoryIcon(category.iconKey)}
                </span>
                <span className="font-mono-index text-xs text-white/55">
                  {category.index} · {category.services.length}
                </span>
              </div>
              <div>
                <h2 className="font-heading text-base font-semibold text-white group-hover:text-[#F5C928] transition-colors leading-snug">
                  {category.name}
                </h2>
              </div>
            </button>
          ))}

          {/* 8th highlighted gold-framed quick-jump card */}
          <button
            type="button"
            onClick={() => scrollToSection('pre-wedding-highlight')}
            className="group text-left rounded-xl p-5 border-[1.5px] border-[#F5C928] bg-gradient-to-br from-[#0B3B91]/45 via-[#05070B] to-[#05070B] hover:shadow-[0_0_28px_rgba(245,201,40,0.28)] transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[126px]"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="w-10 h-10 rounded-lg bg-[#F5C928] text-[#05070B] flex items-center justify-center">
                <Camera className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="font-mono-index text-[11px] uppercase tracking-[0.18em] text-[#F5C928]">
                Featured
              </span>
            </div>
            <div>
              <h2 className="font-heading text-base font-semibold text-[#F5C928] leading-snug">
                Pre-Wedding Shoot Also Available
              </h2>
            </div>
          </button>
        </div>
      </section>

      {/* Dedicated full-width gold-bordered Pre-Wedding Shoot Highlight Section */}
      <section
        id="pre-wedding-highlight"
        className="max-w-[1280px] mx-auto px-6 lg:px-10 mb-20 scroll-mt-28"
      >
        <div className="rounded-2xl border-[1.5px] border-[#F5C928] bg-gradient-to-r from-[#0B3B91]/35 via-[#05070B] to-[#0B3B91]/25 p-8 sm:p-12 shadow-[0_28px_70px_rgba(0,0,0,0.55)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-[#F5C928] mb-3">
                <Camera className="w-5 h-5" aria-hidden="true" />
                <span className="font-mono-index text-xs tracking-[0.24em] uppercase">
                  Celebration Suite
                </span>
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-white mb-4 text-balance">
                Pre-Wedding Shoot Also Available
              </h2>
              <p className="text-white/82 text-[15px] sm:text-base leading-[1.75]">
                Preparing for your pre-wedding portraits or engagement film? Our salon offers
                coordinated grooming, hair setting, beard contouring, skin care prep, and styling
                sessions designed to keep you camera-ready for every frame.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <SlantedButton
                label="Book Pre-Wedding"
                icon={<CalendarCheck className="w-4 h-4" strokeWidth={2.2} />}
                size="md"
                showChevron
                onClick={() => {
                  if (onPreselectService) {
                    onPreselectService('groom-packages', 'Pre-Wedding Groom Package');
                  } else {
                    onNavigate('booking');
                  }
                }}
              />
              <SlantedButton
                label="Ask on WhatsApp"
                icon={<MessageCircle className="w-4 h-4" strokeWidth={2.2} />}
                size="md"
                href={preWeddingWhatsappUrl}
                target="_blank"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Numbered 3-column lists for all 7 exact categories (62 total services, NO images, NO prices) */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
        {SERVICE_CATEGORIES.map((category) => {
          const isSuite = Boolean(category.featuredDark);
          return (
            <div
              key={category.id}
              id={`cat-${category.id}`}
              className={`scroll-mt-28 rounded-2xl p-7 sm:p-10 ${
                isSuite
                  ? 'salon-glass-strong border-[#F5C928]'
                  : 'salon-glass'
              }`}
            >
              {/* Category Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-7 border-b border-[#F5C928]/25">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                      isSuite
                        ? 'bg-[#F5C928] text-[#05070B]'
                        : 'bg-[#0B3B91]/45 border border-[#F5C928]/60 text-[#F5C928]'
                    }`}
                  >
                    {getCategoryIcon(category.iconKey, 'w-5 h-5')}
                  </div>
                  <div>
                    <p className="font-mono-index text-xs tracking-[0.22em] uppercase text-[#F5C928] mb-1">
                      Category {category.index} · {category.services.length} Services
                    </p>
                    <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white">
                      {category.name}
                    </h2>
                    <p className="text-sm sm:text-[15px] text-white/74 mt-1.5 max-w-2xl">
                      {category.description}
                    </p>
                  </div>
                </div>

                {isSuite && (
                  <p className="font-mono-index text-[11px] tracking-[0.2em] uppercase text-[#F5C928] shrink-0">
                    Featured Dark Suite
                  </p>
                )}
              </div>

              {/* Numbered 3-column list */}
              <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
                {category.services.map((serviceName, idx) => {
                  const num = String(idx + 1).padStart(2, '0');
                  return (
                    <li
                      key={serviceName}
                      className="flex items-baseline gap-3.5 pb-3 border-b border-white/10"
                    >
                      <span className="font-mono-index text-xs text-[#F5C928] shrink-0">
                        {num}
                      </span>
                      <span className="text-[15px] text-white/92 font-medium leading-snug">
                        {serviceName}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </section>

      {/* Bottom CTA card */}
      <section className="max-w-[1000px] mx-auto px-6 mt-20">
        <div className="salon-glass-strong rounded-2xl p-8 sm:p-12 text-center">
          <p className="font-mono-index text-xs tracking-[0.24em] uppercase text-[#F5C928] mb-3">
            Ready to Visit?
          </p>
          <h2 className="font-heading text-2xl sm:text-4xl font-semibold text-white mb-4">
            Reserve Your Selected Services
          </h2>
          <p className="text-white/78 text-[15px] max-w-xl mx-auto mb-8 leading-relaxed">
            Choose one or more services on our booking page and send your preferred date and time
            directly to our desk on WhatsApp.
          </p>
          <SlantedButton
            label="Book Appointment"
            icon={<CalendarCheck className="w-4 h-4" strokeWidth={2.2} />}
            size="lg"
            showChevron
            onClick={() => onNavigate('booking')}
          />
        </div>
      </section>
    </div>
  );
};
