'use client';

import { useEffect, useRef, useState } from 'react';
import { aboutData } from '@/data/portfolioData';

export default function TimelineSection() {
  const entries = aboutData.experience;
  const [activeIndex, setActiveIndex] = useState(0);
  const [lineProgress, setLineProgress] = useState(0);
  const spineRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    let rafId = null;
    let currentProgress = 0;
    let targetProgress = 0;

    const animateLine = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.0005) {
        currentProgress += diff * 0.075;
        setLineProgress(currentProgress);
        rafId = window.requestAnimationFrame(animateLine);
      } else {
        currentProgress = targetProgress;
        setLineProgress(currentProgress);
        rafId = null;
      }
    };

    const updateTimeline = () => {
      const marker = window.innerHeight * 0.48;
      let current = 0;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = idx;
        }
      });
      setActiveIndex(current);

      if (spineRef.current) {
        const rect = spineRef.current.getBoundingClientRect();
        const raw = (window.innerHeight * 0.55 - rect.top) / Math.max(1, rect.height);
        targetProgress = Math.min(1, Math.max(0, raw));
        if (!rafId) {
          rafId = window.requestAnimationFrame(animateLine);
        }
      }
    };

    updateTimeline();
    window.addEventListener('scroll', updateTimeline, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateTimeline);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeEntry = entries[activeIndex] || entries[0];
  const progressPct = entries.length > 0 ? ((activeIndex + 1) / entries.length) * 100 : 100;

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-b border-[var(--line)] bg-[var(--bg2)]/40 px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg3)]">
            02 / Timeline
          </p>
          <h2 className="mt-3 font-sans text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[var(--fg)] sm:text-5xl lg:text-[3.5rem]">
            Experience &amp;{' '}
            <span className="font-serif italic font-normal text-[var(--accent)]">
              engineering
            </span>
          </h2>
        </div>

        {/* 2-Column Scroll-Synced Timeline */}
        <div className="grid items-start gap-10 lg:grid-cols-[260px_1fr] lg:gap-16">
          {/* Left Sticky Year / Counter / Progress Column */}
          <div className="lg:sticky lg:top-28">
            <div className="font-sans text-[clamp(3.75rem,7vw,6.25rem)] font-medium leading-none tracking-[-0.05em] tabular-nums text-[var(--fg)]">
              {activeEntry?.year || '2026'}
            </div>

            <div className="mt-2 font-mono text-xs tracking-wider text-[var(--fg3)]">
              {String(activeIndex + 1).padStart(2, '0')} / {String(entries.length).padStart(2, '0')}
            </div>

            <div className="mt-4 h-[2px] w-full max-w-[180px] overflow-hidden rounded-full bg-[var(--line2)]">
              <div
                className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <p className="mt-4 font-serif text-2xl italic text-[var(--accent)]">
              {activeEntry?.company}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[var(--fg3)]">
              {activeEntry?.period}
            </p>
          </div>

          {/* Right Vertical Timeline Spine with Scroll-Synced Glowing Gold Line */}
          <div ref={spineRef} className="relative space-y-12 pl-8 sm:pl-10">
            {/* Base hairline spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 top-0 w-[1px] bg-[var(--line2)]"
            />

            {/* Scroll-linked glowing gold line + leading bright dot */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[-0.5px] top-0 w-[2px] rounded-full transition-[height] duration-75 ease-out"
              style={{
                height: `${lineProgress * 100}%`,
                background:
                  'linear-gradient(180deg, transparent 0%, var(--accent) 18%, var(--accent-hi) 100%)',
              }}
            >
              {lineProgress > 0.01 && (
                <span
                  className="absolute -bottom-[4px] left-1/2 h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-[var(--accent-hi)]"
                  style={{
                    boxShadow: '0 0 14px 4px var(--glow)',
                  }}
                />
              )}
            </div>

            {entries.map((item, idx) => {
              const isActive = idx <= activeIndex;
              return (
                <article
                  key={`${item.company}-${item.role}`}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`relative pb-2 transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[37px] top-1.5 h-[11px] w-[11px] rounded-full border-2 transition-all duration-300 sm:-left-[45px] ${
                      isActive
                        ? 'border-[var(--bg)] bg-[var(--accent)] shadow-[0_0_12px_var(--glow)]'
                        : 'border-[var(--line2)] bg-[var(--bg2)]'
                    }`}
                  />

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg3)]">
                      {item.period}
                    </span>
                    <span className="rounded-md border border-[var(--line2)] bg-[var(--chip)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--fg2)]">
                      {item.type}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-sans text-2xl font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-[1.75rem]">
                    {item.company}
                  </h3>
                  <p className="mt-0.5 font-serif text-lg italic text-[var(--accent)] sm:text-xl">
                    {item.role}
                  </p>

                  <ul className="mt-4 space-y-2.5 text-[14.5px] leading-[1.7] text-[var(--fg2)]">
                    {item.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-3">
                        <span className="select-none text-[var(--fg3)]">–</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {item.skills && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-[var(--line)] bg-[var(--card)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg2)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
