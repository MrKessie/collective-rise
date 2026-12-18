import SignOutButton from '@/components/admin/SignOutButton';

const adminLinks = [
  { label: 'Overview', href: '/admin' },
  { label: 'Events', href: '/admin/events' },
  { label: 'Podcast', href: '/admin/podcast' },
  { label: 'Founders', href: '/admin/founders' },
  { label: 'Newsletter', href: '/admin/newsletter' },
];

// Layout only: access control lives in requireAdmin() on each page.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <div className="admin-bar">
        <nav aria-label="Admin">
          {adminLinks.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <SignOutButton />
      </div>
      {children}
    </div>
  );
}
