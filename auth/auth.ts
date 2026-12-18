import { getSupabase } from '../supabase/client';

export async function signIn(email: string, password: string) {
  return getSupabase().auth.signInWithPassword({ email, password });
}

export async function signOut() {
  return getSupabase().auth.signOut();
}

export async function getSession() {
  return getSupabase().auth.getSession();
}
