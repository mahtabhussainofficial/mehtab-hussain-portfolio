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
import CaseStudyNav from '@/components/CaseStudyNav';
import { SITE_URL, profileData, projectsData } from '@/data/portfolioData';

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
    title: `${project.title} — Case Study`,
    description: project.shortDesc,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study | Mehtab Hussain`,
      description: project.shortDesc,
      images: project.image ? [{ url: project.image, alt: project.title }] : [],
    },
  };
}

const sectionAnchors = [
  { id: 'overview', label: 'Overview' },
  { id: 'challenge', label: 'The Challenge' },
  { id: 'features', label: 'Key Features' },
  { id: 'more-projects', label: 'More Projects' },
];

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

  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: project.title,
        description: project.fullOverview,
        applicationCategory: 'WebApplication',
        operatingSystem: 'Web',
        url: `${SITE_URL}/projects/${project.slug}`,
        image: `${SITE_URL}${project.image}`,
        author: { '@type': 'Person', name: profileData.name, url: SITE_URL },
        keywords: project.techStack.join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects',
            item: `${SITE_URL}/#projects`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: `${SITE_URL}/projects/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-5 dark:border-white/[0.08]">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-[#9CE231] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        <span className="rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#5C8D12] dark:border-white/10 dark:bg-white/[0.03] dark:text-[#9CE231]">
          {project.filterGroup}
        </span>
      </div>

      {/* Hero Banner with Edge-to-Edge Right Image */}
      <header className="mt-8 overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-white/[0.08] dark:bg-[#0f1015]">
        <div className="grid items-stretch lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-between p-6 sm:p-10">
            <div>
              <p className="text-xs font-semibold text-[#5C8D12] dark:text-[#9CE231]">
                {project.category}
              </p>

              <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl lg:text-[2.75rem]">
                {project.title}
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
                {project.shortDesc}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sweep-primary w-full px-6 py-3 text-sm sm:w-auto"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sweep-outline w-full px-6 py-3 text-sm sm:w-auto"
              >
                <Github className="h-4 w-4" />
                <span>View Source</span>
              </a>
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0d12] lg:aspect-auto lg:min-h-[340px]">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </header>

      {/* Main 2-Column Case Study Body */}
      <div className="mt-12 grid items-start gap-10 lg:grid-cols-[210px_1fr]">
        <CaseStudyNav sections={sectionAnchors} />

        <div className="space-y-12">
          {/* Overview */}
          <section id="overview" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
              Overview
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-zinc-300 sm:text-base sm:leading-7">
              {project.fullOverview}
            </p>
          </section>

          {/* The Challenge */}
          <section
            id="challenge"
            className="scroll-mt-24 border-t border-neutral-200 pt-10 dark:border-white/[0.08]"
          >
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
              The Challenge
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-zinc-300 sm:text-base sm:leading-7">
              {project.problemSolved}
            </p>
          </section>

          {/* Key Features */}
          <section
            id="features"
            className="scroll-mt-24 border-t border-neutral-200 pt-10 dark:border-white/[0.08]"
          >
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
              Key Features
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2">
              {project.keyFeatures.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-white/[0.08] dark:bg-[#0f1015]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5C8D12] dark:text-[#9CE231]" />
                  <span className="text-sm leading-relaxed text-neutral-700 dark:text-zinc-200">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* More Projects (Edge-to-Edge Images) */}
          <section
            id="more-projects"
            className="scroll-mt-24 border-t border-neutral-200 pt-10 dark:border-white/[0.08]"
          >
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
              More Projects
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((other) => (
                <Link
                  key={other.slug}
                  href={`/projects/${other.slug}`}
                  className="dev-card group overflow-hidden rounded-2xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-b-xl bg-[#0b0d12]">
                    <Image
                      src={other.image}
                      alt={other.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 p-4">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-[#0A0A0A] dark:text-white">
                        {other.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-neutral-500 dark:text-zinc-400">
                        {other.filterGroup}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9CE231]" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
