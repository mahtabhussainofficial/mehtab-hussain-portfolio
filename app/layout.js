import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/plus-jakarta-sans/800.css';
import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import {
  SITE_URL,
  aboutData,
  profileData,
  servicesData,
  techStackGroups,
} from '@/data/portfolioData';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAFAFA' },
    { media: '(prefers-color-scheme: dark)', color: '#050507' },
  ],
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profileData.name} — ${profileData.role}`,
    template: `%s | ${profileData.name}`,
  },
  description:
    'Official portfolio of Mehtab Hussain (Mahtab Hussain / Mehtab Buttar) — Full-Stack Web Developer building scalable web applications, reliable backend APIs, and data-driven software.',
  keywords: [
    'Mehtab Hussain',
    'Mahtab Hussain',
    'Mehtab Hussain Official',
    'Mahtab Hussain Official',
    'Mehtab Buttar',
    'Mahtab Buttar',
    'Buttar',
    'Full-Stack Web Developer',
    'Freelance Web Developer',
    'Next.js Developer',
    'React Developer',
    'FastAPI Developer',
    'Python Backend Developer',
    'PostgreSQL',
    'Web Development Lahore',
  ],
  authors: [{ name: profileData.name, url: profileData.github }],
  creator: profileData.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: profileData.name,
    title: `${profileData.name} — ${profileData.role}`,
    description: profileData.tagline,
    images: [
      {
        url: profileData.avatar,
        width: 800,
        height: 800,
        alt: `${profileData.name} — ${profileData.role}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profileData.name} — ${profileData.role}`,
    description: profileData.tagline,
    images: [profileData.avatar],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'FQoJpt33EXltPN9srZ2klTQRrOz9zi1hlz5ocUsLMYA',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: profileData.name,
      alternateName: [
        'Mahtab Hussain',
        'Mehtab Hussain Official',
        'Mahtab Hussain Official',
        'Mehtab Buttar',
        'Mahtab Buttar',
        'Buttar',
      ],
      givenName: 'Mehtab',
      familyName: 'Buttar',
      jobTitle: profileData.role,
      description: profileData.tagline,
      url: SITE_URL,
      image: `${SITE_URL}${profileData.avatar}`,
      email: `mailto:${profileData.email}`,
      telephone: profileData.whatsapp,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lahore',
        addressRegion: 'Punjab',
        addressCountry: 'PK',
      },
      worksFor: {
        '@type': 'Organization',
        name: 'AbramSoft (Pvt) Ltd',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Virtual University of Pakistan',
      },
      hasCredential: aboutData.certifications.map((cert) => ({
        '@type': 'EducationalOccupationalCredential',
        name: cert.title,
        recognizedBy: {
          '@type': 'Organization',
          name: cert.issuer,
        },
      })),
      sameAs: [profileData.github, profileData.linkedin],
      knowsAbout: techStackGroups.flatMap((group) => group.items),
      makesOffer: servicesData.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.shortDesc,
          url: `${SITE_URL}/services/${service.slug}`,
        },
      })),
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: `${profileData.name} — ${profileData.role}`,
      mainEntity: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${profileData.name} — ${profileData.role}`,
      alternateName: [
        'Mahtab Hussain',
        'Mehtab Hussain Official',
        'Mahtab Hussain Official',
        'Mehtab Buttar',
      ],
      description: profileData.tagline,
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What services does Mehtab Hussain offer?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mehtab Hussain offers Web Design, Full-Stack Application Development, Next.js & React Web Development, Custom Software Development in Python/FastAPI/Flask, and Business Analytics.',
          },
        },
        {
          '@type': 'Question',
          name: 'What technologies does Mehtab Hussain specialize in?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Core technologies include Next.js, React, JavaScript, Tailwind CSS on the frontend, and Python, FastAPI, Flask, PostgreSQL, SQLAlchemy, Docker, and Microsoft Azure on the backend.',
          },
        },
        {
          '@type': 'Question',
          name: 'Who is Mehtab Hussain (Mahtab Hussain / Mehtab Buttar)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mehtab Hussain (also known as Mahtab Hussain, Mehtab Buttar, and Mahtab Hussain Official) is a Full-Stack Web Developer based in Lahore, Pakistan, specializing in Next.js, React, FastAPI, Python, and PostgreSQL.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where is Mehtab Hussain based and does he work remotely?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mehtab Hussain is based in Lahore, Pakistan (UTC+5) and works remotely with startups and businesses worldwide on freelance and contract projects.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="relative min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {/* Top subtle ambient radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-[radial-gradient(ellipse_60%_400px_at_50%_-50px,rgba(156,226,49,0.06),transparent)] dark:bg-[radial-gradient(ellipse_60%_400px_at_50%_-50px,rgba(156,226,49,0.04),transparent)]"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#9CE231] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0A0A0A]"
        >
          Skip to main content
        </a>

        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
