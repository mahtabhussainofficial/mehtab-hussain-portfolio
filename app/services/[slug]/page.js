import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import CaseStudyNav from '@/components/CaseStudyNav';
import SectionLink from '@/components/SectionLink';
import ServiceFaqs from '@/components/ServiceFaqs';
import ServicePatternCard from '@/components/ServicePatternCard';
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

  const pageUrl = `${SITE_URL}/services/${service.slug}`;
  const seoTitle = service.seoTitle || service.title;
  const fullTitle = `${seoTitle} in Lahore | ${profileData.name}`;
  const description = service.metaDescription || service.shortDesc;

  return {
    title: `${seoTitle} in Lahore`,
    description,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: 'website',
      url: pageUrl,
      title: fullTitle,
      description,
      images: service.image
        ? [{ url: service.image, alt: `${service.title} — ${profileData.name}` }]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: service.image ? [service.image] : [],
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

  const serviceNavSections = [
    { id: 'overview', label: 'Overview' },
    { id: 'included', label: "What's Included" },
    ...(service.processSteps?.length ? [{ id: 'how-i-work', label: 'How I Work' }] : []),
    ...(relatedBuilds.length ? [{ id: 'proof', label: 'Related Projects' }] : []),
    ...(service.faqs?.length ? [{ id: 'faqs', label: 'FAQs' }] : []),
  ];

  return (
    <div className="text-white">
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-4 sm:px-6 lg:px-8 lg:pt-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
        />

        <div className="grid items-start gap-10 lg:grid-cols-[220px_1fr] lg:gap-12">
          {/* Left Sticky Service Index */}
          <CaseStudyNav sections={serviceNavSections} />

          {/* Right Editorial Service Details */}
          <div className="min-w-0 space-y-8 pt-1 sm:space-y-12 lg:pt-2">
            {/* Top Breadcrumb */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="space-y-1.5">
                <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-400">
                  <Link href="/" className="transition-colors hover:text-[#9CE231]">
                    Home
                  </Link>
                  <span aria-hidden="true">/</span>
                  <SectionLink sectionId="services" className="transition-colors hover:text-[#9CE231]">
                    Services
                  </SectionLink>
                  <span aria-hidden="true">/</span>
                  <span className="text-zinc-200">{service.title}</span>
                </nav>
                <SectionLink
                  sectionId="services"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 transition-colors hover:text-[#9CE231] sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Services</span>
                </SectionLink>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9CE231]">
                <Clock className="h-3.5 w-3.5" />
                <span>Delivery: {service.timeline}</span>
              </span>
            </div>

            {/* Service Header (Refined Poppins Typography) */}
            <header id="overview" className="scroll-mt-24">
              <p className="truncate text-[11px] font-semibold uppercase tracking-wider text-[#9CE231] sm:text-xs">
                {service.audience || 'Service Offering'}
              </p>

              <h1 className="mt-2 font-display text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl">
                {service.title}
              </h1>

              {service.clientIntro && (
                <p className="mt-4 text-sm font-medium leading-7 text-zinc-200 sm:text-base">
                  {service.clientIntro}
                </p>
              )}

              <p className="mt-3 text-sm leading-7 text-zinc-400 sm:text-base">
                {service.fullDesc}
              </p>

              <p className="mt-4 text-xs font-medium text-zinc-400">
                {service.techUsed.join(' · ')}
              </p>

              <div className="mt-6">
                <SectionLink
                  sectionId="contact"
                  className="btn-sweep-primary group px-6 py-3 text-xs uppercase tracking-wider sm:text-sm"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </SectionLink>
              </div>
            </header>

            {/* What's Included */}
            <section
              id="included"
              className="scroll-mt-24 border-t border-white/[0.08] pt-10"
            >
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                What&apos;s Included
              </h2>
              <ul className="mt-5 space-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#9CE231]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* How I Work (4 Steps) */}
            {service.processSteps?.length > 0 && (
              <section
                id="how-i-work"
                className="scroll-mt-24 border-t border-white/[0.08] pt-10"
              >
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  How I Work
                </h2>
                <div className="mt-6 divide-y divide-white/[0.08]">
                  {service.processSteps.map((phase) => (
                    <div
                      key={phase.step}
                      className="grid gap-2 py-4 first:pt-0 last:pb-0 sm:grid-cols-[180px_1fr] sm:gap-4"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xs font-bold text-[#9CE231]">
                          {phase.step}
                        </span>
                        <h3 className="text-sm font-bold text-white">
                          {phase.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-zinc-400">
                        {phase.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Related Projects */}
            {relatedBuilds.length > 0 && (
              <section
                id="proof"
                className="scroll-mt-24 border-t border-white/[0.08] pt-10"
              >
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  Related Projects
                </h2>
                <div className="mt-6 space-y-3 sm:space-y-2">
                  {relatedBuilds.map((proj) => (
                    <Link
                      key={proj.slug}
                      href={`/projects/${proj.slug}`}
                      className="group grid gap-3 rounded-2xl bg-[#1e1c1a]/50 p-3.5 transition-colors duration-200 hover:bg-white/[0.04] sm:grid-cols-[128px_1fr] sm:items-center sm:gap-4 sm:bg-transparent sm:p-3"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#11100f] sm:aspect-[16/10]">
                        <Image
                          src={proj.image}
                          alt={`${proj.title} — ${proj.category}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 800px"
                          className="object-contain p-1 transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex min-w-0 items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-display text-base font-bold text-white transition-colors group-hover:text-[#9CE231]">
                            {proj.title}
                          </h3>
                          <p className="mt-0.5 truncate text-xs text-zinc-400">
                            {proj.category}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#9CE231] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Common Questions (Hover-Reveal) */}
            {service.faqs?.length > 0 && (
              <section
                id="faqs"
                className="scroll-mt-24 border-t border-white/[0.08] pt-10"
              >
                <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                  Common Questions
                </h2>
                <ServiceFaqs faqs={service.faqs} />
              </section>
            )}

            {/* Other Services — Matching Pattern Cards */}
            <section className="border-t border-white/[0.08] pt-10">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                Other Services
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {otherServices.map((other) => (
                  <ServicePatternCard
                    key={other.slug}
                    service={other}
                    compact
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
