'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { workflowSteps } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

const STEP_IMAGES = [
  '/images/services/business-analytics.jpg',
  '/images/services/web-design.jpg',
  '/images/services/application-development.jpg',
  '/images/services/custom-software-development.jpg',
];

export default function ProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="process"
      className="section-divider scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-6 rounded-full bg-[#9CE231]" />
            <p className="text-xs font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
              Workflow
            </p>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
            How I build systems.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base">
            From initial scoping to production launch — every stage is structured
            for clarity and long-term reliability.
          </p>
        </div>

        {/* Desktop: Silky Horizontal Expanding Blade Showcase (lg+) */}
        <div className="mt-10 hidden h-[430px] gap-3 lg:flex">
          {workflowSteps.map((item, index) => {
            const isActive = activeIndex === index;
            const imgSrc = STEP_IMAGES[index] || STEP_IMAGES[0];

            return (
              <div
                key={item.step}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(index);
                  }
                }}
                style={{ flexGrow: isActive ? 3.6 : 0.85 }}
                className="group relative flex basis-0 cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-neutral-200 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-white/[0.08]"
              >
                {/* Real Background Image with Smooth Scale */}
                <Image
                  src={imgSrc}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'scale-100' : 'scale-110 grayscale-[35%]'
                  }`}
                />

                {/* Smooth Theme-Aware Gradient Overlay */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? 'bg-gradient-to-r from-white via-white/[0.94] to-white/45 dark:from-[#0f1015] dark:via-[#0f1015]/[0.93] dark:to-[#0f1015]/40'
                      : 'bg-white/90 group-hover:bg-white/80 dark:bg-[#0b0c10]/85 dark:group-hover:bg-[#0b0c10]/75'
                  }`}
                />

                {/* Top Step Number */}
                <div className="relative z-10 flex items-center justify-between p-7 pb-0">
                  <span
                    className={`font-mono text-sm font-bold transition-colors duration-500 ${
                      isActive
                        ? 'text-[#456E09] dark:text-[#9CE231]'
                        : 'text-neutral-500 dark:text-zinc-400'
                    }`}
                  >
                    {item.step}
                  </span>

                  <span
                    className={`h-2 w-2 rounded-full transition-all duration-500 ${
                      isActive
                        ? 'scale-100 bg-[#9CE231]'
                        : 'scale-0 bg-transparent'
                    }`}
                  />
                </div>

                {/* Content Layer: Crossfades smoothly without unmounting */}
                <div className="relative z-10 flex flex-1 flex-col justify-end p-7">
                  {/* Expanded Content */}
                  <div
                    className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'pointer-events-auto translate-y-0 opacity-100 delay-150'
                        : 'pointer-events-none absolute inset-x-7 bottom-7 translate-y-3 opacity-0 delay-0'
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                      {item.phase}
                    </p>

                    <h3 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-md text-sm leading-relaxed text-neutral-700 dark:text-zinc-300">
                      {item.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-neutral-200/80 pt-5 dark:border-white/[0.1]">
                      {item.checkpoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2.5 text-sm font-medium text-neutral-800 dark:text-zinc-200"
                        >
                          <Check className="h-4 w-4 shrink-0 text-[#456E09] dark:text-[#9CE231]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Collapsed Title */}
                  <div
                    className={`transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'pointer-events-none translate-y-2 opacity-0'
                        : 'translate-y-0 opacity-100 delay-100'
                    }`}
                  >
                    <h3 className="font-display text-lg font-bold leading-snug text-[#0A0A0A] dark:text-white">
                      {item.title}
                    </h3>
                    <ArrowUpRight className="mt-3 h-4 w-4 text-neutral-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-zinc-400" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet: Smooth Vertical Accordion Blades with Image (< lg) */}
        <div className="mt-8 space-y-3 lg:hidden">
          {workflowSteps.map((item, index) => {
            const isActive = activeIndex === index;
            const imgSrc = STEP_IMAGES[index] || STEP_IMAGES[0];

            return (
              <div
                key={item.step}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-white/[0.08] dark:bg-[#0f1015]"
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  onClick={() => setActiveIndex(index)}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className={`font-mono text-sm font-bold transition-colors ${
                        isActive
                          ? 'text-[#456E09] dark:text-[#9CE231]'
                          : 'text-neutral-400 dark:text-zinc-500'
                      }`}
                    >
                      {item.step}
                    </span>

                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-400">
                        {item.phase}
                      </p>
                      <h3 className="truncate font-display text-lg font-bold text-[#0A0A0A] dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`font-mono text-base font-bold transition-transform duration-300 ${
                      isActive
                        ? 'rotate-45 text-[#456E09] dark:text-[#9CE231]'
                        : 'text-neutral-400 dark:text-zinc-500'
                    }`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.36, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-neutral-200 px-4 pb-5 pt-4 dark:border-white/[0.08] sm:px-5">
                        <div className="relative mb-4 h-36 w-full overflow-hidden rounded-xl border border-neutral-200 dark:border-white/[0.08] sm:h-44">
                          <Image
                            src={imgSrc}
                            alt={item.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                          />
                        </div>

                        <p className="text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                          {item.description}
                        </p>

                        <ul className="mt-4 space-y-2.5">
                          {item.checkpoints.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-xs font-medium text-neutral-700 dark:text-zinc-200 sm:text-sm"
                            >
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#456E09] dark:text-[#9CE231]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
