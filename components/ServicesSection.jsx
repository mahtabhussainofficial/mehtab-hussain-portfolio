'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { servicesData } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const activeService = servicesData[activeIndex];

  return (
    <section
      id="services"
      className="section-divider scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {/* Header Row */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="h-[2px] w-6 rounded-full bg-[#9CE231]" />
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                  Capabilities
                </p>
              </div>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
                Services &amp; Solutions.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base">
                Select any service to preview its scope, or open the full
                breakdown.
              </p>
            </div>

            <Link
              href="/#contact"
              className="btn-sweep-outline group hidden w-fit shrink-0 whitespace-nowrap px-6 py-3 text-sm sm:inline-flex"
            >
              <span>Book a project</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>

          {/* Interactive 2-Column Studio Showcase */}
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            {/* Left Column: Clean Service Rows (Accordion on Mobile/Tablet, Hover+Link on Laptop/Desktop) */}
            <div className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
              {servicesData.map((service, index) => {
                const isSelected = activeIndex === index;
                const isHovered = hoveredIndex === index;
                const showDesktopDetails = isHovered;

                return (
                  <motion.div
                    key={service.slug}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.06, ease: EASE }}
                    className="group relative"
                  >
                    {/* Mobile / Tablet (< lg): Tap to expand/preview in place */}
                    <div className="lg:hidden">
                      <button
                        type="button"
                        aria-expanded={isSelected}
                        aria-controls={`service-panel-${service.slug}`}
                        onClick={() => setActiveIndex(index)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full transition-colors duration-200 ${
                              isSelected
                                ? 'bg-[#9CE231]'
                                : 'bg-neutral-300 dark:bg-zinc-700'
                            }`}
                          />
                          <h3
                            className={`font-display text-lg font-bold tracking-tight transition-colors duration-200 sm:text-xl ${
                              isSelected
                                ? 'text-[#0A0A0A] dark:text-white'
                                : 'text-neutral-600 dark:text-zinc-400'
                            }`}
                          >
                            {service.title}
                          </h3>
                        </div>

                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                            isSelected
                              ? 'bg-[#9CE231] text-[#0A0A0A] rotate-45'
                              : 'bg-neutral-100 text-neutral-500 dark:bg-white/[0.05] dark:text-zinc-400'
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </button>

                      <div
                        id={`service-panel-${service.slug}`}
                        className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isSelected
                            ? 'grid-rows-[1fr] pb-5 opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#0f1015]">
                            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#0b0d12]">
                              <Image
                                src={service.image}
                                alt={service.title}
                                fill
                                sizes="(max-width: 1024px) 100vw, 40vw"
                                className="object-cover object-center"
                              />
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-2">
                              <span className="rounded-full bg-[#9CE231]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#3F6607] dark:text-[#9CE231]">
                                {service.timeline}
                              </span>
                            </div>

                            <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                              {service.shortDesc}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {service.techUsed.slice(0, 4).map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-neutral-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>

                            <Link
                              href={`/services/${service.slug}`}
                              className="btn-sweep-primary mt-4 w-full py-2.5 text-xs"
                            >
                              <span>View full service scope</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Laptop / Desktop (lg+): Hover to preview on right, click to open */}
                    <Link
                      href={`/services/${service.slug}`}
                      onMouseEnter={() => {
                        setActiveIndex(index);
                        setHoveredIndex(index);
                      }}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onFocus={() => {
                        setActiveIndex(index);
                        setHoveredIndex(index);
                      }}
                      onBlur={() => setHoveredIndex(null)}
                      className="hidden py-6 transition-colors lg:block"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span
                            className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                              isSelected
                                ? 'bg-[#9CE231]'
                                : 'bg-neutral-300 group-hover:bg-[#9CE231] dark:bg-zinc-700'
                            }`}
                          />
                          <h3
                            className={`font-display text-2xl font-bold tracking-tight transition-colors duration-200 ${
                              isSelected
                                ? 'text-[#0A0A0A] dark:text-white'
                                : 'text-neutral-600 group-hover:text-[#0A0A0A] dark:text-zinc-400 dark:group-hover:text-white'
                            }`}
                          >
                            {service.title}
                          </h3>
                        </div>

                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                            isSelected
                              ? 'bg-[#9CE231] text-[#0A0A0A]'
                              : 'bg-neutral-100 text-neutral-500 group-hover:bg-[#9CE231] group-hover:text-[#0A0A0A] dark:bg-white/[0.05] dark:text-zinc-400'
                          }`}
                        >
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </span>
                      </div>

                      {/* Smooth Hover-Reveal Summary */}
                      <div
                        id={`service-panel-${service.slug}`}
                        className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          showDesktopDetails
                            ? 'mt-3 grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden pl-6">
                          <p className="max-w-lg text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                            {service.shortDesc}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Right Column: Sticky Live Visual Preview on Laptop/Desktop (lg+) */}
            <Link
              href={`/services/${activeService.slug}`}
              className="dev-card group hidden overflow-hidden rounded-3xl lg:sticky lg:top-24 lg:block"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-b-2xl bg-[#0b0d12]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.slug}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeService.image}
                      alt={activeService.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.slug}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] transition-colors group-hover:text-[#456E09] dark:text-white dark:group-hover:text-[#9CE231]">
                        {activeService.title}
                      </h3>
                      <span className="font-mono text-xs font-medium text-neutral-600 dark:text-zinc-400">
                        {activeService.timeline}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                      {activeService.shortDesc}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeService.techUsed.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 font-mono text-[11px] font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 flex items-center gap-2 border-t border-neutral-200 pt-4 text-xs font-bold text-[#456E09] dark:border-white/[0.06] dark:text-[#9CE231]">
                  <span>View full service scope</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </div>

          {/* Mobile Bottom CTA */}
          <div className="mt-8 sm:hidden">
            <Link
              href="/#contact"
              className="btn-sweep-outline group w-full px-7 py-3.5 text-sm"
            >
              <span>Book a project</span>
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
