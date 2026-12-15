import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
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

  const pageUrl = `${SITE_URL}/projects/${project.slug}`;

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDesc,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'article',
      url: pageUrl,
      title: `${project.title} — Case Study | Mehtab Hussain`,
      description: project.shortDesc,
      images: project.image ? [{ url: project.image, alt: project.title }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Case Study | Mehtab Hussain`,
      description: project.shortDesc,
      images: project.image ? [project.image] : [],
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

  const statusLabel = project.status || 'Completed';
  const isInProgress = statusLabel.toLowerCase() === 'in progress';
  const overviewParagraphs = Array.isArray(project.fullOverview)
    ? project.fullOverview
    : [project.fullOverview];
  const challengeParagraphs = Array.isArray(project.problemSolved)
    ? project.problemSolved
    : [project.problemSolved];
  const navSections = project.architectureNotes
    ? [
        ...sectionAnchors.slice(0, 3),
        { id: 'architecture', label: 'Architecture' },
        sectionAnchors[3],
      ]
    : sectionAnchors;

  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: project.title,
        description: overviewParagraphs.join(' '),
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
    <div className="text-white">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-4 sm:px-6 lg:px-8 lg:pt-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
        />

        <div className="grid items-start gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
          {/* Left Sticky Case Study Index */}
          <CaseStudyNav sections={navSections} />

          {/* Right Column: Editorial Project Case Study */}
          <div className="min-w-0 space-y-8 pt-1 sm:space-y-12 lg:pt-2">
            {/* Top Breadcrumb */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 transition-colors hover:text-[#9CE231] sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Projects</span>
              </Link>

              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400">
                <span>{project.filterGroup}</span>
                <span className="text-zinc-700">·</span>
                <span className="inline-flex items-center gap-1.5 text-zinc-200">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isInProgress ? 'bg-amber-400' : 'bg-[#9CE231]'
                    }`}
                  />
                  {statusLabel}
                </span>
              </div>
            </div>

            {/* Project Header */}
            <header>
              <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-[#9CE231] sm:text-xs">
                {project.category}
              </p>

              <h1 className="mt-2 font-display text-2xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base sm:leading-7">
                {project.shortDesc}
              </p>

              <p className="mt-4 text-xs font-medium text-zinc-400">
                {project.techStack.join(' · ')}
              </p>

              {project.liveUrl && (
                <div className="mt-6">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-sweep-primary group px-6 py-3 text-xs uppercase tracking-wider sm:text-sm"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              )}

              <div className="relative mt-7 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11100f]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-contain p-1.5"
                />
              </div>
            </header>

            <section id="overview" className="scroll-mt-24 border-t border-white/[0.08] pt-10">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                Overview
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base sm:leading-7">
                {overviewParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section
              id="challenge"
              className="scroll-mt-24 border-t border-white/[0.08] pt-10"
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                The Challenge
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-base sm:leading-7">
                {challengeParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section
              id="features"
              className="scroll-mt-24 border-t border-white/[0.08] pt-10"
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                Key Features
              </h2>
              <ul className="mt-5 space-y-3">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9CE231]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.architectureNotes && (
              <section
                id="architecture"
                className="scroll-mt-24 border-t border-white/[0.08] pt-10"
              >
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  How It&apos;s Built
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base sm:leading-7">
                  {project.architectureNotes}
                </p>
              </section>
            )}

            {/* More Projects */}
            <section
              id="more-projects"
              className="scroll-mt-24 border-t border-white/[0.08] pt-10"
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                More Projects
              </h2>
              <div className="mt-6 space-y-3 sm:space-y-2">
                {otherProjects.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/projects/${other.slug}`}
                    className="group grid gap-3 rounded-2xl bg-[#1e1c1a]/50 p-3.5 transition-colors duration-200 hover:bg-white/[0.04] sm:grid-cols-[128px_1fr] sm:items-center sm:gap-4 sm:bg-transparent sm:p-3"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#11100f] sm:aspect-[16/10]">
                      <Image
                        src={other.image}
                        alt={other.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 128px"
                        className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex min-w-0 items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-display text-base font-bold text-white transition-colors group-hover:text-[#9CE231]">
                          {other.title}
                        </h3>
                        <p className="mt-0.5 truncate text-xs text-zinc-400">
                          {other.category}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#9CE231] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
