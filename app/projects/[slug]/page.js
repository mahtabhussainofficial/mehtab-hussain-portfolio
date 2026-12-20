import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import CaseStudyNav from '@/components/CaseStudyNav';
import SectionLink from '@/components/SectionLink';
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
  const seoTitle = project.seoTitle || project.title;
  const fullTitle = `${seoTitle} — Case Study | ${profileData.name}`;
  const description = project.metaDescription || project.shortDesc;

  return {
    title: `${seoTitle} — Case Study`,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'article',
      url: pageUrl,
      title: fullTitle,
      description,
      images: project.image
        ? [{ url: project.image, alt: `${project.title} — ${project.category}` }]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: project.image ? [project.image] : [],
    },
  };
}

const sectionAnchors = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem Solved' },
  { id: 'built', label: 'What I Built' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'related-projects', label: 'Related Projects' },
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
    .slice(0, 2);

  const statusLabel = project.status || 'Completed';
  const isInProgress = statusLabel.toLowerCase() === 'in progress';
  const overviewParagraphs = Array.isArray(project.fullOverview)
    ? project.fullOverview
    : [project.fullOverview];
  const challengeParagraphs = Array.isArray(project.problemSolved)
    ? project.problemSolved
    : [project.problemSolved];
  const navSections = sectionAnchors;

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
    <div className="text-[var(--fg)]">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-6 sm:pt-28 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
        />

        <div className="grid items-start gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
          {/* Left Sticky Case Study Index */}
          <CaseStudyNav sections={navSections} />

          {/* Right Column: Editorial Project Case Study */}
          <div className="min-w-0 space-y-8 sm:space-y-12">
            {/* Top Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
              <SectionLink
                sectionId="projects"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-xs text-[var(--fg2)] transition-colors hover:text-[var(--accent)] sm:text-sm"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span>Back to Projects</span>
              </SectionLink>

              <div className="flex shrink-0 items-center gap-2 whitespace-nowrap font-mono text-xs text-[var(--fg3)]">
                <span className="hidden sm:inline">{project.filterGroup}</span>
                <span className="hidden text-[var(--line2)] sm:inline">·</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--fg2)]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isInProgress ? 'bg-[var(--accent)]' : 'bg-[var(--leaf)]'
                    }`}
                  />
                  {statusLabel}
                </span>
              </div>
            </div>

            {/* Project Header */}
            <header>
              <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 font-mono text-xs text-[var(--fg3)]">
                <Link href="/" className="transition-colors hover:text-[var(--accent)]">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <SectionLink sectionId="projects" className="transition-colors hover:text-[var(--accent)]">
                  Projects
                </SectionLink>
                <span aria-hidden="true">/</span>
                <span className="text-[var(--fg2)]">{project.title}</span>
              </nav>
              <p className="truncate font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)] sm:text-xs">
                {project.category}
              </p>

              <h1 className="mt-2 font-sans text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[var(--fg)] sm:text-4xl lg:text-5xl">
                {project.title}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-[var(--fg2)] sm:text-base sm:leading-7">
                {project.shortDesc}
              </p>

              <p className="mt-4 font-mono text-xs text-[var(--fg3)]">
                {project.techStack.join(' · ')}
              </p>

              {project.liveUrl && (
                <div className="mt-6">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-btn amber"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              )}

              <div className="mt-7 overflow-hidden rounded-2xl border border-[var(--line2)] bg-[var(--card)] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.6)]">
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.category}`}
                  width={1200}
                  height={750}
                  priority
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="block h-auto w-full"
                />
              </div>
            </header>

            <section id="overview" className="scroll-mt-28 border-t border-[var(--line)] pt-10">
              <h2 className="font-sans text-2xl font-medium tracking-[-0.02em] text-[var(--fg)]">
                Overview
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--fg2)] sm:text-base sm:leading-7">
                {overviewParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section
              id="problem"
              className="scroll-mt-28 border-t border-[var(--line)] pt-10"
            >
              <h2 className="font-sans text-2xl font-medium tracking-[-0.02em] text-[var(--fg)]">
                The Problem It{' '}
                <span className="font-serif italic font-normal text-[var(--accent)]">Solves</span>
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[var(--fg2)] sm:text-base sm:leading-7">
                {challengeParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>

            <section
              id="built"
              className="scroll-mt-28 border-t border-[var(--line)] pt-10"
            >
              <h2 className="font-sans text-2xl font-medium tracking-[-0.02em] text-[var(--fg)]">
                What I{' '}
                <span className="font-serif italic font-normal text-[var(--accent)]">Built</span>
              </h2>
              <ul className="mt-5 space-y-3">
                {project.keyFeatures.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[var(--fg2)] sm:text-base"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              id="tech-stack"
              className="scroll-mt-28 border-t border-[var(--line)] pt-10"
            >
              <h2 className="font-sans text-2xl font-medium tracking-[-0.02em] text-[var(--fg)]">
                Tech Stack
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-[var(--line2)] bg-[var(--card)] px-3.5 py-2 font-mono text-xs text-[var(--fg2)] sm:text-sm"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line2)] bg-[var(--card)] p-5 sm:p-6">
                <p className="text-sm font-medium text-[var(--fg)] sm:text-base">
                  Want to discuss a similar system?
                </p>
                <SectionLink
                  sectionId="contact"
                  className="hero-btn amber shrink-0"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight className="h-4 w-4" />
                </SectionLink>
              </div>
            </section>

            {/* Related Projects */}
            <section
              id="related-projects"
              className="scroll-mt-28 border-t border-[var(--line)] pt-10"
            >
              <h2 className="font-sans text-2xl font-medium tracking-[-0.02em] text-[var(--fg)]">
                Related{' '}
                <span className="font-serif italic font-normal text-[var(--accent)]">Projects</span>
              </h2>
              <div className="mt-6 space-y-3 sm:space-y-2">
                {otherProjects.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/projects/${other.slug}`}
                    className="group grid gap-3 rounded-2xl border border-transparent bg-[var(--card)]/50 p-3.5 transition-colors duration-200 hover:border-[var(--line2)] hover:bg-[var(--card)] sm:grid-cols-[128px_1fr] sm:items-center sm:gap-4 sm:bg-transparent sm:p-3"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg2)]">
                      <Image
                        src={other.image}
                        alt={`${other.title} — ${other.category}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 800px"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex min-w-0 items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-sans text-base font-medium text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                          {other.title}
                        </h3>
                        <p className="mt-0.5 truncate font-mono text-xs text-[var(--fg3)]">
                          {other.category}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
