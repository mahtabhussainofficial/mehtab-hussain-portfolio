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

        const rect = el.getBoundingClientRect();
        const stickyTop = window.innerWidth < 640 ? 56 : 80; // matches top-14 on mobile, top-20 on sm+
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
      className="section-divider relative h-[200vh] scroll-mt-16 py-0 sm:scroll-mt-24 lg:h-[210vh]"
    >
      <div className="sticky top-14 mx-auto max-w-6xl px-4 py-3 sm:top-20 sm:px-6 sm:py-8 lg:flex lg:min-h-[calc(100vh-5rem)] lg:flex-col lg:justify-center lg:px-8 lg:py-6">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="h-[2px] w-6 rounded-full bg-[#9CE231]" />
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231] sm:text-xs">
              Workflow
            </p>
          </div>
          <h2 className="mt-1 font-display text-xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:mt-3 sm:text-4xl">
            How I build systems.
          </h2>
          <p className="mt-1 hidden text-xs leading-relaxed text-neutral-600 dark:text-zinc-400 sm:mt-3 sm:block sm:text-base">
            Scroll down to step through the delivery cycle from scoping to
            production launch.
          </p>
        </div>

        {/* Interactive Connected Progress Track */}
        <div className="mt-3.5 sm:mt-8 lg:mt-9">
          {/* Horizontal Track Line (Driven Smoothly by Scroll on all screens) */}
          <div className="relative">
            <div className="h-[2px] w-full bg-neutral-200 dark:bg-white/[0.08]" />
            <div
              style={{ width: `${progress * 100}%` }}
              className="absolute left-0 top-0 h-[2px] bg-[#9CE231] transition-[width] duration-75 ease-out"
            />
          </div>

          {/* 4 Phase Nodes (Clean numbered step pills on mobile/tablet, full nodes on lg+) */}
          <div className="-mt-[9px] grid grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
            {workflowSteps.map((item, index) => {
              const isActive = activeIndex === index;
              const isPassed = index <= activeIndex;

              return (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`${item.phase}: ${item.title}`}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => {
                    setActiveIndex(index);
                    setProgress(index / (workflowSteps.length - 1));
                  }}
                  className="group text-left"
                >
                  {/* Node Dot on Track */}
                  <div className="flex items-center">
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

                  {/* Mobile / Tablet Compact Step Pill (No truncated text) */}
                  <div className="mt-1.5 lg:hidden">
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[10px] font-bold transition-colors sm:px-2.5 sm:text-[11px] ${
                        isActive
                          ? 'bg-[#9CE231] text-[#0A0A0A]'
                          : isPassed
                          ? 'bg-[#9CE231]/15 text-[#456E09] dark:text-[#9CE231]'
                          : 'bg-neutral-100 text-neutral-500 dark:bg-white/[0.05] dark:text-zinc-400'
                      }`}
                    >
                      Phase 0{index + 1}
                    </span>
                  </div>

                  {/* Desktop Full Node Label */}
                  <div className="mt-4 hidden lg:block">
                    <p
                      className={`text-xs font-semibold transition-colors ${
                        isActive
                          ? 'text-[#456E09] dark:text-[#9CE231]'
                          : 'text-neutral-600 dark:text-zinc-400'
                      }`}
                    >
                      {item.phase}
                    </p>
                    <h3
                      className={`mt-1 font-display text-lg font-bold tracking-tight transition-colors ${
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
        <div className="mt-3 rounded-2xl border border-neutral-200 bg-white p-4 dark:border-white/[0.08] dark:bg-[#0f1015] sm:mt-6 sm:rounded-3xl sm:p-8 lg:mt-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE }}
              className="grid items-center gap-3.5 sm:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231] sm:text-xs">
                  {currentStep.phase}
                </p>
                <h3 className="mt-1 font-display text-lg font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:mt-2.5 sm:text-3xl">
                  {currentStep.title}
                </h3>
                <p className="mt-1.5 max-w-xl text-xs leading-snug text-neutral-600 dark:text-zinc-400 sm:mt-3 sm:text-base sm:leading-7">
                  {currentStep.description}
                </p>
              </div>

              <ul className="divide-y divide-neutral-200 border-y border-neutral-200 dark:divide-white/[0.08] dark:border-white/[0.08]">
                {currentStep.checkpoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 py-2 text-[11px] font-medium text-neutral-700 dark:text-zinc-200 sm:gap-3 sm:py-3.5 sm:text-sm"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#456E09] dark:text-[#9CE231] sm:h-4 sm:w-4" />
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
