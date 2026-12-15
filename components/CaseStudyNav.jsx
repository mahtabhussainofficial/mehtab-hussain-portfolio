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
    <aside className="hidden rounded-2xl border border-white/[0.08] bg-[#1e1c1a] p-5 lg:sticky lg:top-24 lg:block">
      <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">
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
                  ? 'bg-[#9CE231] font-bold text-[#151312]'
                  : 'font-medium text-zinc-400 hover:bg-white/[0.05] hover:text-white'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                  isActive ? 'bg-[#151312]' : 'bg-zinc-600'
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
