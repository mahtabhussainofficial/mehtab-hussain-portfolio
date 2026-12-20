'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { projectsData } from '@/data/portfolioData';

const FILTERS = ['All', 'Web Apps', 'Admin Panels', 'Automation', 'Data Analysis'];

export default function ProjectsShowcase() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lineProgress, setLineProgress] = useState(0);
  const spineRef = useRef(null);
  const itemRefs = useRef([]);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projectsData;
    return projectsData.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    let rafId = null;
    let currentProgress = 0;
    let targetProgress = 0;

    const animateLine = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.0005) {
        currentProgress += diff * 0.065;
        setLineProgress(currentProgress);
        rafId = window.requestAnimationFrame(animateLine);
      } else {
        currentProgress = targetProgress;
        setLineProgress(currentProgress);
        rafId = null;
      }
    };

    const updateScroll = () => {
      const marker = window.innerHeight * 0.55;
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

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [filteredProjects]);

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-[var(--line)] px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header + Category Filter Pills */}
        <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg3)]">
              03 / Selected Work
            </p>
            <h2 className="mt-3 font-sans text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[var(--fg)] sm:text-5xl lg:text-[3.5rem]">
              Featured{' '}
              <span className="font-serif italic font-normal text-[var(--accent)]">
                projects
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveFilter(filter);
                    setActiveIndex(0);
                  }}
                  className={`rounded-full border px-4 py-1.5 font-mono text-[11.5px] transition-all duration-200 ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--accent)] font-medium text-[var(--on-accent)]'
                      : 'border-[var(--line2)] bg-[var(--card)]/70 text-[var(--fg2)] hover:border-[var(--fg3)] hover:text-[var(--fg)]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Zigzag Alternating Projects with Scroll-Linked Glowing Spine */}
        <div className="relative space-y-8 pl-6 sm:pl-8 lg:space-y-24 lg:pl-0">
          {/* Spine track bounded so it ends cleanly above section bottom */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-16 left-0 top-4 w-[2px] lg:bottom-20 lg:left-1/2 lg:-translate-x-1/2"
          >
            {/* Base hairline */}
            <div className="absolute inset-y-0 left-1/2 w-[1px] -translate-x-1/2 bg-[var(--line2)]" />

            {/* Scroll-Linked Glowing Gold Line + Leading Bright Dot */}
            <div
              className="absolute left-0 top-0 w-[2px] rounded-full transition-[height] duration-75 ease-out"
              style={{
                height: `${lineProgress * 100}%`,
                background:
                  'linear-gradient(180deg, transparent 0%, var(--accent) 14%, var(--accent-hi) 100%)',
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
          </div>

          {filteredProjects.map((project, idx) => {
            const isEven = idx % 2 === 1;
            const isReached = idx <= activeIndex;

            return (
              <article
                key={project.slug}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="relative grid items-center gap-5 rounded-2xl border border-[var(--line2)] bg-[var(--card)]/75 p-4 sm:p-5 lg:grid-cols-2 lg:gap-16 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0"
              >
                {/* Node Dot on the Spine */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[29px] top-6 h-[11px] w-[11px] rounded-full border-2 transition-all duration-300 sm:-left-[37px] lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 ${
                    isReached
                      ? 'border-[var(--bg)] bg-[var(--accent)] shadow-[0_0_12px_var(--glow)]'
                      : 'border-[var(--line2)] bg-[var(--bg2)]'
                  }`}
                />

                {/* Project Preview Image (Left on 1,3,5 | Right on 2,4,6) */}
                <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} live website`}
                      className="group block overflow-hidden rounded-2xl border border-[var(--line2)] bg-[var(--card)] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)] transition-colors duration-300 hover:border-[var(--accent)]/60"
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        width={1200}
                        height={750}
                        sizes="(max-width: 1024px) 100vw, 540px"
                        className="block h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                      />
                    </a>
                  ) : (
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`View ${project.title} case study`}
                      className="group block overflow-hidden rounded-2xl border border-[var(--line2)] bg-[var(--card)] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)] transition-colors duration-300 hover:border-[var(--accent)]/60"
                    >
                      <Image
                        src={project.image}
                        alt={`${project.title} preview`}
                        width={1200}
                        height={750}
                        sizes="(max-width: 1024px) 100vw, 540px"
                        className="block h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                      />
                    </Link>
                  )}
                </div>

                {/* Project Details (Right on 1,3,5 | Left on 2,4,6) */}
                <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="rounded-md border border-[var(--line2)] bg-[var(--chip)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--fg2)]">
                      {project.filterGroup}
                    </span>
                  </div>

                  <h3 className="mt-3 font-sans text-2xl font-medium tracking-[-0.02em] text-[var(--fg)] sm:text-[1.85rem]">
                    {project.title}
                  </h3>

                  {project.benefitLine && (
                    <p className="mt-1.5 font-serif text-lg italic text-[var(--accent)]">
                      {project.benefitLine}
                    </p>
                  )}

                  <p className="mt-3.5 text-sm leading-[1.75] text-[var(--fg2)] sm:text-[15px]">
                    {project.shortDesc}
                  </p>

                  {project.techStack && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--line)] bg-[var(--card)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg2)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="hero-btn amber"
                    >
                      <span>View Case Study</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hero-btn"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line2)] text-[var(--fg2)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
