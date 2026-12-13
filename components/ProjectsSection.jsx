'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github } from 'lucide-react';
import { projectsData } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

const filterOptions = [
  { id: 'All', label: 'All', count: projectsData.length },
  {
    id: 'Web Apps',
    label: 'Web Apps',
    count: projectsData.filter((p) => p.filterGroup === 'Web Apps').length,
  },
  {
    id: 'Data & Python',
    label: 'Data & Python',
    count: projectsData.filter((p) => p.filterGroup === 'Data & Python').length,
  },
];

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.filterGroup === activeFilter);

  return (
    <section
      id="projects"
      className="section-divider scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {/* Header Row + Interactive Filter Tabs */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 rounded-full bg-[#9CE231]" />
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#5C8D12] dark:text-[#9CE231]">
                  Featured Work
                </p>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
                Recent Projects.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base">
                Full-stack web applications, role-based business platforms, and
                Python data engineering case studies.
              </p>
            </div>

            {/* Filter Pill Bar */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex w-fit flex-nowrap items-center gap-1 rounded-full border border-neutral-200 bg-white p-1.5 dark:border-white/[0.08] dark:bg-[#0f1015]"
            >
              {filterOptions.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                      isActive
                        ? 'text-[#0A0A0A]'
                        : 'text-neutral-600 hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-[#9CE231]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={`relative z-10 font-mono text-[10px] ${
                        isActive
                          ? 'text-[#0A0A0A]/75'
                          : 'text-neutral-400 dark:text-zinc-500'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Alternating Horizontal Case Study Rows */}
          <div className="mt-10 space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const isReversed = index % 2 === 1;
                const number = String(index + 1).padStart(2, '0');

                return (
                  <motion.article
                    key={project.slug}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="dev-card group grid items-center gap-6 rounded-3xl p-5 sm:p-7 lg:grid-cols-12 lg:gap-10"
                  >
                    {/* Visual Column */}
                    <Link
                      href={`/projects/${project.slug}`}
                      className={`relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-[#0b0d12] dark:border-white/[0.06] lg:col-span-6 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                      />
                    </Link>

                    {/* Content Column */}
                    <div
                      className={`flex flex-col justify-between lg:col-span-6 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231]">
                            {number} · {project.category}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A] transition-colors group-hover:text-[#5C8D12] dark:text-white dark:group-hover:text-[#9CE231] sm:text-3xl">
                          <Link href={`/projects/${project.slug}`}>
                            {project.title}
                          </Link>
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base">
                          {project.shortDesc}
                        </p>

                        {/* 2 Key Highlights */}
                        <ul className="mt-4 space-y-2">
                          {project.keyFeatures.slice(0, 2).map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-sm"
                            >
                              <span className="font-bold text-[#5C8D12] dark:text-[#9CE231]">
                                ✓
                              </span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tech Stack Pills */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[11px] font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Row */}
                      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-5 dark:border-white/[0.06]">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="btn-sweep-primary group/btn px-6 py-2.5 text-xs sm:text-sm"
                        >
                          <span>View Case Study</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                        </Link>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-sweep-outline px-5 py-2.5 text-xs sm:text-sm"
                        >
                          <span>Live</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          title="GitHub Repository"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 text-neutral-700 transition-colors hover:border-[#9CE231] hover:text-[#0A0A0A] dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300 dark:hover:border-[#9CE231] dark:hover:text-[#9CE231]"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
