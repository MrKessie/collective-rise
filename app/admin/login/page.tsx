import { Suspense } from 'react';
import LoginForm from './LoginForm';

export const metadata = { title: 'Admin sign in', robots: { index: false } };

export default function AdminLoginPage() {
  return (
    <main style={{ padding: '96px 32px', maxWidth: 420, margin: '0 auto' }}>
      <h1>Admin sign in</h1>
      <Suspense>
        <LoginForm />
      </Suspense>
    </main>
  );
}
