'use client';
import { useRouter } from 'next/navigation';
import { signOut } from '@/auth/auth';

export default function SignOutButton() {
  const router = useRouter();
  return (
    <button
      className="admin-button"
      onClick={async () => {
        await signOut();
        router.replace('/admin/login');
        router.refresh();
      }}
    >
      Sign out
    </button>
  );
}
