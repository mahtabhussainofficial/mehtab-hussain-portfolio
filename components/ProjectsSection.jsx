'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function ProjectsSection() {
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
          {/* Header Row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 rounded-full bg-[#9CE231]" />
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                  Featured Work
                </p>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
                Recent Projects.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base">
                Explore recent builds — tap any project to read the full case
                study.
              </p>
            </div>

            <Link
              href="/#contact"
              className="btn-sweep-outline group hidden w-fit shrink-0 whitespace-nowrap px-6 py-3 text-sm sm:inline-flex"
            >
              <span>Discuss a project</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>

          {/* 2-Column Balanced Cards */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {projectsData.map((project, index) => {
              const subCat =
                project.category.split('·')[1]?.trim() || project.filterGroup;
              const statusLabel = project.status || 'Completed';
              const isInProgress =
                statusLabel.toLowerCase() === 'in progress';
              const challengePreview = Array.isArray(project.problemSolved)
                ? project.problemSolved[0]
                : project.problemSolved;

              return (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.5,
                    delay: (index % 2) * 0.1,
                    ease: EASE,
                  }}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="dev-card group relative block overflow-hidden rounded-3xl lg:h-[405px]"
                  >
                  {/* MOBILE / TABLET (< lg): Always-readable natural-height card */}
                  <div className="flex flex-col lg:hidden">
                    <div className="relative aspect-[2/1] w-full overflow-hidden rounded-b-2xl bg-[#0b0d12]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover object-top"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#456E09] dark:text-[#9CE231]">
                            {subCat}
                          </p>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                              isInProgress
                                ? 'border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-300'
                                : 'border-[#5C8D12]/25 bg-[#9CE231]/15 text-[#456E09] dark:border-[#9CE231]/25 dark:bg-[#9CE231]/10 dark:text-[#9CE231]'
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                isInProgress ? 'bg-amber-400' : 'bg-[#9CE231]'
                              }`}
                            />
                            {statusLabel}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white">
                          {project.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                          {project.shortDesc}
                        </p>
                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-neutral-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-neutral-200 pt-3.5 text-xs font-bold text-[#456E09] dark:border-white/[0.06] dark:text-[#9CE231]">
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                      </div>
                    </div>
                  </div>

                  {/* LAPTOP / DESKTOP (lg+): Default State + Silky Image-Backed Hover Reveal */}
                  <div className="hidden lg:block">
                    {/* HOVER BACKGROUND IMAGE (stays visible softly under hover text) */}
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100">
                      <Image
                        src={project.image}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="50vw"
                        className="scale-110 object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-white/[0.96] via-white/[0.88] to-white/[0.58] dark:from-[#0f1015]/[0.96] dark:via-[#0f1015]/[0.88] dark:to-[#0f1015]/[0.55]"
                      />
                    </div>

                    {/* DEFAULT STATE */}
                    <div className="absolute inset-0 flex flex-col justify-between transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:pointer-events-none group-hover:-translate-y-3 group-hover:opacity-0">
                      {/* Edge-to-Edge Top Image with Curved Bottom */}
                      <div className="relative h-[260px] w-full overflow-hidden rounded-b-2xl bg-[#0b0d12]">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="50vw"
                          className="object-cover object-center transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                      </div>

                      {/* Clean Bottom Strip */}
                      <div className="flex flex-1 items-center justify-between gap-4 px-6 py-5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2.5">
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#456E09] dark:text-[#9CE231]">
                              {subCat}
                            </p>
                            <span
                              aria-hidden="true"
                              className="text-neutral-300 dark:text-zinc-700"
                            >
                              ·
                            </span>
                            <span
                              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${
                                isInProgress
                                  ? 'text-amber-600 dark:text-amber-300'
                                  : 'text-neutral-700 dark:text-zinc-300'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isInProgress ? 'bg-amber-400' : 'bg-[#9CE231]'
                                }`}
                              />
                              {statusLabel}
                            </span>
                          </div>
                          <h3 className="mt-1 truncate font-display text-xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white">
                            {project.title}
                          </h3>
                          <p className="mt-1 truncate text-xs text-neutral-600 dark:text-zinc-400">
                            {project.shortDesc}
                          </p>
                        </div>

                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#9CE231] text-[#0A0A0A]">
                          <ArrowUpRight className="h-5 w-5 stroke-[2.25]" />
                        </span>
                      </div>
                    </div>

                    {/* HOVER STATE */}
                    <div className="pointer-events-none absolute inset-0 z-10 flex translate-y-4 flex-col justify-between p-7 opacity-0 transition-all duration-700 delay-75 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                      <div>
                        <div className="flex items-center justify-between gap-3 border-b border-neutral-200/80 pb-4 dark:border-white/[0.1]">
                          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#456E09] dark:text-[#9CE231]">
                            {subCat}
                          </span>
                          <div className="flex items-center gap-1.5">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/70 px-2.5 py-1 font-mono text-[11px] font-medium text-neutral-700 backdrop-blur-sm dark:border-white/15 dark:bg-black/40 dark:text-zinc-200">
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  isInProgress ? 'bg-amber-400' : 'bg-[#9CE231]'
                                }`}
                              />
                              {statusLabel}
                            </span>
                            <span className="rounded-full border border-neutral-200 bg-white/70 px-3 py-1 font-mono text-[11px] font-medium text-neutral-700 backdrop-blur-sm dark:border-white/15 dark:bg-black/40 dark:text-zinc-200">
                              {project.filterGroup}
                            </span>
                          </div>
                        </div>

                        <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-neutral-700 dark:text-zinc-200">
                          {project.shortDesc}
                        </p>

                        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-zinc-300">
                          {challengePreview}
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-neutral-200 bg-white/75 px-3 py-1 font-mono text-[11px] font-medium text-neutral-800 backdrop-blur-sm dark:border-white/[0.14] dark:bg-black/45 dark:text-zinc-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="btn-sweep-primary w-full py-3 text-sm">
                          <span>View Case Study</span>
                          <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
                        </div>
                      </div>
                    </div>
                  </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile Bottom CTA */}
          <div className="mt-8 sm:hidden">
            <Link
              href="/#contact"
              className="btn-sweep-outline group w-full px-7 py-3.5 text-sm"
            >
              <span>Discuss a project</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
