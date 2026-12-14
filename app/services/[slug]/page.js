import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Users,
} from 'lucide-react';
import { SITE_URL, profileData, projectsData, servicesData } from '@/data/portfolioData';

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicesData.find((item) => item.slug === slug);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: service.title,
    description: service.shortDesc,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Mehtab Hussain`,
      description: service.shortDesc,
      images: service.image ? [{ url: service.image, alt: service.title }] : [],
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug) || null;

  if (!service) {
    notFound();
  }

  const relatedBuilds = (service.relatedProjects || [])
    .map((projSlug) => projectsData.find((p) => p.slug === projSlug))
    .filter(Boolean);

  const otherServices = servicesData
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.title,
        description: service.fullDesc,
        url: `${SITE_URL}/services/${service.slug}`,
        image: `${SITE_URL}${service.image}`,
        provider: { '@type': 'Person', name: profileData.name, url: SITE_URL },
        areaServed: 'Worldwide',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${SITE_URL}/#services`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.title,
            item: `${SITE_URL}/services/${service.slug}`,
          },
        ],
      },
      ...(service.faqs?.length
        ? [
            {
              '@type': 'FAQPage',
              mainEntity: service.faqs.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: item.a,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Top Navigation Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-5 dark:border-white/[0.08]">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-[#9CE231] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>All Services</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2.5">
          {service.audience && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300">
              <Users className="h-3.5 w-3.5 text-[#5C8D12] dark:text-[#9CE231]" />
              <span>{service.audience}</span>
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5C8D12]/25 bg-[#9CE231]/15 px-3.5 py-1 text-xs font-semibold text-[#456E09] dark:border-[#9CE231]/25 dark:bg-[#9CE231]/10 dark:text-[#9CE231]">
            <Clock className="h-3.5 w-3.5" />
            <span>Delivery: {service.timeline}</span>
          </span>
        </div>
      </div>

      {/* Distinct Service Landing Hero (Image First + Clear Offer) */}
      <section className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
            Service Offering
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#0A0A0A] dark:text-white sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
            {service.fullDesc}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {service.techUsed.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/#contact"
              className="btn-sweep-primary group w-full px-7 py-3 text-sm sm:w-auto"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href="#proof"
              className="btn-sweep-outline w-full px-6 py-3 text-sm sm:w-auto"
            >
              <span>See Live Proof</span>
            </a>
          </div>
        </div>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-neutral-200 bg-[#0b0d12] shadow-lg dark:border-white/[0.08]">
          <Image
            src={service.image}
            alt={service.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* Problems This Solves */}
      {service.problemsSolved?.length > 0 && (
        <section className="mt-16 border-t border-neutral-200 pt-12 dark:border-white/[0.08]">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
            Why It Matters
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-3xl">
            Problems Solved
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {service.problemsSolved.map((problem, idx) => (
              <div
                key={problem}
                className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0f1015]"
              >
                <span className="font-mono text-xs font-bold text-[#5C8D12] dark:text-[#9CE231]">
                  0{idx + 1}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700 dark:text-zinc-300">
                  {problem}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4-Step Delivery Process */}
      {service.processSteps?.length > 0 && (
        <section className="mt-14 border-t border-neutral-200 pt-12 dark:border-white/[0.08]">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
            Execution Pattern
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-3xl">
            How It&apos;s Built &amp; Delivered
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((phase) => (
              <div
                key={phase.step}
                className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0f1015]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#9CE231]/20 font-mono text-xs font-bold text-[#456E09] dark:text-[#9CE231]">
                  {phase.step}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Deliverables Checklist */}
      <section className="mt-14 border-t border-neutral-200 pt-12 dark:border-white/[0.08]">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-3xl">
          What You Receive
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {service.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-5 text-sm leading-relaxed text-neutral-700 dark:border-white/[0.08] dark:bg-[#0f1015] dark:text-zinc-200"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5C8D12] dark:text-[#9CE231]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Proof in Production (Related Projects) */}
      {relatedBuilds.length > 0 && (
        <section id="proof" className="mt-14 scroll-mt-24 border-t border-neutral-200 pt-12 dark:border-white/[0.08]">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#456E09] dark:text-[#9CE231]">
            Live Proof
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-3xl">
            Projects Built Under This Service
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {relatedBuilds.map((proj) => (
              <Link
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="dev-card group overflow-hidden rounded-2xl"
              >
                <div className="relative aspect-[2/1] w-full overflow-hidden rounded-b-xl bg-[#0b0d12]">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#456E09] dark:text-[#9CE231]">
                      {proj.category}
                    </p>
                    <h3 className="mt-1 truncate font-display text-lg font-bold text-[#0A0A0A] dark:text-white">
                      {proj.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-neutral-600 dark:text-zinc-400">
                      {proj.shortDesc}
                    </p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9CE231]" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Common Questions (AEO) */}
      {service.faqs?.length > 0 && (
        <section className="mt-14 border-t border-neutral-200 pt-12 dark:border-white/[0.08]">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Common Questions
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {service.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0f1015]"
              >
                <h3 className="text-sm font-bold text-[#0A0A0A] dark:text-white sm:text-base">
                  {faq.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Explore Other Services */}
      <div className="mt-14 border-t border-neutral-200 pt-10 dark:border-white/[0.08]">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
          Other Services
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {otherServices.map((other) => (
            <Link
              key={other.slug}
              href={`/services/${other.slug}`}
              className="dev-card group overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-b-xl bg-[#0b0d12]">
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
                    {other.timeline}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#9CE231]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
