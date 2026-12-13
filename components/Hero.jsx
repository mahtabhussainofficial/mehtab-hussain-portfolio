'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { profileData } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];
const FIRST_NAME = 'MEHTAB';
const LAST_NAME = 'HUSSAIN';
const TOTAL_CHARS = FIRST_NAME.length + LAST_NAME.length;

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
  const prefersReducedMotion = useReducedMotion();
  const [typedCount, setTypedCount] = useState(prefersReducedMotion ? TOTAL_CHARS : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedCount(TOTAL_CHARS);
      return;
    }

    setTypedCount(0);
    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setTypedCount(count);
      if (count >= TOTAL_CHARS) {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 190, damping: 22, mass: 0.55 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig);

  const handlePortraitMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const firstVisible = FIRST_NAME.slice(0, Math.min(typedCount, FIRST_NAME.length));
  const lastVisible =
    typedCount > FIRST_NAME.length
      ? LAST_NAME.slice(0, typedCount - FIRST_NAME.length)
      : '';
  const isTyping = typedCount < TOTAL_CHARS;

  return (
    <section
      id="home"
      className="relative scroll-mt-24 pb-12 pt-6 sm:pb-14 sm:pt-8 lg:pb-16 lg:pt-8 xl:pb-20 xl:pt-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial={false}
          animate="visible"
          className="grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12 xl:gap-14"
        >
          {/* Left Column */}
          <div className="min-w-0">
            {/* Bold Angled Lime MEHTAB + Smaller HUSSAIN with Write-On Reveal */}
            <h1
              aria-label="Mehtab Hussain"
              className="flex flex-col items-start font-display leading-[0.95]"
            >
              <span
                aria-hidden="true"
                className="inline-flex min-h-[1.15em] -rotate-1 items-center rounded-xl bg-[#9CE231] px-4 py-1.5 text-5xl font-extrabold uppercase tracking-[-0.03em] text-[#0A0A0A] shadow-sm sm:rounded-2xl sm:px-6 sm:py-2 sm:text-7xl lg:text-[5.25rem] xl:text-[6rem]"
              >
                <span>{firstVisible}</span>
                {isTyping && typedCount <= FIRST_NAME.length && (
                  <span className="ml-1 inline-block h-[0.78em] w-[3px] animate-pulse bg-[#0A0A0A]" />
                )}
              </span>

              <span
                aria-hidden="true"
                className="mt-3 inline-flex min-h-[1.05em] items-center text-3xl font-extrabold uppercase tracking-[0.04em] text-[#456E09] dark:text-[#9CE231] sm:mt-3.5 sm:text-5xl lg:text-[3.25rem] xl:text-[3.75rem]"
              >
                <span>{lastVisible}</span>
                {typedCount > FIRST_NAME.length && isTyping && (
                  <span className="ml-1.5 inline-block h-[0.8em] w-[3px] animate-pulse bg-[#456E09] dark:bg-[#9CE231]" />
                )}
              </span>
            </h1>

            {/* Accent Role Heading */}
            <motion.h2
              variants={itemVariants}
              className="mt-5 text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-2xl lg:text-[1.65rem]"
            >
              {profileData.role}
            </motion.h2>

            {/* Concise Client Value Proposition */}
            <motion.p
              variants={itemVariants}
              className="mt-3.5 max-w-lg text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7"
            >
              I&apos;m a full stack developer specializing in React, Next.js, FastAPI, and PostgreSQL. I help startups and businesses turn complex requirements into fast, maintainable web applications.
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

          {/* Right Column: Studio Portrait with Smooth 3D Mouse Movement */}
          <motion.div
            variants={itemVariants}
            style={{ perspective: 950 }}
            className="mx-auto w-full max-w-[16.5rem] sm:max-w-[19rem] lg:max-w-[20.5rem] lg:justify-self-end xl:max-w-[22rem]"
          >
            <motion.div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX, rotateY, transformStyle: 'preserve-3d' }
              }
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-neutral-200 bg-[#0a0a0c] transition-colors duration-300 hover:border-[#9CE231]/60 dark:border-zinc-800/80 dark:hover:border-[#9CE231]/50"
            >
              <Image
                src={profileData.avatar}
                alt={profileData.name}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 640px) 264px, (max-width: 1024px) 304px, 352px"
                className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
