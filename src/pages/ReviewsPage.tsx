import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  Send,
  Star,
} from 'lucide-react';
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

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [serviceVisited, setServiceVisited] = useState<string>(
    ALL_SERVICES_LIST[0] || 'Regular Haircut'
  );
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

    const digitsOnly = privateMobile.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!experience.trim() || experience.trim().length < 6) {
      setFormError('Please share a brief note about your experience.');
      return;
    }

    if (!publicAuthorized) {
      setFormError(
        'Please authorize public display of your testimonial before submitting.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const { review: saved, syncedToSupabase } = await submitPublicReview({
        guestName: fullName,
        serviceVisited,
        rating,
        quote: experience,
        publicAuthorized,
        privateMobile: digitsOnly,
      });
      setReviews((prev) => [saved, ...prev.filter((r) => r.id !== saved.id)]);
      setFullName('');
      setPrivateMobile('');
      setExperience('');
      setRating(5);
      setHoverRating(0);
      if (syncedToSupabase) {
        setSubmittedSuccess(true);
      } else {
        setFormError(
          'Saved in this browser only — Supabase URL or Publishable Key is not connected yet.'
        );
      }
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Could not save your review right now. Please try again.';
      setFormError(`Database error: ${msg}`);
    } finally {
      setSubmitting(false);
    }
  };

  const activeStarValue = hoverRating || rating;

  return (
    <div className="bg-[#05070B] text-white">
      {/* 2027 Guest Signal Console Masthead */}
      <section className="relative tech-dot-matrix overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 60% at 50% 0%, rgba(11,59,145,0.34) 0%, transparent 72%)',
          }}
        />
        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8 pt-10 pb-8 space-y-6">
          <div className="tech-pod tech-chamfer p-8 sm:p-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="font-mono-index text-xs tracking-[0.26em] uppercase text-[#F5C928] mb-3">
                Guest Signal Console · {SALON_INFO.shortLocation}
              </p>
              <h1
                className="font-display font-bold text-gold-foil uppercase tracking-[0.11em] leading-[1.06] text-balance"
                style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.3rem)' }}
              >
                Guest Reviews
              </h1>
            </div>
            <p className="text-sm text-white/80 max-w-md leading-relaxed">
              Verified reflections submitted directly by guests who visited {SALON_INFO.name}.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split Console: Stream (when reviews exist) + Submission Terminal */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 pt-6 pb-20 lg:pb-28">
        <div
          className={
            loading || reviews.length > 0
              ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start'
              : 'max-w-2xl mx-auto'
          }
        >
          {/* Left: Testimonial Stream (only displayed when loading or reviews exist) */}
          {(loading || reviews.length > 0) && (
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between border-b border-[#F5C928]/30 pb-4">
                <div>
                  <p className="font-mono-index text-[11px] tracking-[0.24em] uppercase text-[#F5C928] mb-1">
                    Public Archive
                  </p>
                  <h2 className="font-heading text-2xl font-bold text-white">
                    Guest Testimonials
                  </h2>
                </div>
                <span className="text-xs text-[#F5C928] tracking-[0.16em] uppercase tabular-nums">
                  {loading ? '...' : `${reviews.length} Total`}
                </span>
              </div>

              {loading ? (
                <div className="tech-pod tech-chamfer p-12 text-center">
                  <p className="text-xs tracking-[0.22em] uppercase text-[#F5C928]">
                    Loading guest archive...
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <AnimatePresence initial={false}>
                    {reviews.map((review, index) => (
                    <motion.article
                      key={review.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="tech-pod tech-chamfer p-7 sm:p-8 space-y-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F5C928]/20 pb-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="text-[11px] font-mono-index text-[#F5C928] tracking-[0.18em]">
                              {String(reviews.length - index).padStart(2, '0')}
                            </span>
                            <h3 className="font-heading text-lg font-bold text-white">
                              {review.guestName}
                            </h3>
                          </div>
                          <p className="text-[11px] uppercase tracking-[0.18em] text-[#F5C928]/90">
                            {review.serviceVisited}
                          </p>
                        </div>

                        <div className="flex flex-col items-end gap-1.5">
                          <div
                            className="flex items-center gap-1"
                            aria-label={`Rated ${review.rating} out of 5 stars`}
                          >
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= review.rating
                                    ? 'text-[#F5C928] fill-[#F5C928]'
                                    : 'text-white/25'
                                }`}
                                aria-hidden="true"
                              />
                            ))}
                          </div>
                          <time className="text-[10px] tracking-[0.16em] uppercase text-white/60">
                            {formatReviewDate(review.createdAt)}
                          </time>
                        </div>
                      </div>

                      <blockquote className="text-sm sm:text-[15px] text-white/90 leading-relaxed">
                        &ldquo;{review.quote}&rdquo;
                      </blockquote>
                    </motion.article>
                  ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          )}

          {/* Right: Sticky White Submission Terminal */}
          <div className={loading || reviews.length > 0 ? 'lg:col-span-5 lg:sticky lg:top-28' : ''}>
            <div className="tech-chamber-white tech-chamfer tech-brackets p-7 sm:p-9">
              <div className="mb-7">
                <p className="font-mono-index text-[11px] tracking-[0.24em] uppercase text-[#0B3B91] mb-1.5">
                  Submission Terminal
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-luxury-ink uppercase tracking-[0.09em]">
                  Submit Your Review
                </h2>
              </div>

              <div className="atelier-rule mb-7" />

              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Star Rating Selector */}
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#05070B] mb-2.5">
                    Your Rating
                  </label>
                  <div
                    className="flex items-center gap-2"
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    {[1, 2, 3, 4, 5].map((num) => {
                      const active = num <= activeStarValue;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setRating(num)}
                          onMouseEnter={() => setHoverRating(num)}
                          aria-label={`Rate ${num} star${num > 1 ? 's' : ''}`}
                          className={`p-2 border transition-colors cursor-pointer tech-chamfer-sm ${
                            active
                              ? 'bg-[#0B3B91] border-[#F5C928] text-[#F5C928]'
                              : 'bg-white border-[#05070B]/20 text-[#05070B]/40 hover:border-[#0B3B91]'
                          }`}
                        >
                          <Star
                            className={`w-5 h-5 ${active ? 'fill-[#F5C928]' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-xs font-bold text-[#0B3B91] tabular-nums">
                      {activeStarValue} / 5
                    </span>
                  </div>
                </div>

                {/* Service Visited */}
                <div>
                  <label
                    htmlFor="review-service"
                    className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#05070B] mb-1.5"
                  >
                    Service Visited
                  </label>
                  <select
                    id="review-service"
                    value={serviceVisited}
                    onChange={(e) => setServiceVisited(e.target.value)}
                    className="atelier-input cursor-pointer"
                  >
                    {ALL_SERVICES_LIST.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="review-name"
                    className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#05070B] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="review-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    className="atelier-input"
                    required
                  />
                </div>

                {/* Private Mobile Number */}
                <div>
                  <label
                    htmlFor="review-mobile"
                    className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#05070B] mb-1.5"
                  >
                    Mobile Number (Kept Private)
                  </label>
                  <input
                    id="review-mobile"
                    type="tel"
                    inputMode="numeric"
                    value={privateMobile}
                    onChange={(e) => setPrivateMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="atelier-input"
                    required
                  />
                  <p className="text-[11px] text-[#05070B]/65 mt-1.5">
                    Used only for verification. Never displayed publicly.
                  </p>
                </div>

                {/* Experience */}
                <div>
                  <label
                    htmlFor="review-quote"
                    className="block text-[11px] font-bold uppercase tracking-[0.2em] text-[#05070B] mb-1.5"
                  >
                    Your Experience
                  </label>
                  <textarea
                    id="review-quote"
                    rows={3}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Share how your visit went..."
                    className="atelier-input resize-none"
                    required
                  />
                </div>

                {/* Authorization */}
                <label className="flex items-start gap-3 cursor-pointer select-none pt-1">
                  <input
                    type="checkbox"
                    checked={publicAuthorized}
                    onChange={(e) => setPublicAuthorized(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#0B3B91] cursor-pointer shrink-0"
                  />
                  <span className="text-xs text-[#05070B]/85 leading-relaxed">
                    I authorize public display of my name, service, rating, and review on this
                    website.
                  </span>
                </label>

                {formError && (
                  <div className="border-l-4 border-[#F5C928] bg-[#05070B] text-white px-4 py-3 text-xs leading-relaxed">
                    {formError}
                  </div>
                )}

                {submittedSuccess && (
                  <div className="border-l-4 border-[#F5C928] bg-[#0B3B91] text-white px-4 py-3 text-xs flex items-center gap-2.5 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#F5C928] shrink-0" aria-hidden="true" />
                    <span>Thank you! Your review is now live in our guest archive.</span>
                  </div>
                )}

                <div className="pt-2">
                  <SlantedButton
                    type="submit"
                    size="lg"
                    label={submitting ? 'Submitting...' : 'Submit Review'}
                    icon={<Send className="w-4 h-4" />}
                    disabled={submitting}
                    active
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
