'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { techDetailsMap, techStackGroups } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function SkillsSection() {
  const [hoveredRow, setHoveredRow] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);

  return (
    <section
      id="skills"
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
                <p className="text-xs font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                  Technical Stack
                </p>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
                Tools &amp; Technologies.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base">
                The languages, frameworks, and infrastructure I use to ship
                reliable web products — tap any skill to see how I use it.
              </p>
            </div>

            <Link
              href="/#contact"
              className="btn-sweep-outline group hidden w-fit shrink-0 whitespace-nowrap px-6 py-3 text-sm sm:inline-flex"
            >
              <span>Start a project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Clean Editorial Focus-Dimming Ledger (Zero Boxed Icons / Zero Clutter) */}
          <div
            className="mt-12 divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/[0.08] dark:border-white/[0.08]"
            onMouseLeave={() => {
              setHoveredRow(null);
              setActiveSkill(null);
            }}
          >
            {techStackGroups.map((group, index) => {
              const isRowHovered = hoveredRow === group.category;
              const isDimmed = hoveredRow !== null && !isRowHovered;
              const rowActiveSkill =
                activeSkill && group.items.includes(activeSkill)
                  ? activeSkill
                  : null;

              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
                  onMouseEnter={() => {
                    setHoveredRow(group.category);
                    if (!group.items.includes(activeSkill)) {
                      setActiveSkill(null);
                    }
                  }}
                  className={`grid items-start gap-4 py-6 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:grid-cols-[220px_1fr] md:gap-8 md:py-7 lg:grid-cols-[260px_1fr] lg:gap-12 lg:py-8 ${
                    isDimmed ? 'opacity-35' : 'opacity-100'
                  }`}
                >
                  {/* Left: Pure Typography */}
                  <div>
                    <h3
                      className={`font-display text-lg font-bold tracking-tight transition-colors duration-200 sm:text-xl ${
                        isRowHovered
                          ? 'text-[#456E09] dark:text-[#9CE231]'
                          : 'text-[#0A0A0A] dark:text-white'
                      }`}
                    >
                      {group.category}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-zinc-400">
                      {group.summary}
                    </p>
                  </div>

                  {/* Right: Clean Pills + Borderless Inline Caption */}
                  <div>
                    <div className="flex flex-wrap gap-2.5">
                      {group.items.map((item) => {
                        const isSkillActive = rowActiveSkill === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            aria-pressed={isSkillActive}
                            onMouseEnter={() => {
                              setHoveredRow(group.category);
                              setActiveSkill(item);
                            }}
                            onFocus={() => {
                              setHoveredRow(group.category);
                              setActiveSkill(item);
                            }}
                            onClick={() =>
                              setActiveSkill(isSkillActive ? null : item)
                            }
                            className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                              isSkillActive
                                ? 'border-[#9CE231] bg-[#9CE231] text-[#0A0A0A]'
                                : 'border-neutral-200 bg-white text-[#0A0A0A] hover:border-neutral-300 dark:border-white/[0.08] dark:bg-[#0f1015] dark:text-zinc-200 dark:hover:border-white/20'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>

                    {/* Clean Borderless In-Row Caption */}
                    <div
                      className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        rowActiveSkill
                          ? 'mt-3 grid-rows-[1fr] opacity-100'
                          : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <AnimatePresence mode="wait">
                          {rowActiveSkill && (
                            <motion.p
                              key={rowActiveSkill}
                              initial={{ opacity: 0, y: 3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.16, ease: EASE }}
                              className="text-xs leading-relaxed text-neutral-600 dark:text-zinc-300 sm:text-sm"
                            >
                              <span className="font-semibold text-[#0A0A0A] dark:text-white">
                                {rowActiveSkill}
                              </span>{' '}
                              — {techDetailsMap[rowActiveSkill]}
                            </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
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
              <span>Start a project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
