import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ContactSection from '@/components/ContactSection';
import CredentialsShowcase from '@/components/CredentialsShowcase';
import ExperienceList from '@/components/ExperienceList';
import HeroActionCards from '@/components/HeroActionCards';
import ProfileCard from '@/components/ProfileCard';
import ScrollReveal from '@/components/ScrollReveal';
import ServicePatternCard from '@/components/ServicePatternCard';
import SkillsShowcase from '@/components/SkillsShowcase';
import {
  SITE_URL,
  aboutData,
  profileData,
  projectsData,
  servicesData,
} from '@/data/portfolioData';

const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Mehtab Hussain',
      alternateName: ['Mahtab Hussain', 'Mahtab Buttar'],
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
      name: 'Mehtab Hussain — Full-Stack Web Developer in Lahore',
      url: SITE_URL,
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
            <section id="home" className="scroll-mt-24 space-y-10 lg:space-y-0">
              <div className="pt-1 lg:min-h-[calc(100vh-5rem)] lg:pt-2">
                <h1 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="sr-only">Mehtab Hussain — </span>
                  <span className="block text-white">Full-Stack </span>
                  <span className="block text-[#9CE231]">Developer</span>
                </h1>

                <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400 sm:text-[17px] sm:leading-7">
                  I&apos;m Mehtab Hussain, a Full-Stack Web Developer based in
                  Lahore, Pakistan. I build scalable web apps and REST APIs with
                  Next.js, React, FastAPI, and PostgreSQL — currently available
                  for freelance projects.
                </p>

                {/* 3 Bold White Stats — Centered 3-Col Row on Mobile, Sawad Scale on Desktop */}
                <div className="mt-10 grid grid-cols-3 gap-3 text-center sm:mt-12 sm:flex sm:flex-wrap sm:gap-14 sm:text-left">
                  <div>
                    <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-[3.75rem]">
                      06+
                    </p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 sm:mt-2 sm:text-xs">
                      Shipped
                      <br />
                      Projects
                    </p>
                  </div>

                  <div>
                    <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-[3.75rem]">
                      03
                    </p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 sm:mt-2 sm:text-xs">
                      Verified
                      <br />
                      Certifications
                    </p>
                  </div>

                  <div>
                    <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-[3.75rem]">
                      UTC+5
                    </p>
                    <p className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400 sm:mt-2 sm:text-xs">
                      Working
                      <br />
                      Worldwide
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
                        sizes="(max-width: 640px) 100vw, 176px"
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
                      </div>

                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-[#9CE231] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
            </ScrollReveal>

            {/* 3. Work Experience — Interactive Hover-Reveal Rows (No Education/Certs) */}
            <ScrollReveal>
              <section id="experience" className="scroll-mt-24">
                <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="block text-white">Work </span>
                  <span className="block text-[#9CE231]">Experience</span>
                </h2>

                <ExperienceList />
              </section>
            </ScrollReveal>

            {/* 4. Services (6 Distinct Sawad Pattern Cards) */}
            <ScrollReveal>
              <section id="services" className="scroll-mt-24">
                <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="block text-white">Services </span>
                  <span className="block text-[#9CE231]">&amp; Scope</span>
                </h2>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {servicesData.map((service) => (
                    <ServicePatternCard key={service.slug} service={service} />
                  ))}
                </div>
              </section>
            </ScrollReveal>

            {/* 5. About Me (Overview -> Education & Certifications -> Skills) */}
            <ScrollReveal>
              <section id="about" className="scroll-mt-24">
                <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="block text-white">About </span>
                  <span className="block text-[#9CE231]">Me</span>
                </h2>

                {/* Overview — Crisp & Scannable */}
                <div className="mt-8 border-l-2 border-[#9CE231] pl-4">
                  <p className="text-sm leading-relaxed text-zinc-300 sm:text-base sm:leading-7">
                    {aboutData.bioParagraphs[0]}{' '}
                    Also known online as Mahtab Hussain / Mahtab Buttar.
                  </p>
                </div>

                {/* Interactive Education & Certifications */}
                <CredentialsShowcase />

                {/* Interactive Skills Showcase */}
                <SkillsShowcase />
              </section>
            </ScrollReveal>

            {/* 6. Let's Work Together — Direct Working Form */}
            <ScrollReveal>
              <section id="contact" className="scroll-mt-24">
                <h2 className="font-display text-5xl font-bold uppercase leading-[0.95] tracking-[-0.02em] sm:text-6xl lg:text-[5rem] xl:text-[5.5rem]">
                  <span className="block text-white">Let&apos;s Work </span>
                  <span className="block text-[#9CE231]">Together</span>
                </h2>

                <p className="mt-4 mb-8 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                  Have a web product, API, or automation project in mind? Send your
                  details below and I&apos;ll get back to you promptly.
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
