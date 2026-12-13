import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
} from 'lucide-react';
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

  const otherProjects = projectsData
    .filter((p) => p.slug !== project.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-5 dark:border-white/[0.08]">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-[#9CE231] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#5C8D12] dark:text-[#9CE231]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9CE231]" />
          {project.filterGroup}
        </span>
      </div>

      {/* 2-Column Hero Banner */}
      <header className="mt-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-zinc-400">
            {project.category}
          </p>

          <h1 className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0A0A0A] dark:text-white sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
            {project.fullOverview}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 font-mono text-xs font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-200"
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
              className="btn-sweep-primary px-7 py-3.5 text-sm"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-4 w-4" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sweep-outline px-7 py-3.5 text-sm"
            >
              <Github className="h-4 w-4" />
              <span>View Source</span>
            </a>
          </div>
        </div>

        {/* Project Visual Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-neutral-200 bg-[#0b0d12] dark:border-white/[0.08]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover object-center"
          />
        </div>
      </header>

      {/* 4-Column Metadata Summary Strip */}
      <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0f1015] sm:grid-cols-4 sm:gap-6">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Focus Area
          </p>
          <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
            {project.category.split('·')[0].trim()}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Format
          </p>
          <p className="mt-1 text-sm font-bold text-[#5C8D12] dark:text-[#9CE231]">
            {project.featured ? 'Featured Case Study' : 'Case Study'}
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Role
          </p>
          <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
            Full-Stack Developer
          </p>
        </div>
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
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
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231]">
            01 · The Challenge
          </p>
          <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Problem Solved
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
            {project.problemSolved}
          </p>
        </div>

        <div className="dev-card rounded-2xl p-7">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231]">
            02 · Implementation
          </p>
          <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Key Features &amp; Architecture
          </h2>
          <ul className="mt-4 space-y-3">
            {project.keyFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-600 dark:text-zinc-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5C8D12] dark:text-[#9CE231]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Explore More Case Studies */}
      <div className="mt-14 border-t border-neutral-200 pt-10 dark:border-white/[0.08]">
        <h2 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
          Explore More Projects
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {otherProjects.map((other) => (
            <Link
              key={other.slug}
              href={`/projects/${other.slug}`}
              className="dev-card group flex items-center justify-between rounded-2xl p-5"
            >
              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A] transition-colors group-hover:text-[#5C8D12] dark:text-white dark:group-hover:text-[#9CE231]">
                  {other.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-neutral-500 dark:text-zinc-400">
                  {other.filterGroup}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9CE231]" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
