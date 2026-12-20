'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { profileData } from '@/data/portfolioData';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatShortDate(iso) {
  if (!iso) return '—';
  const d = new Date(`${iso}T00:00:00Z`);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
}

function formatFullDate(iso) {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00Z`);
  return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

export default function GitHubHeatmap() {
  const [data, setData] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    let active = true;
    fetch('/api/github')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load GitHub stats');
        return res.json();
      })
      .then((json) => {
        if (active && json?.weeks) setData(json);
      })
      .catch(() => {
        // Keep visible placeholder grid on error
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (data && scrollRef.current) {
      scrollRef.current.scrollLeft = scrollRef.current.scrollWidth;
    }
  }, [data]);

  const monthLabels = useMemo(() => {
    if (!data?.weeks) return [];
    const labels = Array(53).fill('');
    let lastMonth = -1;

    data.weeks.forEach((week, colIdx) => {
      const firstValid = week.find((d) => d !== null);
      if (!firstValid) return;
      const month = new Date(`${firstValid.date}T00:00:00Z`).getUTCMonth();
      if (month !== lastMonth) {
        labels[colIdx] = MONTHS[month];
        lastMonth = month;
      }
    });

    return labels;
  }, [data]);

  const username = data?.username || 'mahtabhussainofficial';
  const weeks = data?.weeks || Array.from({ length: 53 }, () => Array(7).fill(null));

  return (
    <section className="heat-exact" aria-label="GitHub Contributions">
      {/* Header Row */}
      <div className="mb-[20px] flex flex-wrap items-end justify-between gap-[20px]">
        <div className="text-[clamp(28px,3vw,40px)] font-medium leading-none tracking-[-0.035em] tabular-nums text-[var(--fg)]">
          <span>{data ? data.total.toLocaleString() : '—'}</span>
          <small className="ml-[8px] text-[14px] font-light tracking-normal text-[var(--fg2)]">
            contributions in the last year
          </small>
        </div>

        <div className="flex flex-wrap items-center gap-[22px]">
          <div className="flex items-center gap-[4px] font-mono text-[10px] text-[var(--fg3)]">
            <span className="mr-[4px]">Less</span>
            <b className="inline-block h-[10px] w-[10px] rounded-[2px]" style={{ background: 'var(--h0)' }} />
            <b className="inline-block h-[10px] w-[10px] rounded-[2px]" style={{ background: 'var(--h1)' }} />
            <b className="inline-block h-[10px] w-[10px] rounded-[2px]" style={{ background: 'var(--h2)' }} />
            <b className="inline-block h-[10px] w-[10px] rounded-[2px]" style={{ background: 'var(--h3)' }} />
            <b className="inline-block h-[10px] w-[10px] rounded-[2px]" style={{ background: 'var(--h4)' }} />
            <span className="ml-[4px]">More</span>
          </div>

          <a
            href={profileData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-[var(--accent)] pb-[2px] font-mono text-[12px] text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            @{username} ↗
          </a>
        </div>
      </div>

      {/* Scrollable Heatmap Grid */}
      <div
        ref={scrollRef}
        className="heat-scroll overflow-x-auto"
        style={{ scrollbarWidth: 'none' }}
      >
        <div style={{ width: 'max-content' }} className="mx-auto">
          {/* Month Labels */}
          <div className="heat-months-exact">
            {Array.from({ length: 53 }, (_, colIdx) => (
              <span key={colIdx}>{monthLabels[colIdx] || ''}</span>
            ))}
          </div>

          {/* Days + Cells */}
          <div className="flex gap-[8px]">
            <div className="heat-days-exact">
              <span />
              <span>Mon</span>
              <span />
              <span>Wed</span>
              <span />
              <span>Fri</span>
              <span />
            </div>

            <div className="heat-grid-exact">
              {weeks.map((week, wIdx) =>
                week.map((day, dIdx) => {
                  if (!day) {
                    return (
                      <div
                        key={`${wIdx}-${dIdx}`}
                        className={`heat-cell-exact ${data ? 'opacity-0' : ''}`}
                      />
                    );
                  }

                  return (
                    <div
                      key={day.date}
                      data-l={day.level}
                      onMouseEnter={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setTooltip({
                          x: rect.left + rect.width / 2,
                          y: rect.top - 10,
                          day,
                        });
                      }}
                      onMouseLeave={() => setTooltip(null)}
                      className="heat-cell-exact"
                    />
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Row — Clean 2x2 Grid on Mobile, Single Row on Desktop */}
      <div className="mt-[18px] grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-dashed border-[var(--line2)] pt-[16px] font-mono text-[10.5px] text-[var(--fg2)] sm:flex sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:text-[11px]">
        <span className="whitespace-nowrap">
          Busiest ·{' '}
          <b className="font-medium text-[var(--fg)]">
            {data ? `${data.busiestDay.count} (${formatShortDate(data.busiestDay.date)})` : '—'}
          </b>
        </span>
        <span className="whitespace-nowrap">
          Streak ·{' '}
          <b className="font-medium text-[var(--fg)]">
            {data ? `${data.longestStreak} days` : '—'}
          </b>
        </span>
        <span className="whitespace-nowrap">
          Active ·{' '}
          <b className="font-medium text-[var(--fg)]">
            {data ? `${data.activeDays} days` : '—'}
          </b>
        </span>
        <span className="whitespace-nowrap text-[var(--fg3)]">
          {data?.live ? 'Live from GitHub' : 'GitHub Activity'}
        </span>
      </div>

      {/* Floating Tooltip */}
      {tooltip && (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-[95] -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-[var(--line2)] bg-[var(--card2)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--fg)] shadow-xl"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <span className="font-medium text-[var(--accent)]">
            {tooltip.day.count === 0
              ? 'No contributions'
              : `${tooltip.day.count} contribution${tooltip.day.count === 1 ? '' : 's'}`}
          </span>{' '}
          <span className="text-[var(--fg2)]">on {formatFullDate(tooltip.day.date)}</span>
        </div>
      )}
    </section>
  );
}
