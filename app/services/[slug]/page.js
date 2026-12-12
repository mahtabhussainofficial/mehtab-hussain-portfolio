import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getServiceBySlug, servicesData } from '@/data/portfolioData';

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  return {
    title: `${service.title} — Mehtab Hussain`,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const serviceIndex = servicesData.findIndex((s) => s.slug === slug);
  const service = serviceIndex >= 0 ? servicesData[serviceIndex] : null;

  if (!service) {
    notFound();
  }

  const serviceNumber = String(serviceIndex + 1).padStart(2, '0');

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4 dark:border-white/[0.08] sm:pb-6">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-[#9CE231] sm:text-sm"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Services</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231] sm:text-xs">
            {serviceNumber} · SERVICE SCOPE
          </span>
          <span className="h-2 w-2 rounded-full bg-[#9CE231]" />
        </div>
      </div>

      {/* Hero Header */}
      <header className="mt-8 max-w-3xl">
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0A0A0A] dark:text-white sm:text-4xl lg:text-5xl">
          {service.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
          {service.fullDesc}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {service.techUsed.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/#contact"
            className="btn-sweep-primary group px-7 py-3 text-sm"
          >
            <span>Discuss this service</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </header>

      {/* 4-Column Metadata Strip */}
      <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-white/[0.08] dark:bg-white/[0.02] sm:grid-cols-4 sm:gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Service ID
          </p>
          <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
            #{serviceNumber}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Estimated Timeline
          </p>
          <p className="mt-1 text-sm font-bold text-[#5C8D12] dark:text-[#9CE231]">
            {service.timeline}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Engagement Model
          </p>
          <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
            Freelance / Contract
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
            Availability
          </p>
          <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
            Open Now
          </p>
        </div>
      </div>

      {/* 2-Column Breakdown */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="dev-card rounded-2xl p-7">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-white/[0.06]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231]">
              01 · What You Receive
            </span>
            <span className="h-2 w-2 rounded-full bg-[#9CE231]" />
          </div>
          <h2 className="mt-5 text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Core Deliverables
          </h2>
          <ul className="mt-4 space-y-3">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400"
              >
                <span className="font-bold text-[#5C8D12] dark:text-[#9CE231]">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="dev-card rounded-2xl p-7">
          <div className="flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-white/[0.06]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231]">
              02 · Summary &amp; Stack
            </span>
            <span className="h-2 w-2 rounded-full bg-[#9CE231]" />
          </div>
          <h2 className="mt-5 text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            How It Helps Your Business
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
            {service.shortDesc}
          </p>
          <div className="mt-6 border-t border-neutral-200 pt-5 dark:border-white/[0.06]">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
              Primary Tooling
            </p>
            <div className="flex flex-wrap gap-2">
              {service.techUsed.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 text-xs font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
