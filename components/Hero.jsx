'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { profileData } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.03,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: EASE,
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-24 pb-12 pt-6 sm:pb-16 sm:pt-8 lg:pb-20 lg:pt-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14"
        >
          {/* Left Column */}
          <div>
            {/* Availability Status Pill */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9CE231] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9CE231]" />
                </span>
                <span>{profileData.availability}</span>
              </div>
            </motion.div>

            {/* Stacked Solid + Crisp Outlined Name (Asymmetric Scale) */}
            <motion.h1
              variants={itemVariants}
              className="mt-4 flex flex-col font-display leading-[0.94] tracking-[-0.035em]"
            >
              <span className="text-5xl font-extrabold text-[#0A0A0A] dark:text-white sm:text-7xl lg:text-[5.75rem]">
                Mehtab
              </span>
              <span className="text-stroke-clean mt-1.5 text-4xl font-extrabold tracking-[-0.02em] sm:mt-2 sm:text-5xl lg:text-[3.85rem]">
                Hussain
              </span>
            </motion.h1>

            {/* Accent Role Heading */}
            <motion.h2
              variants={itemVariants}
              className="mt-5 text-xl font-bold tracking-tight text-[#5C8D12] dark:text-[#9CE231] sm:text-2xl lg:text-[1.75rem]"
            >
              {profileData.role}
            </motion.h2>

            {/* Concise Client Value Proposition */}
            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7"
            >
              I'm a full stack developer specializing in React, Next.js, FastAPI, and PostgreSQL. I help startups and businesses turn complex requirements into fast, maintainable web applications.
            </motion.p>

            {/* Dual Pill CTAs with Curtain-Sweep Hover */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/#projects"
                className="btn-sweep-primary group w-full px-7 py-3.5 text-sm sm:w-auto"
              >
                <span>View My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/#contact"
                className="btn-sweep-outline w-full px-7 py-3.5 text-sm sm:w-auto"
              >
                <span>Work With Me</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Edge-to-Edge 4:5 Studio Portrait */}
          <motion.div
            variants={itemVariants}
            className="mx-auto w-full max-w-[20rem] lg:max-w-[22rem] lg:justify-self-end"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-neutral-200 bg-[#0a0a0c] dark:border-zinc-800/80">
              <Image
                src={profileData.avatar}
                alt={profileData.name}
                fill
                priority
                sizes="(max-width: 1024px) 320px, 352px"
                className="object-cover object-top"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
