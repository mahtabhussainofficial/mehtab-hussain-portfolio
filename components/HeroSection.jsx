'use client';

import { motion } from 'framer-motion';
import SectionLink from '@/components/SectionLink';
import GitHubHeatmap from '@/components/GitHubHeatmap';

const NAME_CHARS = 'Mahtab Hussain'.split('');

export default function HeroSection() {
  return (
    <header id="home" className="hero-exact">
      {/* Above-the-fold Hero Block: Buttons visible on mobile fold, GitHub heatmap below */}
      <div className="flex min-h-[calc(100svh-110px)] flex-col items-center justify-center pb-8 pt-2 text-center md:min-h-[calc(100svh-96px)] md:pb-12 md:pt-0">
        <div className="flex flex-col items-center text-center">
          <h1 className="hero-name-exact" aria-label="Mahtab Hussain">
            <span aria-hidden="true" className="inline-flex items-baseline justify-center">
              {NAME_CHARS.map((char, idx) =>
                char === ' ' ? (
                  <span key={idx} className="inline-block w-[0.24em]">
                    {' '}
                  </span>
                ) : (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, filter: 'blur(16px)', y: '0.32em', scale: 0.96 }}
                    animate={{ opacity: 1, filter: 'blur(0px)', y: 0, scale: 1 }}
                    transition={{
                      duration: 1.0,
                      delay: 0.15 + idx * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                )
              )}
              <motion.span
                initial={{ opacity: 0, scale: 0, y: '-0.6em' }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.15 + NAME_CHARS.length * 0.045 + 0.1,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
                className="inline-block text-[var(--accent)]"
              >
                .
              </motion.span>
            </span>
          </h1>

          {/* Expanding Gradient Divider Rule */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-[clamp(18px,2.4vw,30px)] block h-[1px] w-[min(620px,62%)] origin-center"
            style={{
              background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
            }}
          />

          {/* Urdu Calligraphy Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.15, ease: 'easeOut' }}
            lang="ur"
            dir="rtl"
            style={{ fontFamily: '"Amiri", serif' }}
            className="mt-[14px] text-[clamp(22px,2.2vw,30px)] text-[var(--fg3)]"
          >
            مہتاب حسین
          </motion.p>
        </div>

        {/* Status Pill & Mission Blurb */}
        <div className="mt-[24px] flex flex-col items-center text-center md:mt-[clamp(28px,3.5vw,44px)]">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-[var(--line2)] px-3.5 py-1.5 font-mono text-[10.5px] leading-snug text-[var(--fg2)] sm:gap-2.5 sm:px-4 sm:py-2 sm:text-xs"
          >
            <span
              aria-hidden="true"
              className="h-[7px] w-[7px] shrink-0 rounded-full bg-[var(--leaf)]"
            />
            <span className="truncate sm:whitespace-nowrap">
              Web Developer Intern @ AbramSoft <span className="text-[var(--accent)]">✦</span> CS Undergrad
            </span>
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-[20px] max-w-[560px] text-[clamp(16px,1.3vw,18px)] font-light text-[var(--fg2)]"
          >
            I build software that serves people, and communities that help more people build it.
          </motion.p>

          {/* CTA Buttons inside mobile fold */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-[28px] flex flex-wrap justify-center gap-[10px] md:hidden"
          >
            <SectionLink sectionId="projects" className="hero-btn amber">
              See my work ↓
            </SectionLink>
            <SectionLink sectionId="contact" className="hero-btn">
              Get in touch
            </SectionLink>
          </motion.div>
        </div>
      </div>

      {/* Desktop CTA Buttons (below desktop fold) */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.55, ease: [0.16, 1, 0.3, 1] }}
        className="mt-[16px] hidden flex-wrap justify-center gap-[10px] md:flex"
      >
        <SectionLink sectionId="projects" className="hero-btn amber">
          See my work ↓
        </SectionLink>
        <SectionLink sectionId="contact" className="hero-btn">
          Get in touch
        </SectionLink>
      </motion.div>

      {/* Full-Width GitHub Contributions Heatmap Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.65, ease: [0.16, 1, 0.3, 1] }}
        className="w-full"
      >
        <GitHubHeatmap />
      </motion.div>
    </header>
  );
}
