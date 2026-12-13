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
  profileData,
  servicesData,
  techStackGroups,
} from '@/data/portfolioData';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${profileData.name} — ${profileData.role}`,
    template: `%s | ${profileData.name}`,
  },
  description: profileData.tagline,
  keywords: [
    'Mehtab Hussain',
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
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: profileData.name,
      jobTitle: profileData.role,
      description: profileData.tagline,
      url: SITE_URL,
      image: `${SITE_URL}${profileData.avatar}`,
      email: `mailto:${profileData.email}`,
      telephone: profileData.whatsapp,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lahore',
        addressCountry: 'PK',
      },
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
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${profileData.name} — ${profileData.role}`,
      description: profileData.tagline,
      publisher: { '@id': `${SITE_URL}/#person` },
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

        <ThemeProvider>
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
