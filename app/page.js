import ContactSection from '@/components/ContactSection';
import CredentialsShowcase from '@/components/CredentialsShowcase';
import HeroSection from '@/components/HeroSection';
import TechMarquee from '@/components/TechMarquee';
import TimelineSection from '@/components/TimelineSection';
import ProjectsShowcase from '@/components/ProjectsShowcase';
import WhatIBuildSection from '@/components/WhatIBuildSection';
import ProfileCard from '@/components/ProfileCard';
import ScrollReveal from '@/components/ScrollReveal';
import SkillsShowcase from '@/components/SkillsShowcase';
import {
  SITE_URL,
  aboutData,
  profileData,
} from '@/data/portfolioData';

const homeStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Mahtab Hussain',
      alternateName: ['Mehtab Hussain', 'Mahtab Buttar', 'Mehtab Buttar'],
      jobTitle: 'AI Engineer & Full-Stack Developer',
      url: SITE_URL,
      image: `${SITE_URL}${profileData.avatar}`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lahore',
        addressCountry: 'PK',
      },
      sameAs: [profileData.github, profileData.linkedin],
      knowsAbout: ['AI/ML', 'LLMs', 'RAG', 'Python', 'FastAPI', 'Next.js', 'React', 'PostgreSQL'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Mahtab Hussain — AI Engineer & Full-Stack Developer',
      url: SITE_URL,
    },
  ],
};

export default function HomePage() {
  return (
    <div className="text-[var(--text)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />

      {/* Full-Width Hero + Live GitHub Stats Heatmap */}
      <HeroSection />

      {/* Left-to-Right Tech Stack Marquee */}
      <TechMarquee />

      {/* Section 2: 01 / ABOUT (Static ProfileCard Left + 2 Personal Paragraphs Right) */}
      <ScrollReveal>
        <section
          id="about"
          className="scroll-mt-24 border-b border-[var(--line)] px-5 py-20 sm:px-6 lg:px-8 lg:py-24"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[340px_1fr] lg:gap-16">
            <ProfileCard />

            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg3)]">
                01 / About
              </p>

              <h2 className="mt-3 font-sans text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[var(--fg)] sm:text-5xl lg:text-[3.5rem]">
                Hi, I&apos;m{' '}
                <span className="font-serif italic font-normal text-[var(--accent)]">
                  Mahtab.
                </span>
              </h2>

              <div className="mt-7 space-y-5 text-[15px] leading-[1.75] text-[var(--fg2)] sm:text-[17px]">
                <p>{aboutData.bioParagraphs[0]}</p>
                <p>{aboutData.bioParagraphs[1]}</p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Section 3: 02 / TIMELINE (Scroll-Synced Experience) */}
      <TimelineSection />

      {/* Section 4: 03 / SELECTED WORK (Interactive Spotlight Projects) */}
      <ProjectsShowcase />

      {/* Section 5: Education, Certifications & Skills */}
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <ScrollReveal>
          <section id="credentials" className="scroll-mt-24">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg3)]">
              04 / Education &amp; Skills
            </p>
            <h2 className="mt-3 font-sans text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[var(--fg)] sm:text-5xl lg:text-[3.5rem]">
              Background &amp;{' '}
              <span className="font-serif italic font-normal text-[var(--accent)]">
                toolkit
              </span>
            </h2>

            <CredentialsShowcase />
            <div className="mt-12">
              <SkillsShowcase />
            </div>
          </section>
        </ScrollReveal>
      </div>

      {/* Section 6: 05 / Focus Areas — What I Build */}
      <WhatIBuildSection />

      {/* Section 7: Contact */}
      <div className="mx-auto max-w-6xl px-5 pb-24 pt-20 sm:px-6 lg:px-8 lg:pt-24">
        <ScrollReveal>
          <section id="contact" className="scroll-mt-24">
            <ContactSection />
          </section>
        </ScrollReveal>
      </div>
    </div>
  );
}
