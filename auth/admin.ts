import 'server-only';
import { redirect } from 'next/navigation';
import { createSupabaseServer } from '../supabase/server';

/**
 * Call at the top of every admin page (and any admin Server Action).
 * Redirects to /admin/login unless the visitor is signed in AND listed in
 * the `admins` table. Returns the signed-in user.
 *
 * This is checked per page rather than only in a layout or middleware:
 * layouts don't re-run on client-side navigation, and middleware alone can
 * has been bypassable in some Next.js versions.
 */
export async function requireAdmin(nextPath = '/admin') {
  const supabase = await createSupabaseServer();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/admin/login?next=${encodeURIComponent(nextPath)}`);
  }

  const { data: isAdmin, error } = await supabase.rpc('is_admin');
  if (error || !isAdmin) {
    redirect('/admin/login?error=not-admin');
  }

  return user;
}
