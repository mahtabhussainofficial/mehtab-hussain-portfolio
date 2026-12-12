'use client';

import { motion } from 'framer-motion';
import { workflowSteps } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="section-divider scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {/* Header Row (No Right Button — Matches Reference) */}
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9CE231]" />
              <p className="text-xs font-bold uppercase tracking-widest text-[#5C8D12] dark:text-[#9CE231]">
                Workflow
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl">
              How I build systems.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base">
              A predictable, transparent engineering process from initial
              requirements through testing and production deployment.
            </p>
          </div>

          {/* 4-Column Card Grid */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="dev-card group relative flex h-full flex-col justify-between rounded-2xl p-7"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-white/[0.06]">
                    <span className="text-2xl font-extrabold tracking-tight text-[#5C8D12] dark:text-[#9CE231]">
                      {item.step}
                    </span>
                    <span className="text-xs font-semibold text-neutral-500 transition-colors group-hover:text-[#5C8D12] dark:text-zinc-500 dark:group-hover:text-[#9CE231]">
                      Step {item.step}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-tight text-[#0A0A0A] transition-colors group-hover:text-[#5C8D12] dark:text-white dark:group-hover:text-[#9CE231]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-neutral-200 pt-4 dark:border-white/[0.06]">
                  <span className="inline-block rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-[11px] font-semibold text-neutral-600 transition-colors group-hover:border-[#9CE231]/40 group-hover:text-[#0A0A0A] dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-400 dark:group-hover:text-zinc-200">
                    {item.phase}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
