import { requireAdmin } from '@/auth/admin';

export default async function AdminNewsletterPage() {
  await requireAdmin('/admin/newsletter');

  return (
    <main style={{ padding: '48px' }}>
      <h1>Manage Newsletter</h1>
    </main>
  );
}
