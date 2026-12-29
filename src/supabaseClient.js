import { createClient } from '@supabase/supabase-js';

const rawSupabaseUrl = import.meta.env?.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY;

const supabaseUrl =
  typeof rawSupabaseUrl === 'string'
    ? rawSupabaseUrl
        .trim()
        .replace(/\/rest\/v1\/?$/i, '')
        .replace(/\/+$/, '')
    : '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
    supabasePublishableKey &&
    typeof supabasePublishableKey === 'string' &&
    supabaseUrl.startsWith('http')
);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey.trim())
  : null;
