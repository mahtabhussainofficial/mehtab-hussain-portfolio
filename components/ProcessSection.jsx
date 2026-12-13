'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { workflowSteps } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function ProcessSection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = null;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const el = containerRef.current;
        if (!el) return;

        // Only run scroll-driven progression at md+ where sticky is active
        if (window.innerWidth < 768) return;

        const rect = el.getBoundingClientRect();
        const stickyTop = 80; // matches top-20
        const scrollableDistance = rect.height - (window.innerHeight - stickyTop);

        if (scrollableDistance <= 0) return;

        const scrolled = stickyTop - rect.top;
        const rawProgress = Math.max(0, Math.min(1, scrolled / scrollableDistance));

        setProgress(rawProgress);

        const total = workflowSteps.length;
        const nextIndex = Math.min(total - 1, Math.floor(rawProgress * total));
        setActiveIndex(nextIndex);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const currentStep = workflowSteps[activeIndex];

  return (
    <section
      id="process"
      ref={containerRef}
      className="section-divider relative scroll-mt-24 py-16 sm:py-20 md:h-[230vh] md:py-0"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:sticky md:top-20 md:flex md:min-h-[calc(100vh-5rem)] md:flex-col md:justify-center lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-6 rounded-full bg-[#9CE231]" />
            <p className="text-xs font-bold uppercase tracking-widest text-[#5C8D12] dark:text-[#9CE231]">
              Workflow
            </p>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
            How I build systems.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base">
            Scroll down to step through the delivery cycle from scoping to
            production launch.
          </p>
        </div>

        {/* Interactive Connected Progress Track */}
        <div className="mt-10 md:mt-12">
          {/* Horizontal Track Line (Driven Smoothly by Scroll) */}
          <div className="relative hidden md:block">
            <div className="h-[2px] w-full bg-neutral-200 dark:bg-white/[0.08]" />
            <div
              style={{ width: `${progress * 100}%` }}
              className="absolute left-0 top-0 h-[2px] bg-[#9CE231] transition-[width] duration-75 ease-out"
            />
          </div>

          {/* 4 Phase Nodes */}
          <div className="grid grid-cols-2 gap-4 md:-mt-[9px] md:grid-cols-4 md:gap-6">
            {workflowSteps.map((item, index) => {
              const isActive = activeIndex === index;
              const isPassed = index <= activeIndex;

              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    setProgress(index / (workflowSteps.length - 1));
                  }}
                  className="group text-left focus:outline-none"
                >
                  {/* Node Dot on Track */}
                  <div className="hidden items-center md:flex">
                    <span
                      className={`h-4 w-4 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'scale-110 border-[#9CE231] bg-[#9CE231]'
                          : isPassed
                          ? 'border-[#9CE231] bg-[#FAFAFA] dark:bg-[#050507]'
                          : 'border-neutral-300 bg-[#FAFAFA] group-hover:border-neutral-400 dark:border-zinc-700 dark:bg-[#050507]'
                      }`}
                    />
                  </div>

                  <div
                    className={`mt-0 rounded-2xl border p-4 transition-all duration-200 md:mt-4 md:border-0 md:bg-transparent md:p-0 md:dark:bg-transparent ${
                      isActive
                        ? 'border-[#9CE231] bg-white dark:border-[#9CE231]/60 dark:bg-[#0f1015]'
                        : 'border-neutral-200 bg-white/60 dark:border-white/[0.06] dark:bg-[#0f1015]/60'
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold transition-colors ${
                        isActive
                          ? 'text-[#5C8D12] dark:text-[#9CE231]'
                          : 'text-neutral-400 dark:text-zinc-500'
                      }`}
                    >
                      {item.phase}
                    </p>
                    <h3
                      className={`mt-1 font-display text-base font-bold tracking-tight transition-colors sm:text-lg ${
                        isActive
                          ? 'text-[#0A0A0A] dark:text-white'
                          : 'text-neutral-500 group-hover:text-[#0A0A0A] dark:text-zinc-400 dark:group-hover:text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Phase Stage */}
        <div className="mt-8 rounded-3xl border border-neutral-200 bg-white p-7 dark:border-white/[0.08] dark:bg-[#0f1015] sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#5C8D12] dark:text-[#9CE231]">
                  {currentStep.phase}
                </p>
                <h3 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:text-3xl">
                  {currentStep.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
                  {currentStep.description}
                </p>
              </div>

              <ul className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
                {currentStep.checkpoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 py-3.5 text-sm font-medium text-neutral-700 dark:text-zinc-200"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#5C8D12] dark:text-[#9CE231]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
