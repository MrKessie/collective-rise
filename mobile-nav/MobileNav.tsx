'use client';
import { useState } from 'react';
import { navLinks } from '@/metadata/site.config';


export default function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>☰</button>
      {open && (
        <nav aria-label="Mobile" style={{ position: 'fixed', inset: 0, background: '#10120E', padding: 40, zIndex: 100 }}>
          <button onClick={() => setOpen(false)} aria-label="Close menu" style={{ marginBottom: 24 }}>✕</button>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} style={{ display: 'block', padding: '12px 0', color: '#F7F3E8' }}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
