'use client';

import { useEffect, useState } from 'react';

export default function CaseStudyNav({ sections }) {
  const [activeId, setActiveId] = useState(sections[0]?.id || 'overview');

  useEffect(() => {
    let ticking = false;

    const updateActive = () => {
      const scrollMarker = window.scrollY + 180;
      let current = sections[0]?.id || 'overview';

      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && scrollMarker >= el.offsetTop) {
          current = sec.id;
        }
      }

      setActiveId(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActive);
        ticking = true;
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  return (
    <aside className="hidden rounded-2xl border border-[var(--line2)] bg-[var(--card)] p-5 lg:sticky lg:top-28 lg:block">
      <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[var(--fg3)]">
        On this page
      </p>
      <nav className="mt-4 flex flex-col gap-1.5" aria-label="Case Study Navigation">
        {sections.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-[var(--accent)] font-semibold text-[var(--on-accent)]'
                  : 'font-medium text-[var(--fg2)] hover:bg-[var(--card2)] hover:text-[var(--fg)]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                  isActive ? 'bg-[var(--on-accent)]' : 'bg-[var(--fg3)]'
                }`}
              />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
