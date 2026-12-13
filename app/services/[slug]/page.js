import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { servicesData } from '@/data/portfolioData';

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

  const otherServices = servicesData
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-5 dark:border-white/[0.08]">
        <Link
          href="/#services"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-[#9CE231] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Services</span>
        </Link>

        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#5C8D12] dark:text-[#9CE231]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9CE231]" />
          Service Scope
        </span>
      </div>

      {/* 2-Column Hero Banner */}
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-neutral-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-zinc-300">
            <Clock className="h-3.5 w-3.5 text-[#5C8D12] dark:text-[#9CE231]" />
            <span>Estimated Delivery: {service.timeline}</span>
          </span>

          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0A0A0A] dark:text-white sm:text-5xl">
            {service.title}
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-zinc-400 sm:text-base sm:leading-7">
            {service.fullDesc}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              className="btn-sweep-primary group px-7 py-3.5 text-sm"
            >
              <span>Start This Project</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/#projects"
              className="btn-sweep-outline px-7 py-3.5 text-sm"
            >
              <span>View Related Work</span>
            </Link>
          </div>
        </div>

        {/* Service Visual Frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-neutral-200 bg-[#0b0d12] dark:border-white/[0.08]">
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

      {/* 3-Pillar Engagement Strip */}
      <div className="mt-12 grid gap-4 rounded-2xl border border-neutral-200 bg-white p-6 dark:border-white/[0.08] dark:bg-[#0f1015] sm:grid-cols-3 sm:gap-6">
        <div className="flex items-start gap-3">
          <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#5C8D12] dark:text-[#9CE231]" />
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
              Timeline
            </p>
            <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
              {service.timeline}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#5C8D12] dark:text-[#9CE231]" />
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
              Workflow
            </p>
            <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
              Milestone-Based Delivery
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#5C8D12] dark:text-[#9CE231]" />
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-zinc-500">
              Quality
            </p>
            <p className="mt-1 text-sm font-bold text-[#0A0A0A] dark:text-white">
              Tested &amp; Production Ready
            </p>
          </div>
        </div>
      </div>

      {/* 2-Column Deliverables & Stack */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="dev-card rounded-2xl p-7">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231]">
            What&apos;s Included
          </p>
          <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
            Core Deliverables
          </h2>
          <ul className="mt-5 space-y-3.5">
            {service.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-600 dark:text-zinc-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5C8D12] dark:text-[#9CE231]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="dev-card flex flex-col justify-between rounded-2xl p-7">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#5C8D12] dark:text-[#9CE231]">
              Technical Stack
            </p>
            <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
              Tools &amp; Frameworks
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
              {service.shortDesc}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {service.techUsed.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-neutral-200 bg-neutral-50 px-3.5 py-1.5 font-mono text-xs font-medium text-neutral-800 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-neutral-200 pt-5 dark:border-white/[0.06]">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#5C8D12] transition-colors hover:underline dark:text-[#9CE231]"
            >
              <span>Request a custom quote for {service.title}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Explore Other Services */}
      <div className="mt-14 border-t border-neutral-200 pt-10 dark:border-white/[0.08]">
        <h2 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A] dark:text-white">
          Explore Other Services
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {otherServices.map((other) => (
            <Link
              key={other.slug}
              href={`/services/${other.slug}`}
              className="dev-card group flex items-center justify-between rounded-2xl p-5"
            >
              <div>
                <h3 className="text-sm font-bold text-[#0A0A0A] transition-colors group-hover:text-[#5C8D12] dark:text-white dark:group-hover:text-[#9CE231]">
                  {other.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-neutral-500 dark:text-zinc-400">
                  {other.timeline}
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
