import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ContactSection from '@/components/ContactSection';
import AnimatedCounter from '@/components/AnimatedCounter';
import CredentialsShowcase from '@/components/CredentialsShowcase';
import ExperienceList from '@/components/ExperienceList';
import HeroActionCards from '@/components/HeroActionCards';
import ProfileCard from '@/components/ProfileCard';
import ScrollReveal from '@/components/ScrollReveal';
import SectionLink from '@/components/SectionLink';
import ServicePatternCard from '@/components/ServicePatternCard';
import SkillsShowcase from '@/components/SkillsShowcase';
import ServiceFaqs from '@/components/ServiceFaqs';
import {
  SITE_URL,
  aboutData,
  homeFaqs,
  profileData,
  projectsData,
  servicesData,
  workflowSteps,
} from '@/data/portfolioData';

const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Mahtab Hussain',
      alternateName: ['Mehtab Hussain', 'Mahtab Buttar', 'Mehtab Buttar'],
      jobTitle: 'Full-Stack Web Developer',
      url: SITE_URL,
      image: `${SITE_URL}${profileData.avatar}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lahore',
        addressCountry: 'PK',
      },
      sameAs: [profileData.github, profileData.linkedin],
      knowsAbout: ['Python', 'FastAPI', 'Next.js', 'React', 'PostgreSQL'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Mahtab Hussain — Full-Stack Web Developer in Lahore',
      url: SITE_URL,
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: homeFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <div className="text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-4 sm:px-6 lg:px-8 lg:pt-6">
        <div className="grid items-start gap-12 lg:grid-cols-[340px_1fr] lg:gap-14">
          {/* LEFT COLUMN: Sticky Interactive White Profile Card */}
          <ProfileCard />

          {/* RIGHT COLUMN: Clean Editorial Flow */}
          <div className="min-w-0 space-y-20">
            {/* 1. Hero Section — Top-Aligned Sawad Proportions Above Fold */}
            <section id="home" className="scroll-mt-24 space-y-10">
              <div className="pt-1 lg:pt-2">
                <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="sr-only">Mahtab Hussain — </span>
                  <span className="block text-white">Full-Stack </span>
                  <span className="block text-[#9CE231]">Developer</span>
                </h1>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-[17px] sm:leading-7">
                  Full-Stack Web Developer based in Lahore, Pakistan. I build
                  reliable, end-to-end web products using Next.js, React,
                  FastAPI, and PostgreSQL.
                </p>

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                  <SectionLink
                    sectionId="projects"
                    className="btn-sweep-primary w-full whitespace-nowrap px-5 py-3 text-xs uppercase tracking-wider sm:w-auto sm:px-6 sm:text-sm"
                  >
                    <span>View my work</span>
                  </SectionLink>
                  <SectionLink
                    sectionId="contact"
                    className="btn-sweep-outline w-full whitespace-nowrap px-5 py-3 text-xs uppercase tracking-wider sm:w-auto sm:px-6 sm:text-sm"
                  >
                    <span>Hire me for a project</span>
                  </SectionLink>
                </div>

                {/* 3 Bold White Stats — Aligned with Left Profile Card */}
                <div className="mt-7 grid grid-cols-3 gap-3 text-center sm:mt-8 sm:flex sm:flex-wrap sm:gap-14 sm:text-left">
                  <div>
                    <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-[3.75rem]">
                      <AnimatedCounter target={projectsData.length} />
                    </p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 sm:mt-2 sm:text-xs">
                      Shipped
                      <br />
                      Projects
                    </p>
                  </div>

                  <div>
                    <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-[3.75rem]">
                      <AnimatedCounter target={aboutData.certifications.length} />
                    </p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 sm:mt-2 sm:text-xs">
                      Verified
                      <br />
                      Certifications
                    </p>
                  </div>

                  <div>
                    <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-[3.75rem]">
                      <AnimatedCounter target={5} padZero={0} prefix="UTC+" />
                    </p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 sm:mt-2 sm:text-xs">
                      Lahore, Pakistan
                    </p>
                  </div>
                </div>
              </div>

              {/* Dual Action Cards — Reveal on Scroll */}
              <HeroActionCards />
            </section>

            {/* 2. Recent Projects — Exact Clean Sawad Row Style */}
            <ScrollReveal>
              <section id="projects" className="scroll-mt-24">
              <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                <span className="block text-white">Recent </span>
                <span className="block text-[#9CE231]">Projects</span>
              </h2>

              <div className="mt-8 space-y-4 sm:space-y-2">
                {projectsData.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group grid gap-3.5 rounded-2xl border border-white/[0.06] bg-[#1e1c1a]/50 p-3.5 transition-colors duration-200 hover:bg-white/[0.04] sm:grid-cols-[176px_1fr] sm:items-center sm:gap-6 sm:border-transparent sm:bg-transparent sm:p-4"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#11100f] sm:aspect-[16/10]">
                      <Image
                        src={project.image}
                        alt={`${project.title} — ${project.category}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 800px"
                        className="object-contain p-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex min-w-0 items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#9CE231] sm:text-xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 truncate text-xs text-zinc-400 sm:text-sm">
                          {project.category}
                        </p>
                        {project.benefitLine && (
                          <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                            {project.benefitLine}
                          </p>
                        )}
                      </div>

                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#9CE231] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
            </ScrollReveal>

            {/* 3. Services (6 Distinct Sawad Pattern Cards) */}
            <ScrollReveal>
              <section id="services" className="scroll-mt-24">
                <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="block text-white">Services </span>
                  <span className="block text-[#9CE231]">&amp; Scope</span>
                </h2>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {servicesData.map((service, index) => (
                    <ServicePatternCard key={service.slug} service={service} index={index} />
                  ))}
                </div>
              </section>
            </ScrollReveal>

            {/* 4. About Me (Overview -> Education & Certifications -> Skills) */}
            <ScrollReveal>
              <section id="about" className="scroll-mt-24">
                <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="block text-white">About </span>
                  <span className="block text-[#9CE231]">Me</span>
                </h2>

                {/* Overview — Crisp & Scannable */}
                <div className="mt-8 border-l-2 border-[#9CE231] pl-4">
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base sm:leading-7">
                    {aboutData.bioParagraphs[0]}
                  </p>
                </div>

                {/* Interactive Education & Certifications */}
                <CredentialsShowcase />

                {/* Interactive Skills Showcase */}
                <SkillsShowcase />
              </section>
            </ScrollReveal>

            {/* 5. Work Experience — Interactive Hover-Reveal Rows (No Education/Certs) */}
            <ScrollReveal>
              <section id="experience" className="scroll-mt-24">
                <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="block text-white">Work </span>
                  <span className="block text-[#9CE231]">Experience</span>
                </h2>

                <ExperienceList />
              </section>
            </ScrollReveal>

            {/* 6. How I work with clients + FAQ */}
            <ScrollReveal>
              <section id="process" className="scroll-mt-24">
                <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="block text-white">How I Work </span>
                  <span className="block text-[#9CE231]">With Clients</span>
                </h2>

                <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {workflowSteps.map((phase) => (
                    <div
                      key={phase.step}
                      className="group overflow-hidden px-2 py-5 transition-colors duration-300 hover:bg-white/[0.03] sm:px-3"
                    >
                      <div className="grid gap-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 sm:grid-cols-[180px_1fr] sm:gap-4">
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-xs font-bold text-[#9CE231]">
                            {phase.step}
                          </span>
                          <h3 className="font-display text-base font-bold text-white transition-colors group-hover:text-[#9CE231]">
                            {phase.title}
                          </h3>
                        </div>
                        <p className="text-sm leading-relaxed text-zinc-400">
                          {phase.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                    Frequently Asked Questions
                  </h3>
                  <ServiceFaqs faqs={homeFaqs} />
                </div>
              </section>
            </ScrollReveal>

            {/* 7. Let's build your project — Direct Working Form */}
            <ScrollReveal>
              <section id="contact" className="scroll-mt-24">
                <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="block text-white">Let&apos;s build </span>
                  <span className="block text-[#9CE231]">your project</span>
                </h2>

                {/* TODO: Confirm 24 hours response time */}
                <p className="mt-4 mb-8 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Tell me what you need and I&apos;ll reply within 24 hours.
                </p>

                <ContactSection embedded />
              </section>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
