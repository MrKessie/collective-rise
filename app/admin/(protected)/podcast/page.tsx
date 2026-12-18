import { requireAdmin } from '@/auth/admin';

export default async function AdminPodcastPage() {
  await requireAdmin('/admin/podcast');

  return (
    <main style={{ padding: '48px' }}>
      <h1>Manage Podcast Episodes</h1>
    </main>
  );
}
