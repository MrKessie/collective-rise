import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | undefined;

// Browser client. Stores the session in cookies (not localStorage) so the
// server, middleware and admin pages can see who is signed in.
// Created on first use, so importing this file never needs the env vars
// (e.g. during `next build` before .env.local exists).
export function getSupabase() {
  client ??= createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
  return client;
}
