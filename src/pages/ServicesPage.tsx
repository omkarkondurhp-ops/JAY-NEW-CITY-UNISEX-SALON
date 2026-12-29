import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  CalendarCheck,
  Camera,
  Crown,
  Droplets,
  LayoutGrid,
  List,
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
      return <Scissors className={className} strokeWidth={1.9} aria-hidden="true" />;
    case 'razor':
      return <Sparkles className={className} strokeWidth={1.9} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} strokeWidth={1.9} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} strokeWidth={1.9} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} strokeWidth={1.9} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} strokeWidth={1.9} aria-hidden="true" />;
    case 'wind':
      return <Wind className={className} strokeWidth={1.9} aria-hidden="true" />;
  }
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onPreselectService,
}) => {
  const [selectedCatId, setSelectedCatId] = useState<string>(SERVICE_CATEGORIES[0].id);
  const [viewMode, setViewMode] = useState<'focus' | 'all'>('focus');

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === selectedCatId) || SERVICE_CATEGORIES[0];

  const preWeddingWhatsappUrl = buildWhatsAppUrl(
    `Hello ${SALON_INFO.name}, I would like to inquire about Pre-Wedding Shoot grooming and availability.`
  );

  const jumpToPreWedding = () => {
    const el = document.getElementById('pre-wedding-highlight');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleBookService = (categoryId: string, serviceName: string) => {
    if (onPreselectService) {
      onPreselectService(categoryId, serviceName);
    } else {
      onNavigate('booking');
    }
  };

  return (
    <div className="bg-[#05070B] text-white">
      {/* 2027 Interactive Service Console Header (zero images, zero prices) */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-10 pb-8">
        <div className="tech-pod tech-chamfer p-8 sm:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div>
            <p className="font-mono-index text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-3">
              Interactive Menu Console · 7 Categories · 62 Services
            </p>
            <h1
              className="font-display font-bold text-gold-foil uppercase tracking-[0.11em] leading-[1.06] text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.3rem)' }}
            >
              Our Services
            </h1>
          </div>

          {/* Interactive View Switcher (Focus Console vs Complete 62-Service Catalog) */}
          <div className="flex items-center gap-2 shrink-0 self-start lg:self-end">
            <button
              type="button"
              onClick={() => setViewMode('focus')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold border cursor-pointer transition-colors tech-chamfer-sm ${
                viewMode === 'focus'
                  ? 'bg-[#0B3B91] text-[#F5C928] border-[#F5C928]'
                  : 'bg-[#05070B] text-white/75 border-[#F5C928]/30 hover:border-[#F5C928]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Focus Console</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold border cursor-pointer transition-colors tech-chamfer-sm ${
                viewMode === 'all'
                  ? 'bg-[#0B3B91] text-[#F5C928] border-[#F5C928]'
                  : 'bg-[#05070B] text-white/75 border-[#F5C928]/30 hover:border-[#F5C928]'
              }`}
            >
              <List className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All 62 Services</span>
            </button>
          </div>
        </div>
      </section>

      {/* Balanced 2×4 Precision Selector Deck (7 Categories + 8th Pre-Wedding Shoot) */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = viewMode === 'focus' && category.id === selectedCatId;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setSelectedCatId(category.id);
                  setViewMode('focus');
                }}
                className={`group text-left p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[122px] border tech-chamfer-sm ${
                  isSelected
                    ? 'tech-pod-royal text-white'
                    : 'tech-pod hover:border-[#F5C928] hover:bg-[#0B3B91]/25'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="text-[#F5C928]">{getCategoryIcon(category.iconKey)}</span>
                  <span className="font-mono-index text-xs text-white/70">
                    {category.index} · {category.services.length}
                  </span>
                </div>
                <h2
                  className={`font-heading text-sm font-bold leading-snug ${
                    isSelected ? 'text-[#F5C928]' : 'text-white group-hover:text-[#F5C928]'
                  }`}
                >
                  {category.name}
                </h2>
              </button>
            );
          })}

          {/* 8th Featured Royal & Gold Tile */}
          <button
            type="button"
            onClick={jumpToPreWedding}
            className="group text-left p-5 tech-pod-royal tech-chamfer-sm cursor-pointer flex flex-col justify-between min-h-[122px] hover:shadow-[0_0_28px_rgba(245,201,40,0.34)] transition-shadow"
          >
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="w-9 h-9 bg-[#F5C928] text-[#05070B] flex items-center justify-center">
                <Camera className="w-4.5 h-4.5" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <span className="font-mono-index text-[10px] tracking-[0.2em] uppercase text-[#F5C928]">
                Featured
              </span>
            </div>
            <h2 className="font-heading text-sm font-bold text-[#F5C928] leading-snug">
              Pre-Wedding Shoot Also Available
            </h2>
          </button>
        </div>
      </section>

      {/* Main Dynamic Service Display Bay */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 pb-12">
        {viewMode === 'focus' ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className={`tech-chamfer p-7 sm:p-11 lg:p-12 ${
                activeCategory.featuredDark ? 'tech-pod-royal' : 'tech-pod'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left Info Readout */}
                <div className="lg:col-span-4 lg:pr-8 lg:border-r lg:border-[#F5C928]/30">
                  <div className="flex items-center gap-4 mb-5">
                    <span className="font-display text-6xl font-bold text-gold-foil leading-none">
                      {activeCategory.index}
                    </span>
                    <div className="w-12 h-12 bg-[#F5C928] text-[#05070B] tech-chamfer-sm flex items-center justify-center">
                      {getCategoryIcon(activeCategory.iconKey)}
                    </div>
                  </div>
                  <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928] mb-2">
                    {activeCategory.featuredDark ? 'Featured Dark Suite' : 'Active Category'} ·{' '}
                    {activeCategory.services.length} Services
                  </p>
                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4">
                    {activeCategory.name}
                  </h2>
                  <p className="text-sm text-white/80 leading-[1.85] mb-7">
                    {activeCategory.description}
                  </p>
                  <SlantedButton
                    label="Book Category"
                    icon={<CalendarCheck className="w-4 h-4" strokeWidth={2.2} />}
                    size="md"
                    showChevron
                    onClick={() =>
                      handleBookService(activeCategory.id, activeCategory.services[0])
                    }
                  />
                </div>

                {/* Right Chamfered Interactive Service Tiles (click to book) */}
                <div className="lg:col-span-8">
                  <p className="font-mono-index text-[11px] tracking-[0.2em] uppercase text-white/60 mb-4">
                    Select any service to reserve on WhatsApp
                  </p>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {activeCategory.services.map((serviceName, idx) => {
                      const num = String(idx + 1).padStart(2, '0');
                      return (
                        <li key={serviceName}>
                          <button
                            type="button"
                            onClick={() => handleBookService(activeCategory.id, serviceName)}
                            className="group w-full h-full text-left p-4 bg-[#05070B]/80 border border-[#F5C928]/28 hover:border-[#F5C928] hover:bg-[#0B3B91]/40 tech-chamfer-sm transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono-index text-xs font-bold text-[#F5C928]">
                                {num}
                              </span>
                              <ArrowUpRight
                                className="w-3.5 h-3.5 text-[#F5C928]/45 group-hover:text-[#F5C928] transition-colors"
                                aria-hidden="true"
                              />
                            </div>
                            <span className="text-sm font-semibold text-white group-hover:text-[#F5C928] leading-snug">
                              {serviceName}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        ) : (
          /* All 62 Services Mode */
          <div className="space-y-6">
            {SERVICE_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className={`tech-chamfer p-7 sm:p-10 ${
                  category.featuredDark ? 'tech-pod-royal' : 'tech-pod'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-[#F5C928]/30">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-4xl font-bold text-gold-foil leading-none">
                      {category.index}
                    </span>
                    <div>
                      <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
                        {category.name}
                      </h2>
                      <p className="font-mono-index text-[11px] text-[#F5C928]">
                        {category.services.length} Services
                      </p>
                    </div>
                  </div>
                </div>
                <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0">
                  {category.services.map((serviceName, idx) => (
                    <li
                      key={serviceName}
                      className="flex items-baseline gap-3.5 py-3.5 border-b border-[#F5C928]/18"
                    >
                      <span className="font-mono-index text-xs font-bold text-[#F5C928] shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleBookService(category.id, serviceName)}
                        className="text-left text-sm font-semibold text-white/95 hover:text-[#F5C928] cursor-pointer leading-snug"
                      >
                        {serviceName}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Dedicated Illuminated Pre-Wedding Shoot Spotlight Console */}
      <section id="pre-wedding-highlight" className="max-w-[1400px] mx-auto px-4 sm:px-8 pb-12">
        <div className="tech-pod-royal tech-chamfer p-8 sm:p-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-start gap-6 max-w-3xl">
              <div className="w-16 h-16 bg-[#F5C928] text-[#05070B] tech-chamfer-sm flex items-center justify-center shrink-0">
                <Camera className="w-7 h-7" strokeWidth={2} aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono-index text-xs tracking-[0.24em] uppercase text-[#F5C928] mb-2">
                  Celebration Suite
                </p>
                <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white mb-3">
                  Pre-Wedding Shoot Also Available
                </h2>
                <p className="text-sm sm:text-[15px] text-white/85 leading-[1.8]">
                  Preparing for your pre-wedding portraits or engagement film? Our salon offers
                  coordinated grooming, hair setting, beard contouring, skin care prep, and styling
                  sessions designed to keep you camera-ready for every frame.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <SlantedButton
                label="Book Pre-Wedding"
                icon={<CalendarCheck className="w-4 h-4" strokeWidth={2.2} />}
                size="md"
                showChevron
                onClick={() => handleBookService('groom-packages', 'Pre-Wedding Groom Package')}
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

      {/* Bottom White Callout Bar */}
      <section className="bg-[#FFFFFF] text-[#05070B] border-y-2 border-[#F5C928]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <p className="luxury-spec-highlight text-xs text-[#0B3B91] mb-3">Ready to Visit?</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-luxury-ink mb-2">
              Reserve Your Selected Services
            </h2>
            <p className="text-sm text-[#05070B]/80 max-w-2xl">
              Choose one or more services on our booking page and send your preferred date and time
              directly to our desk on WhatsApp.
            </p>
          </div>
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
