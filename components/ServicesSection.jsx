'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BarChart3, Code2, Cpu, Layers, Palette } from 'lucide-react';
import { servicesData } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

const iconMap = {
  Palette,
  Layers,
  Code2,
  Cpu,
  BarChart3,
};

export default function ServicesSection() {
  return (
    <section
      id="services"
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
                  Capabilities
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
                Services &amp; Solutions.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base">
                Full-cycle web design, full-stack application engineering, and
                business analytics built for clarity and reliability.
              </p>
            </div>

            <Link
              href="/#contact"
              className="btn-sweep-outline group w-fit shrink-0 whitespace-nowrap px-6 py-3 text-sm"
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

          {/* Balanced 3+2 Bento Grid (No Empty Orphan Slots) */}
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
            {servicesData.map((service, index) => {
              const Icon = iconMap[service.icon] || Code2;
              const colSpanClass =
                index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

              return (
                <div
                  key={service.slug}
                  className={`dev-card group relative flex h-full flex-col justify-between rounded-2xl p-7 ${colSpanClass}`}
                >
                  {/* Top Section */}
                  <div>
                    <div className="flex h-11 items-center justify-between border-b border-neutral-200 pb-4 dark:border-white/[0.06]">
                      <span className="whitespace-nowrap text-[11px] font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231] xl:text-xs">
                        0{index + 1} · {service.timeline}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-[#5C8D12] transition-colors group-hover:border-[#9CE231]/50 group-hover:bg-[#9CE231]/15 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-[#9CE231]">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0A0A0A] transition-colors group-hover:text-[#5C8D12] dark:text-white dark:group-hover:text-[#9CE231]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 min-h-[3.5rem] text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                      {service.shortDesc}
                    </p>
                  </div>

                  {/* Bottom Section */}
                  <div className="mt-8 border-t border-neutral-200 pt-5 dark:border-white/[0.06]">
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
                      Core Tooling
                    </p>
                    <div className="flex min-h-[4.25rem] flex-wrap content-start gap-2">
                      {service.techUsed.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-medium text-neutral-800 transition-all duration-150 hover:border-[#9CE231]/60 hover:bg-[#9CE231]/10 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-200 dark:hover:text-white"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 pt-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 transition-colors group-hover:text-[#5C8D12] dark:text-zinc-300 dark:group-hover:text-[#9CE231]"
                      >
                        <span>Explore service details</span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </Link>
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
