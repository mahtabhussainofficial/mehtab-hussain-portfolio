'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Github,
  Globe,
  GraduationCap,
  MapPin,
  User,
} from 'lucide-react';
import { aboutData, profileData } from '@/data/portfolioData';

const EASE = [0.22, 1, 0.36, 1];

const tabs = [
  { id: 'overview', label: 'Overview', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'certifications', label: 'Certifications', icon: Award },
];

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <section
      id="about"
      className="section-divider scroll-mt-24 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:gap-14"
        >
          {/* Left Column: Open Editorial Layout (No Box Inside Box) */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 rounded-full bg-[#9CE231]" />
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                {aboutData.eyebrow}
              </p>
            </div>

            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl lg:text-[2.65rem]">
              {aboutData.heading}
            </h2>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
              From clean user interfaces to secure APIs and databases, I help
              startups and businesses launch reliable web products on time.
            </p>

            {/* Clean Meta Lines (No Mini Boxes) */}
            <div className="mt-6 space-y-2.5 text-xs font-medium text-neutral-600 dark:text-zinc-400 sm:text-sm">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#456E09] dark:text-[#9CE231]" />
                <span>{profileData.location}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#456E09] dark:text-[#9CE231]" />
                <span>{profileData.availability} · Remote Worldwide</span>
              </div>
            </div>

            {/* Dual Pill CTAs */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Link
                href="/#contact"
                className="btn-sweep-primary group w-full px-7 py-3.5 text-sm sm:w-auto"
              >
                <span>Work With Me</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sweep-outline w-full px-6 py-3.5 text-sm sm:w-auto"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Responsive Tab Bar + One Clean Card */}
          <div className="min-w-0">
            {/* 2x2 Grid on Mobile (all tabs visible), Single-Row Pill Bar on sm+ */}
            <div className="pb-2">
              <div
                role="tablist"
                aria-label="About section tabs"
                className="grid grid-cols-2 gap-1.5 rounded-2xl border border-neutral-200 bg-white p-1.5 dark:border-white/[0.08] dark:bg-[#0f1015] sm:inline-flex sm:flex-nowrap sm:items-center sm:gap-1 sm:rounded-full"
              >
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`about-tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`about-tabpanel-${tab.id}`}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors sm:shrink-0 sm:rounded-full sm:px-3.5 sm:py-2 ${
                        isActive
                          ? 'text-[#0A0A0A]'
                          : 'text-neutral-600 hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="about-active-tab"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          className="absolute inset-0 rounded-xl bg-[#9CE231] sm:rounded-full"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5 shrink-0" />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Single Clean Content Card */}
            <div
              role="tabpanel"
              id={`about-tabpanel-${activeTab}`}
              aria-labelledby={`about-tab-${activeTab}`}
              className="mt-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#0f1015] sm:p-8"
            >
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                      Overview
                    </p>
                    <div className="mt-4 space-y-4 text-sm leading-relaxed text-neutral-600 dark:text-zinc-300 sm:text-[15px] sm:leading-7">
                      {aboutData.bioParagraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'experience' && (
                  <motion.div
                    key="experience"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                      Work Experience
                    </p>

                    <div className="mt-5 space-y-6">
                      {aboutData.experience.map((exp) => (
                        <div
                          key={`${exp.company}-${exp.role}`}
                          className="border-l-2 border-neutral-200 pl-4 dark:border-white/10"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <h3 className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                                {exp.role}
                              </h3>
                              <p className="text-xs font-medium text-neutral-600 dark:text-zinc-300">
                                {exp.company} · {exp.type}
                              </p>
                            </div>

                            {exp.current ? (
                              <span className="rounded-full bg-[#9CE231]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#3F6607] dark:bg-[#9CE231]/15 dark:text-[#9CE231]">
                                Present
                              </span>
                            ) : (
                              <span className="font-mono text-[11px] text-neutral-600 dark:text-zinc-400">
                                {exp.period}
                              </span>
                            )}
                          </div>

                          <p className="mt-1 font-mono text-[11px] text-neutral-600 dark:text-zinc-400">
                            {exp.period} · {exp.location}
                          </p>

                          <ul className="mt-3 space-y-2">
                            {exp.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-sm"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9CE231]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'education' && (
                  <motion.div
                    key="education"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                      Education
                    </p>

                    <div className="mt-5 divide-y divide-neutral-200 dark:divide-white/[0.07]">
                      {aboutData.education.map((edu) => (
                        <div key={edu.institution} className="py-4 first:pt-0 last:pb-0">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                              {edu.institution}
                            </h3>
                            <span
                              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                                edu.inProgress
                                  ? 'bg-[#9CE231]/20 text-[#3F6607] dark:bg-[#9CE231]/15 dark:text-[#9CE231]'
                                  : 'border border-neutral-200 bg-neutral-50 text-neutral-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300'
                              }`}
                            >
                              {edu.grade}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-neutral-600 dark:text-zinc-300">
                            {edu.degree}
                          </p>
                          <p className="mt-1 font-mono text-[11px] text-neutral-600 dark:text-zinc-400">
                            {edu.period}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'certifications' && (
                  <motion.div
                    key="certifications"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE }}
                  >
                    <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
                      Verified Certifications
                    </p>

                    <div className="mt-5 divide-y divide-neutral-200 dark:divide-white/[0.07]">
                      {aboutData.certifications.map((cert) => (
                        <div
                          key={cert.title}
                          className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#456E09] dark:text-[#9CE231]" />
                          <div>
                            <h3 className="text-sm font-bold text-[#0A0A0A] dark:text-white">
                              {cert.title}
                            </h3>
                            <p className="mt-1 text-xs text-neutral-600 dark:text-zinc-400">
                              {cert.issuer}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
