'use client';
import { useEffect, useState } from 'react';

export default function IndexRail({ sectionIds }: { sectionIds: string[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.indexOf(entry.target as HTMLElement);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [sectionIds]);

  return (
    <div style={{ position: 'fixed', left: 40, top: 0, bottom: 0, display: 'flex', alignItems: 'center' }}>
      <div style={{ position: 'relative', width: 1, height: 420, background: 'rgba(247,243,232,0.12)' }}>
        {sectionIds.map((id, i) => (
          <div
            key={id}
            style={{
              position: 'absolute',
              top: `${(i / (sectionIds.length - 1)) * 100}%`,
              left: -3,
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: active === i ? '#E8A93C' : '#10120E',
              border: '1px solid rgba(247,243,232,0.12)',
              transform: 'translateY(-50%)',
            }}
          />
        ))}
      </div>
    </div>
  );
}
