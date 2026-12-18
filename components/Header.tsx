import MobileNav from '@/mobile-nav/MobileNav';
import { navLinks } from '@/metadata/site.config';

export default function Header() {
  return (
    <header
      style={{
        padding: '20px 32px',
        borderBottom: '1px solid rgba(247,243,232,0.12)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <a href="/" style={{ color: 'inherit', textDecoration: 'none' }}>
        <strong>Collective Rise</strong>
      </a>
      <nav className="desktop-nav" aria-label="Main">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="mobile-nav">
        <MobileNav />
      </div>
    </header>
  );
}
