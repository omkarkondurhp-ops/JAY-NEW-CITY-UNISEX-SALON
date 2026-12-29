import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Phone,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import {
  formatReadableDate,
  getAvailableTimeSlots,
  getTodayIsoDate,
  isSaturdayDateString,
  SALON_INFO,
  SERVICE_CATEGORIES,
} from '../data/salonData';
import { SlantedButton } from '../components/SlantedButton';
import { saveAppointmentToSupabase } from '../utils/appointmentsStore';

interface BookingPageProps {
  initialCategoryId?: string;
  initialServiceName?: string;
}

export const BookingPage: React.FC<BookingPageProps> = ({
  initialCategoryId,
  initialServiceName,
}) => {
  const todayIso = useMemo(() => getTodayIsoDate(), []);
  const { advanceMonths, maxAdvanceIso } = useMemo(() => {
    const parts = todayIso.split('-').map(Number);
    const baseYear = parts[0];
    const baseMonth = parts[1] - 1;
    const months: { year: number; month: number; label: string; shortLabel: string }[] = [];
    for (let i = 0; i < 12; i++) {
      const d = new Date(baseYear, baseMonth + i, 1);
      const y = d.getFullYear();
      const m = d.getMonth();
      months.push({
        year: y,
        month: m,
        label: d.toLocaleDateString('en-IN', { month: 'long' }),
        shortLabel: d.toLocaleDateString('en-IN', { month: 'short' }).toUpperCase().slice(0, 3),
      });
    }
    const last = months[months.length - 1];
    const lastDay = new Date(last.year, last.month + 1, 0);
    const maxIso = `${lastDay.getFullYear()}-${String(lastDay.getMonth() + 1).padStart(2, '0')}-${String(lastDay.getDate()).padStart(2, '0')}`;
    return { advanceMonths: months, maxAdvanceIso: maxIso };
  }, [todayIso]);

  const [guestName, setGuestName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');

  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    initialCategoryId || SERVICE_CATEGORIES[0].id
  );
  const [selectedServices, setSelectedServices] = useState<string[]>(() => {
    if (initialServiceName) return [initialServiceName];
    return ['Regular Haircut'];
  });

  const [bookingMode, setBookingMode] = useState<'today' | 'advance'>('today');
  const [preferredDate, setPreferredDate] = useState<string>(todayIso);
  const [activeMonthIdx, setActiveMonthIdx] = useState<number>(0);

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
  const [submitting, setSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    dateLabel: string;
    time: string;
    count: number;
  } | null>(null);
  const [timeMenuOpen, setTimeMenuOpen] = useState(false);
  const timeDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timeMenuOpen) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        timeDropdownRef.current &&
        !timeDropdownRef.current.contains(event.target as Node)
      ) {
        setTimeMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setTimeMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [timeMenuOpen]);

  const isAdvanceBooking = preferredDate > todayIso;

  const activeCalendarMonth = advanceMonths[activeMonthIdx] || advanceMonths[0];
  const calendarCells = useMemo(() => {
    if (!activeCalendarMonth) return [];
    const { year, month } = activeCalendarMonth;
    const firstWeekday = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const cells: ({ iso: string; day: number; isPast: boolean; isToday: boolean; isSaturday: boolean } | null)[] = [];
    for (let i = 0; i < firstWeekday; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= totalDays; day++) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dow = new Date(year, month, day).getDay();
      cells.push({
        iso,
        day,
        isPast: iso < todayIso,
        isToday: iso === todayIso,
        isSaturday: dow === 6,
      });
    }
    return cells;
  }, [activeCalendarMonth, todayIso]);

  const syncMonthToDate = (iso: string) => {
    const [y, m] = iso.split('-').map(Number);
    const idx = advanceMonths.findIndex((item) => item.year === y && item.month === m - 1);
    if (idx !== -1) setActiveMonthIdx(idx);
  };

  const handleSelectTodayMode = () => {
    setBookingMode('today');
    setPreferredDate(todayIso);
    setActiveMonthIdx(0);
  };

  const handleSelectAdvanceMode = () => {
    setBookingMode('advance');
    syncMonthToDate(preferredDate);
  };

  const handleDateInputChange = (rawIso: string) => {
    if (!rawIso || rawIso <= todayIso) {
      setPreferredDate(todayIso);
      setActiveMonthIdx(0);
      return;
    }
    const clamped = rawIso > maxAdvanceIso ? maxAdvanceIso : rawIso;
    setPreferredDate(clamped);
    setBookingMode('advance');
    syncMonthToDate(clamped);
  };

  useEffect(() => {
    if (initialCategoryId) setActiveCategoryId(initialCategoryId);
    if (initialServiceName) {
      setSelectedServices((prev) =>
        prev.includes(initialServiceName) ? prev : [...prev, initialServiceName]
      );
    }
  }, [initialCategoryId, initialServiceName]);

  useEffect(() => {
    if (!availableSlots.includes(preferredTime)) {
      setPreferredTime(availableSlots[0] || '10:30 AM');
    }
  }, [availableSlots, preferredTime]);

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ||
    SERVICE_CATEGORIES[0];

  const isSelectedSaturday = isSaturdayDateString(preferredDate);

  const toggleService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName]
    );
    if (validationNote) setValidationNote('');
  };

  const selectAllInActiveCategory = () => {
    setSelectedServices((prev) => {
      const merged = new Set([...prev, ...activeCategory.services]);
      return Array.from(merged);
    });
    if (validationNote) setValidationNote('');
  };

  const clearAllInActiveCategory = () => {
    setSelectedServices((prev) =>
      prev.filter((item) => !activeCategory.services.includes(item))
    );
  };

  const handleSubmitAppointment = async () => {
    setValidationNote('');
    setSubmittedSummary(null);

    if (!guestName.trim()) {
      setValidationNote('Please enter your full name.');
      return;
    }

    const digitsOnly = mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setValidationNote('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (selectedServices.length === 0) {
      setValidationNote('Please select at least one service before submitting.');
      return;
    }

    setSubmitting(true);
    try {
      const result = await saveAppointmentToSupabase({
        customerName: guestName,
        mobileNumber: digitsOnly,
        selectedServices,
        appointmentDate: preferredDate,
        appointmentTime: preferredTime,
        message: optionalMessage,
      });

      if (!result.saved) {
        setValidationNote(
          result.error
            ? `Database error: ${result.error}`
            : 'Could not save your appointment — Supabase connection is not configured.'
        );
        return;
      }

      setSubmittedSummary({
        dateLabel: formatReadableDate(preferredDate),
        time: preferredTime,
        count: selectedServices.length,
      });
      setGuestName('');
      setMobileNumber('');
      setOptionalMessage('');
      setSelectedServices(['Regular Haircut']);
      setBookingMode('today');
      setPreferredDate(todayIso);
      setActiveMonthIdx(0);
    } finally {
      setSubmitting(false);
    }
  };

  const step1Done = guestName.trim().length > 0;
  const step2Done = selectedServices.length > 0;
  const step3Done = Boolean(preferredDate && preferredTime);

  return (
    <div className="bg-[#05070B] text-white">
      {/* 2027 Interactive Configurator Masthead */}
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
                Interactive Booking Deck · Direct Appointment Request
              </p>
              <h1
                className="font-display font-bold text-gold-foil uppercase tracking-[0.11em] leading-[1.06] text-balance"
                style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.3rem)' }}
              >
                Book Appointment
              </h1>
            </div>
            <p className="text-sm text-white/80 max-w-md leading-relaxed">
              Select your services, choose today or an advance date and time slot, and submit
              your appointment request directly to our salon desk.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Deck: Configurator + Live Telemetry Summary */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-4 pb-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: White Interactive Configurator Deck */}
          <div className="lg:col-span-7">
            <div className="tech-chamber-white tech-chamfer tech-brackets p-6 sm:p-10 space-y-10">
              {/* Live 3-Step Progress Track */}
              <div className="grid grid-cols-3 gap-2 sm:gap-4 pb-6 border-b border-[#05070B]/15">
                {[
                  { num: '01', label: 'Guest', done: step1Done, icon: User },
                  { num: '02', label: 'Services', done: step2Done, icon: Sparkles },
                  { num: '03', label: 'Schedule', done: step3Done, icon: Calendar },
                ].map((step) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.num}
                      className={`px-3 py-3 border transition-colors tech-chamfer-sm ${
                        step.done
                          ? 'bg-[#0B3B91] text-white border-[#F5C928]'
                          : 'bg-[#05070B]/5 text-[#05070B]/70 border-[#05070B]/20'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span
                          className={`text-[10px] font-mono-index tracking-[0.2em] ${
                            step.done ? 'text-[#F5C928]' : 'text-[#05070B]/60'
                          }`}
                        >
                          {step.num}
                        </span>
                        {step.done ? (
                          <Check className="w-3.5 h-3.5 text-[#F5C928]" aria-hidden="true" />
                        ) : (
                          <Icon className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                        )}
                      </div>
                      <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em]">
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* 01 Guest Details */}
              <div className="space-y-5">
                <div>
                  <p className="font-mono-index text-[11px] tracking-[0.24em] uppercase text-[#0B3B91] mb-1">
                    01 · Guest Details
                  </p>
                  <h2 className="font-display text-2xl font-bold text-luxury-ink uppercase tracking-[0.09em]">
                    Your Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#05070B] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (validationNote) setValidationNote('');
                      }}
                      placeholder="Enter your full name"
                      className="atelier-input"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-mobile"
                      className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#05070B] mb-1.5"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="booking-mobile"
                      type="tel"
                      inputMode="numeric"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="atelier-input"
                    />
                  </div>
                </div>
              </div>

              <div className="atelier-rule" />

              {/* 02 Service Configurator */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono-index text-[11px] tracking-[0.24em] uppercase text-[#0B3B91] mb-1">
                      02 · Service Configurator
                    </p>
                    <h2 className="font-display text-2xl font-bold text-luxury-ink uppercase tracking-[0.09em]">
                      Select Services
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={selectAllInActiveCategory}
                      className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] bg-[#0B3B91] text-[#F5C928] border border-[#F5C928] cursor-pointer hover:bg-[#05070B] transition-colors tech-chamfer-sm"
                    >
                      Select All
                    </button>
                    <button
                      type="button"
                      onClick={clearAllInActiveCategory}
                      className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] bg-white text-[#05070B] border border-[#05070B]/30 cursor-pointer hover:border-[#0B3B91] transition-colors tech-chamfer-sm"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                {/* Category Tabs */}
                <div className="flex flex-wrap gap-2">
                  {SERVICE_CATEGORIES.map((category) => {
                    const isActive = category.id === activeCategory.id;
                    const catCount = category.services.filter((s) =>
                      selectedServices.includes(s)
                    ).length;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => setActiveCategoryId(category.id)}
                        className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.1em] border transition-colors cursor-pointer tech-chamfer-sm flex items-center gap-2 ${
                          isActive
                            ? 'bg-[#05070B] text-[#F5C928] border-[#F5C928]'
                            : 'bg-[#05070B]/5 text-[#05070B] border-[#05070B]/20 hover:border-[#0B3B91]'
                        }`}
                      >
                        <span>{category.name}</span>
                        {catCount > 0 && (
                          <span
                            className={`px-1.5 py-0.5 text-[10px] tabular-nums ${
                              isActive
                                ? 'bg-[#F5C928] text-[#05070B]'
                                : 'bg-[#0B3B91] text-white'
                            }`}
                          >
                            {catCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Active Category Service Tiles */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {activeCategory.services.map((service) => {
                    const isSelected = selectedServices.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        className={`flex items-center justify-between gap-3 px-4 py-3.5 text-left border transition-all cursor-pointer tech-chamfer-sm ${
                          isSelected
                            ? 'bg-[#0B3B91] text-white border-[#F5C928] shadow-[0_8px_20px_rgba(11,59,145,0.28)]'
                            : 'bg-white text-[#05070B] border-[#05070B]/20 hover:border-[#0B3B91] hover:bg-[#0B3B91]/5'
                        }`}
                      >
                        <span className="text-xs sm:text-[13px] font-bold leading-snug">
                          {service}
                        </span>
                        <span
                          className={`w-5 h-5 shrink-0 flex items-center justify-center border ${
                            isSelected
                              ? 'bg-[#F5C928] border-[#F5C928] text-[#05070B]'
                              : 'border-[#05070B]/30 text-transparent'
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Gold Chips */}
                {selectedServices.length > 0 && (
                  <div className="pt-2 space-y-2.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B3B91]">
                      Selected ({selectedServices.length})
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedServices.map((service) => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          aria-label={`Remove ${service}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F5C928] text-[#05070B] border border-[#05070B] text-[11px] font-bold cursor-pointer hover:bg-[#05070B] hover:text-[#F5C928] transition-colors tech-chamfer-sm"
                        >
                          <span>{service}</span>
                          <X className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="atelier-rule" />

              {/* 03 Date & Saturday-Aware Time */}
              <div className="space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="font-mono-index text-[11px] tracking-[0.24em] uppercase text-[#0B3B91] mb-1">
                      03 · Schedule Slot
                    </p>
                    <h2 className="font-display text-2xl font-bold text-luxury-ink uppercase tracking-[0.09em]">
                      Date &amp; Time
                    </h2>
                  </div>

                  {/* Today / Advance Booking Switcher */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSelectTodayMode}
                      className={`px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] border transition-colors cursor-pointer tech-chamfer-sm ${
                        bookingMode === 'today' && !isAdvanceBooking
                          ? 'bg-[#0B3B91] text-[#F5C928] border-[#F5C928]'
                          : 'bg-white text-[#05070B] border-[#05070B]/25 hover:border-[#0B3B91]'
                      }`}
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={handleSelectAdvanceMode}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] border transition-colors cursor-pointer tech-chamfer-sm ${
                        bookingMode === 'advance' || isAdvanceBooking
                          ? 'bg-[#05070B] text-[#F5C928] border-[#F5C928]'
                          : 'bg-white text-[#05070B] border-[#05070B]/25 hover:border-[#0B3B91]'
                      }`}
                    >
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Advance Date</span>
                    </button>
                  </div>
                </div>

                {/* Advance Multi-Month Calendar Console */}
                {bookingMode === 'advance' && (
                  <div className="border-2 border-[#0B3B91] bg-[#05070B] text-white p-4 sm:p-5 space-y-4 tech-chamfer-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5C928]/25 pb-3">
                      <div>
                        <p className="text-[10px] font-mono-index uppercase tracking-[0.22em] text-[#F5C928]">
                          Advance Booking Calendar
                        </p>
                        <p className="text-xs text-white/75 mt-0.5">
                          From today across all upcoming months
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveMonthIdx((prev) => Math.max(0, prev - 1))}
                          disabled={activeMonthIdx === 0}
                          aria-label="Previous month"
                          className="p-1.5 border border-[#F5C928]/45 text-[#F5C928] cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#0B3B91] transition-colors rounded-[2px]"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-white min-w-[116px] text-center">
                          {activeCalendarMonth?.label}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveMonthIdx((prev) =>
                              Math.min(advanceMonths.length - 1, prev + 1)
                            )
                          }
                          disabled={activeMonthIdx === advanceMonths.length - 1}
                          aria-label="Next month"
                          className="p-1.5 border border-[#F5C928]/45 text-[#F5C928] cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#0B3B91] transition-colors rounded-[2px]"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Upcoming Months Quick Strip (Month Name Only) */}
                    <div className="flex flex-wrap gap-2">
                      {advanceMonths.map((item, idx) => {
                        const isActiveMonth = idx === activeMonthIdx;
                        const hasSelectedDate =
                          preferredDate.startsWith(
                            `${item.year}-${String(item.month + 1).padStart(2, '0')}-`
                          );
                        return (
                          <button
                            key={`${item.year}-${item.month}`}
                            type="button"
                            onClick={() => setActiveMonthIdx(idx)}
                            className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] border transition-colors cursor-pointer rounded-[2px] ${
                              isActiveMonth
                                ? 'bg-[#F5C928] text-[#05070B] border-[#F5C928]'
                                : hasSelectedDate
                                  ? 'bg-[#0B3B91] text-[#F5C928] border-[#F5C928]'
                                  : 'bg-white/5 text-white/85 border-white/25 hover:border-[#F5C928]'
                            }`}
                          >
                            {item.shortLabel}
                          </button>
                        );
                      })}
                    </div>

                    {/* Weekday Header */}
                    <div className="grid grid-cols-7 gap-1 pt-1">
                      {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
                        <div
                          key={day}
                          className={`text-center text-[10px] font-bold tracking-[0.12em] py-1 ${
                            day === 'SAT' ? 'text-[#F5C928]' : 'text-white/60'
                          }`}
                        >
                          {day}
                        </div>
                      ))}

                      {calendarCells.map((cell, idx) => {
                        if (!cell) {
                          return <div key={`empty-${idx}`} className="h-9" />;
                        }
                        const isSelected = cell.iso === preferredDate;
                        return (
                          <button
                            key={cell.iso}
                            type="button"
                            disabled={cell.isPast}
                            onClick={() => setPreferredDate(cell.iso)}
                            aria-label={`${formatReadableDate(cell.iso)}${cell.isSaturday ? ' (Saturday Hours)' : ''}`}
                            className={`relative h-9 sm:h-10 text-xs font-bold tabular-nums border transition-all tech-chamfer-sm flex flex-col items-center justify-center ${
                              cell.isPast
                                ? 'border-transparent text-white/25 line-through cursor-not-allowed'
                                : isSelected
                                  ? 'bg-[#0B3B91] text-white border-[#F5C928] shadow-[0_0_16px_rgba(245,201,40,0.35)] cursor-pointer'
                                  : cell.isToday
                                    ? 'bg-white/10 text-[#F5C928] border-[#F5C928]/70 hover:bg-[#0B3B91]/60 cursor-pointer'
                                    : 'bg-white/5 text-white border-white/10 hover:border-[#F5C928] hover:bg-[#0B3B91]/40 cursor-pointer'
                            }`}
                          >
                            <span>{cell.day}</span>
                            {!cell.isPast && cell.isSaturday && (
                              <span
                                className="absolute bottom-1 w-1 h-1 bg-[#F5C928]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-[10px] tracking-[0.12em] uppercase text-white/70">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-[#F5C928] inline-block" />
                        Saturday (10:30 AM – 05:00 PM)
                      </span>
                      <span>Past dates disabled</span>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#05070B] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={todayIso}
                      max={maxAdvanceIso}
                      value={preferredDate}
                      onChange={(e) => handleDateInputChange(e.target.value)}
                      className="atelier-input cursor-pointer"
                      required
                    />
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {isAdvanceBooking ? (
                        <span className="inline-block px-2.5 py-1 bg-[#F5C928] text-[#05070B] text-[10px] font-bold uppercase tracking-[0.14em] tech-chamfer-sm">
                          Advance Booking
                        </span>
                      ) : (
                        <span className="inline-block px-2.5 py-1 bg-[#05070B] text-white text-[10px] font-bold uppercase tracking-[0.14em] tech-chamfer-sm">
                          Today
                        </span>
                      )}
                      {isSelectedSaturday && (
                        <span className="inline-block px-2.5 py-1 bg-[#0B3B91] text-[#F5C928] text-[10px] font-bold uppercase tracking-[0.14em] tech-chamfer-sm">
                          Saturday Hours: 10:30 AM – 05:00 PM
                        </span>
                      )}
                    </div>
                  </div>

                  <div ref={timeDropdownRef} className="relative">
                    <label
                      htmlFor="booking-time-trigger"
                      className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#05070B] mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <button
                      id="booking-time-trigger"
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={timeMenuOpen}
                      onClick={() => setTimeMenuOpen((prev) => !prev)}
                      className="w-full flex items-center justify-between gap-3 bg-white border-0 border-b-2 border-[#05070B]/28 hover:border-[#0B3B91] focus:border-[#0B3B91] focus:outline-none py-[0.7rem] px-1 text-sm font-bold text-[#05070B] cursor-pointer transition-colors"
                    >
                      <span className="inline-flex items-center gap-2 tabular-nums">
                        <Clock className="w-4 h-4 text-[#0B3B91]" aria-hidden="true" />
                        <span>{preferredTime}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#0B3B91] transition-transform duration-200 ${
                          timeMenuOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {timeMenuOpen && (
                      <div
                        role="listbox"
                        aria-label="Available appointment times"
                        className="absolute left-0 right-0 sm:left-auto sm:right-0 sm:min-w-[340px] mt-2 z-40 bg-white border-2 border-[#0B3B91] shadow-[0_24px_60px_rgba(11,59,145,0.28)] rounded-[2px] overflow-hidden"
                      >
                        <div className="bg-[#0B3B91] text-white px-4 py-2.5 flex items-center justify-between gap-2 border-b-2 border-[#F5C928]">
                          <span className="text-[11px] font-bold uppercase tracking-[0.18em]">
                            Select Time Slot
                          </span>
                          <span className="text-[10px] uppercase tracking-[0.12em] text-[#F5C928] font-bold">
                            {isSelectedSaturday ? 'Saturday' : 'Daily'} · {availableSlots.length}
                          </span>
                        </div>

                        <div className="p-3 grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-64 overflow-y-auto bg-white">
                          {availableSlots.map((slot) => {
                            const isSelected = slot === preferredTime;
                            return (
                              <button
                                key={slot}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => {
                                  setPreferredTime(slot);
                                  setTimeMenuOpen(false);
                                }}
                                className={`px-2.5 py-2.5 text-[11px] font-bold tabular-nums border rounded-[2px] transition-all cursor-pointer flex items-center justify-center gap-1 ${
                                  isSelected
                                    ? 'bg-[#0B3B91] text-white border-[#F5C928] shadow-[0_4px_14px_rgba(11,59,145,0.28)]'
                                    : 'bg-white text-[#0B3B91] border-[#0B3B91]/20 hover:bg-[#0B3B91]/8 hover:border-[#0B3B91]'
                                }`}
                              >
                                <span>{slot}</span>
                                {isSelected && (
                                  <Check
                                    className="w-3 h-3 text-[#F5C928] shrink-0"
                                    strokeWidth={3}
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#05070B] mb-1.5"
                  >
                    Optional Message
                  </label>
                  <textarea
                    id="booking-message"
                    rows={2}
                    value={optionalMessage}
                    onChange={(e) => setOptionalMessage(e.target.value)}
                    placeholder="Any styling request or preferred note..."
                    className="atelier-input resize-none"
                  />
                </div>
              </div>

              {validationNote && (
                <div className="border-l-4 border-[#F5C928] bg-[#05070B] text-white px-4 py-3 text-xs leading-relaxed">
                  {validationNote}
                </div>
              )}

              {submittedSummary && (
                <div className="border-l-4 border-[#F5C928] bg-[#0B3B91] text-white px-4 py-3.5 text-xs flex items-start gap-2.5 leading-relaxed">
                  <CheckCircle2
                    className="w-4 h-4 text-[#F5C928] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Thank you! Your appointment request ({submittedSummary.count}{' '}
                    {submittedSummary.count === 1 ? 'service' : 'services'} on{' '}
                    {submittedSummary.dateLabel} at {submittedSummary.time}) has been submitted.
                  </span>
                </div>
              )}

              {/* Single Action: Submit Appointment directly to Supabase */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#05070B]/15">
                <p className="text-[11px] text-[#05070B]/70 max-w-xs leading-relaxed">
                  Your appointment request is sent directly to our salon booking desk.
                </p>
                <SlantedButton
                  type="button"
                  onClick={handleSubmitAppointment}
                  disabled={submitting}
                  size="lg"
                  label={submitting ? 'Submitting...' : 'Submit Appointment'}
                  icon={<Send className="w-4 h-4" />}
                  active
                />
              </div>
            </div>
          </div>

          {/* Right: Sticky Live Booking Telemetry & Summary Console */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="tech-pod-royal tech-chamfer p-7 sm:p-9 space-y-7">
              <div className="border-b border-[#F5C928]/35 pb-5">
                <p className="font-mono-index text-[11px] tracking-[0.24em] uppercase text-[#F5C928] mb-1.5">
                  Live Booking Summary
                </p>
                <h2 className="font-display text-2xl font-bold text-white uppercase tracking-[0.09em]">
                  Reservation Notes
                </h2>
              </div>

              {/* Live Readout Rows */}
              <dl className="space-y-4 text-xs">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3.5">
                  <dt className="text-[#F5C928] uppercase tracking-[0.18em]">Guest</dt>
                  <dd className="text-white font-bold text-right">
                    {guestName.trim() || '—'}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3.5">
                  <dt className="text-[#F5C928] uppercase tracking-[0.18em]">Date</dt>
                  <dd className="text-white font-bold text-right space-y-1.5">
                    <span className="block">{formatReadableDate(preferredDate)}</span>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {isAdvanceBooking ? (
                        <span className="inline-block px-2 py-0.5 bg-[#FFFFFF] text-[#05070B] text-[10px] font-bold uppercase tracking-[0.12em]">
                          Advance
                        </span>
                      ) : (
                        <span className="inline-block px-2 py-0.5 bg-white/15 text-white text-[10px] font-bold uppercase tracking-[0.12em]">
                          Today
                        </span>
                      )}
                      {isSelectedSaturday && (
                        <span className="inline-block px-2 py-0.5 bg-[#F5C928] text-[#05070B] text-[10px] font-bold uppercase tracking-[0.12em]">
                          Saturday Hours
                        </span>
                      )}
                    </div>
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3.5">
                  <dt className="text-[#F5C928] uppercase tracking-[0.18em]">Time</dt>
                  <dd className="text-white font-bold text-right tabular-nums">
                    {preferredTime}
                  </dd>
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#F5C928] uppercase tracking-[0.18em]">
                      Selected Services
                    </dt>
                    <span className="px-2 py-0.5 bg-[#F5C928] text-[#05070B] text-[10px] font-bold tabular-nums">
                      {selectedServices.length}
                    </span>
                  </div>
                  <dd>
                    {selectedServices.length === 0 ? (
                      <p className="text-white/60 text-xs">No services selected yet.</p>
                    ) : (
                      <ul className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                        {selectedServices.slice(0, 6).map((service) => (
                          <li
                            key={service}
                            className="flex items-center gap-2 text-white/95 text-xs"
                          >
                            <span className="w-1.5 h-1.5 bg-[#F5C928] shrink-0" />
                            <span>{service}</span>
                          </li>
                        ))}
                        {selectedServices.length > 6 && (
                          <li className="text-[11px] text-[#F5C928] pt-1">
                            + {selectedServices.length - 6} more selected
                          </li>
                        )}
                      </ul>
                    )}
                  </dd>
                </div>
              </dl>

              <div className="atelier-rule" />

              {/* Verbatim Opening Hours */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#F5C928]">
                  <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-xs font-bold uppercase tracking-[0.22em]">
                    Opening Hours
                  </h3>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-white/80">{SALON_INFO.hours.regularLabel}</span>
                    <span className="text-white font-bold tabular-nums">
                      {SALON_INFO.hours.regularTime}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-white/80">{SALON_INFO.hours.saturdayLabel}</span>
                    <span className="text-[#F5C928] font-bold tabular-nums">
                      {SALON_INFO.hours.saturdayTime}
                    </span>
                  </div>
                </div>
              </div>

              <div className="atelier-rule" />

              {/* Phone (Exact user-requested heading & format) */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-[#F5C928]">
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <h3 className="text-xs font-bold uppercase tracking-[0.22em]">
                    Phone
                  </h3>
                </div>
                <div className="flex flex-col gap-2">
                  {SALON_INFO.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="text-base sm:text-lg font-bold text-white hover:text-[#F5C928] transition-colors tabular-nums tracking-[0.12em]"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
