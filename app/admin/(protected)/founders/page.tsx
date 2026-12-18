import { requireAdmin } from '@/auth/admin';

export default async function AdminFoundersPage() {
  await requireAdmin('/admin/founders');

  return (
    <main style={{ padding: '48px' }}>
      <h1>Manage Founders' Showcase</h1>
    </main>
  );
}
