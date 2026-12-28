import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Clock,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatReadableDate,
  getAvailableTimeSlots,
  getTodayIsoDate,
  isSaturdayDateString,
  SALON_INFO,
  SERVICE_CATEGORIES,
} from '../data/salonData';
import { SlantedButton } from '../components/SlantedButton';

interface BookingPageProps {
  initialCategoryId?: string;
  initialServiceName?: string;
}

export const BookingPage: React.FC<BookingPageProps> = ({
  initialCategoryId,
  initialServiceName,
}) => {
  const todayIso = useMemo(() => getTodayIsoDate(), []);

  // 01. Guest Details
  const [guestName, setGuestName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');

  // 02. Select Services (default active category: Haircut & Styling, default selected: Regular Haircut)
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    initialCategoryId || SERVICE_CATEGORIES[0].id
  );
  const [selectedServices, setSelectedServices] = useState<string[]>(() => {
    if (initialServiceName) return [initialServiceName];
    return ['Regular Haircut'];
  });

  // 03. Preferred Schedule
  const [preferredDate, setPreferredDate] = useState<string>(todayIso);
  const availableSlots = useMemo(
    () => getAvailableTimeSlots(preferredDate),
    [preferredDate]
  );
  const [preferredTime, setPreferredTime] = useState<string>(() => {
    const initialSlots = getAvailableTimeSlots(todayIso);
    return initialSlots[0] || '08:30 AM';
  });
  const [optionalMessage, setOptionalMessage] = useState('');
  const [validationNote, setValidationNote] = useState('');

  useEffect(() => {
    if (initialCategoryId) setActiveCategoryId(initialCategoryId);
    if (initialServiceName) {
      setSelectedServices((prev) =>
        prev.includes(initialServiceName) ? prev : [...prev, initialServiceName]
      );
    }
  }, [initialCategoryId, initialServiceName]);

  // Keep selected time strictly within valid range when switching to/from Saturday
  useEffect(() => {
    if (!availableSlots.includes(preferredTime)) {
      setPreferredTime(availableSlots[0] || '10:30 AM');
    }
  }, [availableSlots, preferredTime]);

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) || SERVICE_CATEGORIES[0];

  const isSelectedSaturday = isSaturdayDateString(preferredDate);

  const toggleService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
  };

  const handleSelectAllInCategory = () => {
    setSelectedServices((prev) => {
      const merged = new Set([...prev, ...activeCategory.services]);
      return Array.from(merged);
    });
  };

  const handleClearAll = () => {
    setSelectedServices([]);
  };

  const handleBookViaWhatsApp = () => {
    setValidationNote('');

    if (!guestName.trim()) {
      setValidationNote('Please enter your full name in Guest Details.');
      return;
    }
    if (mobileNumber.replace(/\D/g, '').length < 10) {
      setValidationNote('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (selectedServices.length === 0) {
      setValidationNote('Please select at least one service to continue.');
      return;
    }

    const lines = [
      `Hello ${SALON_INFO.name},`,
      `I would like to book an appointment:`,
      ``,
      `Name: ${guestName.trim()}`,
      `Mobile: ${mobileNumber.trim()}`,
      `Services (${selectedServices.length}): ${selectedServices.join(', ')}`,
      `Preferred Date: ${formatReadableDate(preferredDate)}`,
      `Preferred Time: ${preferredTime}`,
    ];
    if (optionalMessage.trim()) {
      lines.push(`Message: ${optionalMessage.trim()}`);
    }

    const url = buildWhatsAppUrl(lines.join('\n'), SALON_INFO.whatsappPrimary.number);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#05070B] text-white pb-20 lg:pb-28">
      {/* Page Header */}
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
            Appointment Desk · Direct WhatsApp Reservation
          </p>
          <h1
            className="font-display font-bold text-gold-foil uppercase tracking-[0.10em] leading-[1.08] mb-4 text-balance"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}
          >
            Book Appointment
          </h1>
          <p className="font-editorial italic text-lg sm:text-xl text-white/85 max-w-2xl mx-auto">
            Select your services, choose your date and time, and send your booking request directly
            to our desk on WhatsApp.
          </p>
        </div>
      </section>

      {/* Main 2-column grid */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-10 items-start">
          {/* Left: Multi-step White Reservation Card with Gold Border */}
          <div className="lg:col-span-8 bg-[#FFFFFF] text-[#05070B] rounded-2xl border-2 border-[#F5C928] p-6 sm:p-10 shadow-[0_28px_70px_rgba(0,0,0,0.5)] space-y-10">
            {/* Step 01. Guest Details */}
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-semibold text-[#05070B] pb-3 mb-5 border-b border-[#05070B]/15 flex items-baseline gap-2.5">
                <span className="font-mono-index text-sm text-[#0B3B91] font-semibold">01.</span>
                Guest Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block font-mono-index text-[11px] tracking-[0.16em] uppercase text-[#05070B]/80 font-medium mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-[#05070B]/25 bg-white px-4 py-2.5 text-sm text-[#05070B] placeholder:text-[#05070B]/40 focus:border-[#0B3B91] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-mobile"
                    className="block font-mono-index text-[11px] tracking-[0.16em] uppercase text-[#05070B]/80 font-medium mb-1.5"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="booking-mobile"
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="+91 70000 00000"
                    className="w-full rounded-lg border border-[#05070B]/25 bg-white px-4 py-2.5 text-sm text-[#05070B] placeholder:text-[#05070B]/40 focus:border-[#0B3B91] focus:outline-none font-mono-index"
                  />
                </div>
              </div>
            </div>

            {/* Step 02. Select Services */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-5 border-b border-[#05070B]/15">
                <h2 className="font-heading text-xl sm:text-2xl font-semibold text-[#05070B] flex items-baseline gap-2.5">
                  <span className="font-mono-index text-sm text-[#0B3B91] font-semibold">02.</span>
                  Select Services
                </h2>

                <div className="flex items-center gap-3 text-xs font-mono-index">
                  <button
                    type="button"
                    onClick={handleSelectAllInCategory}
                    className="text-[#0B3B91] font-semibold hover:underline cursor-pointer"
                  >
                    Select All
                  </button>
                  <span className="text-[#05070B]/30" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="text-[#05070B]/70 hover:text-[#05070B] hover:underline cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              {/* Category Tabs */}
              <div
                role="tablist"
                aria-label="Service Categories"
                className="flex flex-wrap gap-2 mb-5"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const isActive = category.id === activeCategoryId;
                  return (
                    <button
                      key={category.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveCategoryId(category.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer border ${
                        isActive
                          ? 'bg-[#0B3B91] text-white border-[#0B3B91]'
                          : 'bg-[#05070B]/[0.04] text-[#05070B]/80 border-[#05070B]/15 hover:border-[#F5C928] hover:text-[#05070B]'
                      }`}
                    >
                      {category.name}
                    </button>
                  );
                })}
              </div>

              {/* Multi-select Checkboxes for active category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 mb-6">
                {activeCategory.services.map((serviceName) => {
                  const checked = selectedServices.includes(serviceName);
                  return (
                    <label
                      key={serviceName}
                      className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm cursor-pointer transition-colors select-none ${
                        checked
                          ? 'bg-[#0B3B91]/10 border-[#0B3B91] text-[#05070B] font-medium'
                          : 'bg-white border-[#05070B]/15 text-[#05070B]/80 hover:border-[#F5C928]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleService(serviceName)}
                        className="sr-only"
                      />
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                          checked
                            ? 'bg-[#0B3B91] border-[#0B3B91] text-white'
                            : 'border-[#05070B]/35 bg-white'
                        }`}
                        aria-hidden="true"
                      >
                        {checked && <Check className="w-3 h-3" strokeWidth={3} />}
                      </span>
                      <span className="leading-snug">{serviceName}</span>
                    </label>
                  );
                })}
              </div>

              {/* Removable Gold Chips */}
              <div className="pt-4 border-t border-[#05070B]/10">
                <p className="font-mono-index text-[11px] tracking-[0.15em] uppercase text-[#05070B]/65 mb-2.5">
                  Selected ({selectedServices.length})
                </p>
                {selectedServices.length === 0 ? (
                  <p className="text-sm text-[#05070B]/55 italic">
                    No services selected yet. Choose one or more services above.
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {selectedServices.map((srv) => (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => toggleService(srv)}
                        aria-label={`Remove ${srv}`}
                        className="inline-flex items-center gap-1.5 rounded-md bg-[#F5C928] text-[#05070B] px-3 py-1 text-xs font-semibold hover:bg-[#c99a14] transition-colors cursor-pointer"
                      >
                        <span>{srv}</span>
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Step 03. Preferred Schedule */}
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-semibold text-[#05070B] pb-3 mb-5 border-b border-[#05070B]/15 flex items-baseline gap-2.5">
                <span className="font-mono-index text-sm text-[#0B3B91] font-semibold">03.</span>
                Preferred Schedule
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block font-mono-index text-[11px] tracking-[0.16em] uppercase text-[#05070B]/80 font-medium mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => {
                      const next = e.target.value;
                      if (next >= todayIso) setPreferredDate(next);
                    }}
                    className="w-full rounded-lg border border-[#05070B]/25 bg-white px-4 py-2.5 text-sm text-[#05070B] focus:border-[#0B3B91] focus:outline-none font-mono-index"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block font-mono-index text-[11px] tracking-[0.16em] uppercase text-[#05070B]/80 font-medium mb-1.5"
                  >
                    Available Time
                  </label>
                  <select
                    id="booking-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full rounded-lg border border-[#05070B]/25 bg-white px-4 py-2.5 text-sm text-[#05070B] focus:border-[#0B3B91] focus:outline-none font-mono-index"
                  >
                    {availableSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="font-mono-index text-xs text-[#0B3B91] mb-5">
                {isSelectedSaturday
                  ? 'Saturday schedule active: slots filtered to 10:30 AM – 04:30 PM.'
                  : 'Standard schedule active: slots available from 08:30 AM – 08:30 PM.'}
              </p>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block font-mono-index text-[11px] tracking-[0.16em] uppercase text-[#05070B]/80 font-medium mb-1.5"
                >
                  Optional Message
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={optionalMessage}
                  onChange={(e) => setOptionalMessage(e.target.value)}
                  placeholder="Share any preference, group request, or pre-wedding timing details…"
                  className="w-full rounded-lg border border-[#05070B]/25 bg-white px-4 py-2.5 text-sm text-[#05070B] placeholder:text-[#05070B]/40 focus:border-[#0B3B91] focus:outline-none resize-none"
                />
              </div>
            </div>

            {validationNote && (
              <p className="text-xs font-medium text-[#05070B] bg-[#F5C928]/25 border border-[#F5C928] rounded-lg px-4 py-3">
                {validationNote}
              </p>
            )}

            {/* Single Action Button: Book via WhatsApp (NO Confirm Appointment button) */}
            <div className="pt-2 border-t border-[#05070B]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#05070B]/65 max-w-sm leading-relaxed">
                Opens WhatsApp with your details and selected services pre-filled to{' '}
                <span className="font-mono-index font-semibold text-[#05070B]">
                  {SALON_INFO.whatsappPrimary.display}
                </span>
                .
              </p>

              <SlantedButton
                label="Book via WhatsApp"
                icon={<MessageCircle className="w-4 h-4" strokeWidth={2.2} />}
                size="lg"
                showChevron
                onClick={handleBookViaWhatsApp}
              />
            </div>
          </div>

          {/* Right Sticky Dark Sidebar: Reservation Notes */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="salon-glass-strong rounded-2xl p-7 sm:p-8 space-y-7">
              <div>
                <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928] mb-1">
                  Salon Desk
                </p>
                <h2 className="font-heading text-2xl font-semibold text-white">
                  Reservation Notes
                </h2>
              </div>

              {/* Verbatim Opening Hours */}
              <div className="pt-5 border-t border-[#F5C928]/25 space-y-3">
                <p className="font-mono-index text-[11px] tracking-[0.2em] uppercase text-white/60 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#F5C928]" aria-hidden="true" />
                  Opening Hours
                </p>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-white/95 font-medium">{SALON_INFO.hours.regularLabel}</p>
                    <p className="font-mono-index text-[#F5C928] mt-0.5">
                      {SALON_INFO.hours.regularTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-white/95 font-medium">{SALON_INFO.hours.saturdayLabel}</p>
                    <p className="font-mono-index text-[#F5C928] mt-0.5">
                      {SALON_INFO.hours.saturdayTime}
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="pt-5 border-t border-[#F5C928]/25 space-y-2.5">
                <p className="font-mono-index text-[11px] tracking-[0.2em] uppercase text-white/60 flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#F5C928]" aria-hidden="true" />
                  Phone
                </p>
                <div className="space-y-2">
                  {SALON_INFO.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="block font-mono-index text-[15px] text-white hover:text-[#F5C928] transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
