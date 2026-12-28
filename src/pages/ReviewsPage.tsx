import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageSquareQuote, Send, Star } from 'lucide-react';
import { ALL_SERVICES_LIST, SALON_INFO } from '../data/salonData';
import {
  loadPublicReviews,
  PublicSalonReview,
  submitPublicReview,
} from '../utils/reviewsStore';
import { SlantedButton } from '../components/SlantedButton';

function formatReviewDate(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const ReviewsPage: React.FC = () => {
  const [reviews, setReviews] = useState<PublicSalonReview[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [serviceVisited, setServiceVisited] = useState<string>(ALL_SERVICES_LIST[0] || 'Regular Haircut');
  const [fullName, setFullName] = useState<string>('');
  const [publicAuthorized, setPublicAuthorized] = useState<boolean>(true);
  const [privateMobile, setPrivateMobile] = useState<string>('');
  const [experience, setExperience] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string>('');
  const [submittedSuccess, setSubmittedSuccess] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;
    loadPublicReviews().then((data) => {
      if (mounted) {
        setReviews(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmittedSuccess(false);

    if (!fullName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!publicAuthorized) {
      setFormError('Please authorize public display of your testimonial before submitting.');
      return;
    }
    const mobileDigits = privateMobile.replace(/\D/g, '');
    if (mobileDigits.length < 10) {
      setFormError('Please enter a valid 10-digit private mobile number.');
      return;
    }
    if (experience.trim().length < 8) {
      setFormError('Please share a brief note about your experience at the salon.');
      return;
    }

    setSubmitting(true);
    try {
      const saved = await submitPublicReview({
        guestName: fullName.trim(),
        serviceVisited,
        rating,
        quote: experience.trim(),
        publicAuthorized,
        privateMobile: privateMobile.trim(),
      });

      setReviews((prev) => [saved, ...prev.filter((item) => item.id !== saved.id)]);
      setFullName('');
      setPrivateMobile('');
      setExperience('');
      setRating(5);
      setPublicAuthorized(true);
      setSubmittedSuccess(true);
    } catch {
      setFormError('Could not save your review right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#05070B] text-white pb-20 lg:pb-28">
      {/* Header */}
      <section className="relative pt-14 pb-12 lg:pt-20 lg:pb-16 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 0%, rgba(11,59,145,0.28) 0%, transparent 72%)',
          }}
        />
        <div className="relative max-w-[1000px] mx-auto px-6 text-center">
          <p className="font-mono-index text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-4">
            Guest Impressions · Verified Submissions Only
          </p>
          <h1
            className="font-display font-bold text-gold-foil uppercase tracking-[0.10em] leading-[1.08] mb-4 text-balance"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.2rem)' }}
          >
            Client Reviews
          </h1>
          <p className="font-editorial italic text-lg sm:text-xl text-white/85 max-w-2xl mx-auto">
            Every testimonial shown here comes directly from a real guest of {SALON_INFO.name}.
            Private mobile numbers are never displayed publicly.
          </p>
        </div>
      </section>

      {/* Main 2-column grid: Left Client Testimonials, Right White Submit Your Review Card */}
      <section className="max-w-[1280px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Client Testimonials */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-end justify-between gap-4 pb-4 border-b border-[#F5C928]/25">
              <div>
                <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#F5C928] mb-1">
                  Public Board
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-white">
                  Client Testimonials
                </h2>
              </div>
              <span className="font-mono-index text-xs text-white/65">
                {reviews.length} {reviews.length === 1 ? 'Review' : 'Reviews'}
              </span>
            </div>

            {loading ? (
              <div className="salon-glass rounded-2xl p-10 text-center text-white/70 text-sm">
                Loading testimonials…
              </div>
            ) : reviews.length === 0 ? (
              <div className="salon-glass rounded-2xl p-10 sm:p-14 text-center">
                <div className="w-14 h-14 mx-auto rounded-full border border-[#F5C928]/50 bg-[#0B3B91]/25 flex items-center justify-center mb-5">
                  <MessageSquareQuote className="w-6 h-6 text-[#F5C928]" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-2xl text-white font-semibold mb-3">
                  No Reviews Yet
                </h3>
                <p className="text-white/75 text-[15px] max-w-md mx-auto leading-relaxed">
                  We never publish placeholder or sample testimonials. Visited us recently? Be the
                  first guest to share your honest experience using the review card.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {reviews.map((item) => (
                  <article
                    key={item.id}
                    className="salon-glass rounded-2xl p-7 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-4 h-4 ${
                              starIdx <= item.rating
                                ? 'text-[#F5C928] fill-[#F5C928]'
                                : 'text-white/25'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <time className="font-mono-index text-xs text-white/60">
                        {formatReviewDate(item.createdAt)}
                      </time>
                    </div>

                    <blockquote className="font-editorial italic text-lg sm:text-xl text-white/95 leading-relaxed mb-6">
                      “{item.quote}”
                    </blockquote>

                    <div className="pt-4 border-t border-white/12 flex flex-wrap items-center justify-between gap-3 text-sm">
                      <span className="font-heading font-semibold text-[#F5C928]">
                        {item.guestName}
                      </span>
                      <span className="font-mono-index text-xs text-white/70">
                        {item.serviceVisited}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Submit Your Review (white card with gold border) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-[#FFFFFF] text-[#05070B] rounded-2xl border-2 border-[#F5C928] p-7 sm:p-9 shadow-[0_28px_70px_rgba(0,0,0,0.48)]">
              <p className="font-mono-index text-[11px] tracking-[0.22em] uppercase text-[#0B3B91] font-semibold mb-1.5">
                Share Your Visit
              </p>
              <h2 className="font-heading text-2xl sm:text-[26px] font-semibold text-[#05070B] mb-2">
                Submit Your Review
              </h2>
              <p className="text-sm text-[#05070B]/70 mb-6 leading-relaxed">
                Your mobile number stays private and is never shown on our public testimonials board.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Star Rating */}
                <div>
                  <label className="block font-mono-index text-[11px] tracking-[0.16em] uppercase text-[#05070B]/80 font-medium mb-2">
                    Star Rating
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = value <= (hoverRating || rating);
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setRating(value)}
                          onMouseEnter={() => setHoverRating(value)}
                          onMouseLeave={() => setHoverRating(0)}
                          aria-label={`Rate ${value} out of 5 stars`}
                          className="p-1 cursor-pointer transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#0B3B91] rounded"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              active ? 'text-[#F5C928] fill-[#F5C928]' : 'text-[#05070B]/25'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="font-mono-index text-xs text-[#0B3B91] font-semibold ml-1">
                      {rating} / 5
                    </span>
                  </div>
                </div>

                {/* Service Visited */}
                <div>
                  <label
                    htmlFor="review-service"
                    className="block font-mono-index text-[11px] tracking-[0.16em] uppercase text-[#05070B]/80 font-medium mb-1.5"
                  >
                    Service Visited
                  </label>
                  <select
                    id="review-service"
                    value={serviceVisited}
                    onChange={(e) => setServiceVisited(e.target.value)}
                    className="w-full rounded-lg border border-[#05070B]/25 bg-white px-3.5 py-2.5 text-sm text-[#05070B] focus:border-[#0B3B91] focus:outline-none"
                  >
                    {ALL_SERVICES_LIST.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="review-name"
                    className="block font-mono-index text-[11px] tracking-[0.16em] uppercase text-[#05070B]/80 font-medium mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-lg border border-[#05070B]/25 bg-white px-3.5 py-2.5 text-sm text-[#05070B] placeholder:text-[#05070B]/40 focus:border-[#0B3B91] focus:outline-none"
                  />
                </div>

                {/* Private Mobile Number */}
                <div>
                  <label
                    htmlFor="review-mobile"
                    className="block font-mono-index text-[11px] tracking-[0.16em] uppercase text-[#05070B]/80 font-medium mb-1.5"
                  >
                    Private Mobile Number (Never Displayed)
                  </label>
                  <input
                    id="review-mobile"
                    type="tel"
                    required
                    value={privateMobile}
                    onChange={(e) => setPrivateMobile(e.target.value)}
                    placeholder="+91 70000 00000"
                    className="w-full rounded-lg border border-[#05070B]/25 bg-white px-3.5 py-2.5 text-sm text-[#05070B] placeholder:text-[#05070B]/40 focus:border-[#0B3B91] focus:outline-none font-mono-index"
                  />
                </div>

                {/* Experience Textarea */}
                <div>
                  <label
                    htmlFor="review-experience"
                    className="block font-mono-index text-[11px] tracking-[0.16em] uppercase text-[#05070B]/80 font-medium mb-1.5"
                  >
                    Your Experience
                  </label>
                  <textarea
                    id="review-experience"
                    rows={4}
                    required
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Tell fellow guests about your visit, hygiene, or grooming results…"
                    className="w-full rounded-lg border border-[#05070B]/25 bg-white px-3.5 py-2.5 text-sm text-[#05070B] placeholder:text-[#05070B]/40 focus:border-[#0B3B91] focus:outline-none resize-none"
                  />
                </div>

                {/* Public display authorization checkbox */}
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={publicAuthorized}
                    onChange={(e) => setPublicAuthorized(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#0B3B91] rounded"
                  />
                  <span className="text-xs text-[#05070B]/75 leading-relaxed">
                    I authorize {SALON_INFO.name} to display my name, rating, service visited, and
                    review publicly. My mobile number will remain private.
                  </span>
                </label>

                {formError && (
                  <p className="text-xs font-medium text-[#05070B] bg-[#F5C928]/25 border border-[#F5C928] rounded-lg px-3.5 py-2.5">
                    {formError}
                  </p>
                )}

                {submittedSuccess && (
                  <div className="flex items-center gap-2 text-xs font-medium text-[#0B3B91] bg-[#0B3B91]/10 border border-[#0B3B91]/30 rounded-lg px-3.5 py-2.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Thank you! Your review is now live on Client Testimonials.</span>
                  </div>
                )}

                <div className="pt-1">
                  <SlantedButton
                    type="submit"
                    label={submitting ? 'Submitting…' : 'Submit Review'}
                    icon={<Send className="w-4 h-4" strokeWidth={2.2} />}
                    size="md"
                    disabled={submitting}
                    showChevron
                  />
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
