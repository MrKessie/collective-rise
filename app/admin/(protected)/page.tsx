import { requireAdmin } from '@/auth/admin';

export default async function AdminDashboardPage() {
  await requireAdmin('/admin');

  return (
    <main style={{ padding: '48px' }}>
      <h1>Admin Dashboard</h1>
    </main>
  );
}
