'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { techStackGroups } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="section-divider scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {/* Header Row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9CE231]" />
                <p className="text-xs font-bold uppercase tracking-widest text-[#5C8D12] dark:text-[#9CE231]">
                  Tooling &amp; Stack
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
                Technical Arsenal.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base">
                Battle-tested backend APIs, modern frontend frameworks,
                relational databases, DevOps tooling, and data analytics.
              </p>
            </div>

            <Link
              href="/#contact"
              className="btn-sweep-outline group w-fit shrink-0 whitespace-nowrap px-6 py-3 text-sm"
            >
              <span>Start a project</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>

          {/* Balanced 3+2 Grid (No Orphan Slot) */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {techStackGroups.map((group) => {
              const index = techStackGroups.indexOf(group);
              const colSpanClass =
                index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

              return (
                <div
                  key={group.category}
                  className={`dev-card group relative flex h-full flex-col justify-between rounded-2xl p-7 ${colSpanClass}`}
                >
                  <div className="flex flex-1 flex-col">
                    <div className="flex h-11 items-center justify-between border-b border-neutral-200 pb-4 dark:border-white/[0.06]">
                      <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231] xl:text-xs">
                        {group.category}
                      </span>
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#9CE231]" />
                    </div>

                    <h3 className="mt-5 flex min-h-[1.75rem] items-center text-xl font-bold tracking-tight text-[#0A0A0A] transition-colors group-hover:text-[#5C8D12] dark:text-white dark:group-hover:text-[#9CE231]">
                      {group.category}
                    </h3>

                    <p className="mt-2.5 min-h-[3.5rem] text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                      {group.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-neutral-200 pt-5 dark:border-white/[0.06]">
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
                      Core Tooling
                    </p>
                    <div className="flex flex-wrap content-start gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-medium text-neutral-800 transition-all duration-150 hover:border-[#9CE231]/60 hover:bg-[#9CE231]/10 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-200 dark:hover:text-white"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
