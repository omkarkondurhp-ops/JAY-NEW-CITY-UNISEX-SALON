-- Synced reference schema for JAY NEW CITY Unisex Salon live Supabase tables:
-- 1. public.reviews
-- 2. public.appointments

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  mobile_number text,
  service_visited text not null,
  rating integer not null check (rating >= 1 and rating <= 5),
  review_text text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  mobile_number text,
  selected_services text[] not null,
  appointment_date date not null,
  appointment_time text not null,
  message text,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);
