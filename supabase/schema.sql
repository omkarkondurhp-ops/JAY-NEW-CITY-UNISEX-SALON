-- Optional Supabase schema for JAY NEW CITY Unisex Salon public testimonials.
-- Note: Guest mobile numbers are intentionally excluded from public display tables.

create table if not exists public.salon_reviews (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null,
  service_visited text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  quote text not null,
  public_authorized boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.salon_reviews enable row level security;

-- Allow anyone to read publicly authorized reviews
create policy "Public can read authorized salon reviews"
  on public.salon_reviews
  for select
  using (public_authorized = true);

-- Allow visitors to submit a new authorized review
create policy "Public can insert authorized salon reviews"
  on public.salon_reviews
  for insert
  with check (
    public_authorized = true
    and rating >= 1
    and rating <= 5
    and char_length(guest_name) > 0
    and char_length(quote) > 0
  );
