import { isSupabaseConfigured, supabase } from '../supabaseClient';

export interface PublicSalonReview {
  id: string;
  guestName: string;
  serviceVisited: string;
  rating: number;
  quote: string;
  createdAt: string;
}

export interface NewReviewInput {
  guestName: string;
  serviceVisited: string;
  rating: number;
  quote: string;
  publicAuthorized: boolean;
  /** Stored securely in DB mobile_number column when submitted — NEVER fetched or rendered publicly. */
  privateMobile: string;
}

export interface SubmitReviewResult {
  review: PublicSalonReview;
  syncedToSupabase: boolean;
}

const PUBLIC_REVIEWS_KEY = 'jay_new_city_public_testimonials_v1';

function readLocalPublicReviews(): PublicSalonReview[] {
  try {
    const raw = window.localStorage.getItem(PUBLIC_REVIEWS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          typeof item.guestName === 'string' &&
          typeof item.quote === 'string' &&
          typeof item.rating === 'number'
      )
      .map((item) => ({
        id: String(item.id),
        guestName: String(item.guestName),
        serviceVisited: String(item.serviceVisited || 'Salon Service'),
        rating: Math.min(5, Math.max(1, Math.round(item.rating))),
        quote: String(item.quote),
        createdAt: String(item.createdAt || new Date().toISOString()),
      }));
  } catch {
    return [];
  }
}

function writeLocalPublicReviews(items: PublicSalonReview[]): void {
  try {
    const sanitized: PublicSalonReview[] = items.map((r) => ({
      id: r.id,
      guestName: r.guestName,
      serviceVisited: r.serviceVisited,
      rating: r.rating,
      quote: r.quote,
      createdAt: r.createdAt,
    }));
    window.localStorage.setItem(PUBLIC_REVIEWS_KEY, JSON.stringify(sanitized));
  } catch {
    // Ignore storage quota errors
  }
}

export async function loadPublicReviews(): Promise<PublicSalonReview[]> {
  if (isSupabaseConfigured && supabase) {
    // Intentionally select only public columns (never mobile_number).
    const { data, error } = await supabase
      .from('reviews')
      .select('id, customer_name, service_visited, rating, review_text, created_at')
      .order('created_at', { ascending: false });

    if (!error && Array.isArray(data)) {
      return data.map((row) => ({
        id: String(row.id),
        guestName: String(row.customer_name),
        serviceVisited: String(row.service_visited || 'Salon Service'),
        rating: Math.min(5, Math.max(1, Number(row.rating) || 5)),
        quote: String(row.review_text),
        createdAt: String(row.created_at || new Date().toISOString()),
      }));
    }

    if (error) {
      console.error('Supabase reviews read error:', error.message);
    }
  }

  return readLocalPublicReviews().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function submitPublicReview(
  input: NewReviewInput
): Promise<SubmitReviewResult> {
  const nowIso = new Date().toISOString();
  const fallbackId = `rev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  const publicRecord: PublicSalonReview = {
    id: fallbackId,
    guestName: input.guestName.trim(),
    serviceVisited: input.serviceVisited.trim(),
    rating: Math.min(5, Math.max(1, Math.round(input.rating))),
    quote: input.quote.trim(),
    createdAt: nowIso,
  };

  if (isSupabaseConfigured && supabase) {
    // Matches live public.reviews schema: customer_name, mobile_number, service_visited, rating, review_text
    const { error } = await supabase.from('reviews').insert({
      customer_name: publicRecord.guestName,
      mobile_number: input.privateMobile.trim(),
      service_visited: publicRecord.serviceVisited,
      rating: publicRecord.rating,
      review_text: publicRecord.quote,
    });

    if (error) {
      console.error('Supabase reviews insert error:', error.message);
      throw new Error(error.message || 'Could not save review to database.');
    }

    return { review: publicRecord, syncedToSupabase: true };
  }

  // Fallback ONLY when Supabase env vars are not configured.
  const existing = readLocalPublicReviews();
  writeLocalPublicReviews([publicRecord, ...existing]);
  return { review: publicRecord, syncedToSupabase: false };
}
