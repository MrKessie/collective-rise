import { requireAdmin } from '@/auth/admin';

export default async function AdminEventsPage() {
  await requireAdmin('/admin/events');

  return (
    <main style={{ padding: '48px' }}>
      <h1>Manage Events</h1>
    </main>
  );
}
