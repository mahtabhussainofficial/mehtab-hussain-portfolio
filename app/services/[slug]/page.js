import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { SITE_URL, profileData, servicesData } from '@/data/portfolioData';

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
  const serviceIndex = servicesData.findIndex((s) => s.slug === slug);
  const service = serviceIndex >= 0 ? servicesData[serviceIndex] : null;

  if (!service) {
    notFound();
  }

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
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-5 dark:border-white/[0.08]">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-[#9CE231] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Services</span>
        </Link>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#5C8D12] dark:border-white/10 dark:bg-white/[0.03] dark:text-[#9CE231]">
          <Clock className="h-3.5 w-3.5" />
          <span>{service.timeline}</span>
        </span>
      </div>

      {/* Hero Banner with Edge-to-Edge Right Image */}
      <header className="mt-8 overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-white/[0.08] dark:bg-[#0f1015]">
        <div className="grid items-stretch lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-between p-6 sm:p-10">
            <div>
              <h1 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl lg:text-[2.75rem]">
                {service.title}
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
                {service.fullDesc}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {service.techUsed.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/#contact"
                className="btn-sweep-primary group w-full px-7 py-3 text-sm sm:w-auto"
              >
                <span>Start This Project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/#projects"
                className="btn-sweep-outline w-full px-6 py-3 text-sm sm:w-auto"
              >
                <span>View Related Work</span>
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0b0d12] lg:aspect-auto lg:min-h-[340px]">
            <Image
              src={service.image}
              alt={service.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </header>

      {/* Deliverables & Scope */}
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Core Deliverables
          </h2>
          <ul className="mt-5 space-y-3.5">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-4 text-sm leading-relaxed text-neutral-700 dark:border-white/[0.08] dark:bg-[#0f1015] dark:text-zinc-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5C8D12] dark:text-[#9CE231]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-7 dark:border-white/[0.08] dark:bg-[#0f1015]">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
              Scope &amp; Approach
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
              {service.shortDesc}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {service.techUsed.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-neutral-200 pt-5 dark:border-white/[0.06]">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#5C8D12] transition-colors hover:underline dark:text-[#9CE231]"
            >
              <span>Request a quote for {service.title}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>

      {/* Common Questions (AEO) */}
      {service.faqs?.length > 0 && (
        <section className="mt-12 border-t border-neutral-200 pt-10 dark:border-white/[0.08]">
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

      {/* Explore Other Services (Edge-to-Edge Images) */}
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
