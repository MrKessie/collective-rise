'use client';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn, signOut } from '@/auth/auth';

// Only allow redirects back into /admin, never to another site.
function safeNext(next: string | null) {
  return next && /^\/admin(\/|$)/.test(next) ? next : '/admin';
}

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const notAdmin = params.get('error') === 'not-admin';
  const [error, setError] = useState<string | null>(
    notAdmin ? 'That account does not have admin access.' : null,
  );
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setPending(true);
    setError(null);
    if (notAdmin) await signOut();
    const { error } = await signIn(String(form.get('email')), String(form.get('password')));
    setPending(false);
    if (error) {
      setError(error.message);
      return;
    }
    router.replace(safeNext(params.get('next')));
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="admin-form">
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {error && <p role="alert" className="admin-error">{error}</p>}
      <button type="submit" className="admin-button" disabled={pending}>
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
