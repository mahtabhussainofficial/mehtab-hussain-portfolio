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
    <>
      {/* Mobile / Tablet Quick-Jump Pills */}
      <nav
        aria-label="Case Study Sections"
        className="flex flex-wrap gap-2 lg:hidden"
      >
        {sections.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? 'border-[#9CE231] bg-[#9CE231] text-[#0A0A0A]'
                  : 'border-neutral-200 bg-white text-neutral-600 dark:border-white/[0.08] dark:bg-[#0f1015] dark:text-zinc-400'
              }`}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden rounded-2xl border border-neutral-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#0f1015] lg:sticky lg:top-24 lg:block">
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-500 dark:text-zinc-500">
          Case Study Sections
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
                    ? 'bg-[#9CE231]/15 font-bold text-[#4c780d] dark:bg-[#9CE231]/15 dark:text-[#9CE231]'
                    : 'font-medium text-neutral-600 hover:bg-neutral-100 hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-white'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                    isActive
                      ? 'bg-[#9CE231]'
                      : 'bg-neutral-300 dark:bg-zinc-600'
                  }`}
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
