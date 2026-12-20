'use client';

import { ArrowDownRight } from 'lucide-react';
import SectionLink from '@/components/SectionLink';

const focusAreas = [
  {
    num: '01',
    title: 'AI & LLM Systems',
    subtitle: 'Intelligent workflows',
    description:
      'Building LLM-powered pipelines, RAG retrieval flows, prompt evaluation tools, and Python/PyTorch inference services.',
    tags: ['Python', 'LLMs', 'RAG', 'PyTorch'],
  },
  {
    num: '02',
    title: 'Full-Stack Web Apps',
    subtitle: 'End-to-end products',
    description:
      'Designing and shipping responsive, accessible web applications and dashboards with modern React and Next.js.',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    num: '03',
    title: 'Backend & API Engineering',
    subtitle: 'Fast, typed services',
    description:
      'Architecting RESTful APIs with strict validation, JWT authentication, role-based access control, and automated tests.',
    tags: ['FastAPI', 'Flask', 'Pydantic', 'Pytest'],
  },
  {
    num: '04',
    title: 'Data & Analytics Pipelines',
    subtitle: 'Clean storage & insights',
    description:
      'Modeling normalized relational schemas, writing SQLAlchemy migrations, and turning raw datasets into clear reports.',
    tags: ['PostgreSQL', 'SQLAlchemy', 'Pandas', 'Docker'],
  },
];

export default function WhatIBuildSection() {
  return (
    <section
      id="focus"
      className="scroll-mt-24 border-y border-[var(--line)] bg-[var(--bg2)]/40 px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg3)]">
            05 / Focus Areas
          </p>
          <h2 className="mt-3 font-sans text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[var(--fg)] sm:text-5xl lg:text-[3.5rem]">
            What I{' '}
            <span className="font-serif italic font-normal text-[var(--accent)]">
              build
            </span>
          </h2>
        </div>

        {/* Clean Editorial Hairline Rows — Clickable to Contact */}
        <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {focusAreas.map((item) => (
            <SectionLink
              key={item.num}
              sectionId="contact"
              className="group grid items-baseline gap-4 py-7 text-left transition-colors duration-300 hover:bg-[var(--card)]/45 md:grid-cols-[64px_260px_1fr_auto] md:gap-8 md:px-4"
            >
              <span className="font-mono text-xs text-[var(--accent)]">
                {item.num}
              </span>

              <div>
                <h3 className="font-sans text-xl font-medium tracking-[-0.02em] text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-serif text-base italic text-[var(--fg3)]">
                  {item.subtitle}
                </p>
              </div>

              <div>
                <p className="text-sm leading-[1.7] text-[var(--fg2)] sm:text-[15px]">
                  {item.description}
                </p>
                <p className="mt-2.5 font-mono text-[11px] text-[var(--fg3)]">
                  {item.tags.join(' · ')}
                </p>
              </div>

              <span className="hidden items-center gap-1.5 font-mono text-[11px] text-[var(--fg3)] transition-colors group-hover:text-[var(--accent)] md:inline-flex">
                <span>Contact</span>
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </span>
            </SectionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
