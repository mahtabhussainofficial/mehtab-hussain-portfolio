import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ExternalLink, Github } from 'lucide-react';
import { projectsData } from '@/data/portfolioData';

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: `${project.title} — Case Study | Mehtab Hussain`,
    description: project.shortDesc,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? projectsData[projectIndex] : null;

  if (!project) {
    notFound();
  }

  const projectNumber = String(projectIndex + 1).padStart(2, '0');

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 dark:border-white/[0.08] sm:pb-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-[#9CE231] sm:text-sm"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Projects</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231] sm:text-xs">
            {projectNumber} · {project.category}
          </span>
          <span className="h-2 w-2 rounded-full bg-[#9CE231]" />
        </div>
      </div>

      {/* Hero Header */}
      <header className="mt-8 max-w-3xl">
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl lg:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
          {project.fullOverview}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sweep-primary px-7 py-3 text-sm"
          >
            <span>Live Demo</span>
            <ExternalLink className="h-4 w-4" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sweep-outline px-7 py-3 text-sm"
          >
            <Github className="h-4 w-4" />
            <span>View Source</span>
          </a>
        </div>
      </header>

      {/* 4-Column Metadata Summary Strip */}
      <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-white/[0.08] dark:bg-white/[0.02] sm:grid-cols-4 sm:gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Focus Area
          </p>
          <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
            {project.category.split('·')[0].trim()}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Project Format
          </p>
          <p className="mt-1 text-sm font-bold text-[#5C8D12] dark:text-[#9CE231]">
            {project.featured ? 'Featured Case Study' : 'Case Study'}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Engineering Role
          </p>
          <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
            Full-Stack Developer
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Primary Stack
          </p>
          <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
            {project.techStack.slice(0, 2).join(' + ')}
          </p>
        </div>
      </div>

      {/* 2-Column Breakdown */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="dev-card rounded-2xl p-7">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-white/[0.06]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231]">
              01 · The Challenge
            </span>
            <span className="h-2 w-2 rounded-full bg-[#9CE231]" />
          </div>
          <h2 className="mt-5 text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Problem Solved
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
            {project.problemSolved}
          </p>
        </div>

        <div className="dev-card rounded-2xl p-7">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-white/[0.06]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231]">
              02 · Key Features
            </span>
            <span className="h-2 w-2 rounded-full bg-[#9CE231]" />
          </div>
          <h2 className="mt-5 text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Architecture &amp; Capabilities
          </h2>
          <ul className="mt-4 space-y-3">
            {project.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400"
              >
                <span className="font-bold text-[#5C8D12] dark:text-[#9CE231]">
                  ✓
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
