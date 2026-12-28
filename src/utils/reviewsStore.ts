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
  /** Used strictly for submission validation — NEVER persisted to public testimonial storage or rendered publicly. */
  privateMobile: string;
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
    // Strip any unexpected fields to guarantee private mobile numbers are never stored publicly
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
  const local = readLocalPublicReviews();

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('salon_reviews')
        .select('id, guest_name, service_visited, rating, quote, created_at')
        .eq('public_authorized', true)
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        const remote: PublicSalonReview[] = data.map((row) => ({
          id: String(row.id),
          guestName: String(row.guest_name),
          serviceVisited: String(row.service_visited || 'Salon Service'),
          rating: Math.min(5, Math.max(1, Number(row.rating) || 5)),
          quote: String(row.quote),
          createdAt: String(row.created_at || new Date().toISOString()),
        }));

        // Merge without duplicating IDs, newest first
        const map = new Map<string, PublicSalonReview>();
        for (const r of [...remote, ...local]) {
          if (!map.has(r.id)) map.set(r.id, r);
        }
        const merged = Array.from(map.values()).sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        return merged;
      }
    } catch {
      // Safe fallback to localStorage
    }
  }

  return local.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function submitPublicReview(input: NewReviewInput): Promise<PublicSalonReview> {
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

  // Persist immediately to local public testimonials list (excluding privateMobile)
  const existing = readLocalPublicReviews();
  writeLocalPublicReviews([publicRecord, ...existing]);

  // Optionally sync with Supabase if configured
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('salon_reviews')
        .insert({
          guest_name: publicRecord.guestName,
          service_visited: publicRecord.serviceVisited,
          rating: publicRecord.rating,
          quote: publicRecord.quote,
          public_authorized: true,
        })
        .select('id, created_at')
        .single();

      if (!error && data?.id) {
        const synced: PublicSalonReview = {
          ...publicRecord,
          id: String(data.id),
          createdAt: String(data.created_at || nowIso),
        };
        const refreshed = [synced, ...existing.filter((r) => r.id !== fallbackId)];
        writeLocalPublicReviews(refreshed);
        return synced;
      }
    } catch {
      // Local record already persisted safely
    }
  }

  return publicRecord;
}
