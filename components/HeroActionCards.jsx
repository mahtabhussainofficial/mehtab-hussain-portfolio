'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Layers, LayoutGrid } from 'lucide-react';
import SectionLink from '@/components/SectionLink';

const EASE = [0.22, 1, 0.36, 1];

export default function HeroActionCards() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: EASE }}
      className="grid gap-4 sm:grid-cols-[0.88fr_1.12fr]"
    >
      {/* Left Card: Flowing Wave Line Art */}
      <SectionLink
        sectionId="projects"
        className="group relative flex min-h-[205px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1e1c1a] p-6 text-white transition-transform duration-300 hover:-translate-y-1 hover:border-white/20"
      >
        <svg
          viewBox="0 0 320 220"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M-20 190 C 60 150, 90 210, 150 165 C 210 120, 180 40, 260 20 L 340 10"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M-10 110 C 70 125, 110 65, 165 25 C 195 0, 255 15, 330 -10"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M40 230 C 120 185, 200 205, 290 150 C 325 128, 335 90, 340 60"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>

        <Layers className="relative z-10 h-8 w-8 text-white" strokeWidth={1.75} />

        <div className="relative z-10 mt-8">
          <p className="font-display text-lg font-semibold uppercase leading-snug tracking-tight text-white">
            Full-Stack Apps,
            <br />
            APIs &amp; UI
          </p>

          <div className="mt-4 flex justify-end">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/30 text-white transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </SectionLink>

      {/* Right Card: Lime Green with Geometric Zigzag Line Art */}
      <SectionLink
        sectionId="skills"
        className="group relative flex min-h-[205px] flex-col justify-between overflow-hidden rounded-2xl bg-[#9CE231] p-6 text-[#151312] transition-transform duration-300 hover:-translate-y-1"
      >
        <svg
          viewBox="0 0 400 220"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M-20 40 L 65 -10 L 95 110 L 185 35 L 220 165 L 330 45 L 370 190 L 420 130"
            stroke="rgba(21,19,18,0.12)"
            strokeWidth="5"
            strokeLinejoin="miter"
          />
          <path
            d="M-10 175 L 55 125 L 110 230 L 205 140 L 265 235 L 365 135"
            stroke="rgba(21,19,18,0.1)"
            strokeWidth="5"
            strokeLinejoin="miter"
          />
        </svg>

        <LayoutGrid className="relative z-10 h-8 w-8 text-[#151312]" strokeWidth={1.75} />

        <div className="relative z-10 mt-8">
          <p className="font-display text-lg font-semibold uppercase leading-snug tracking-tight text-[#151312]">
            Next.js, React,
            <br />
            FastAPI, PostgreSQL
          </p>

          <div className="mt-4 flex justify-end">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#151312]/35 text-[#151312] transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </SectionLink>
    </motion.div>
  );
}
