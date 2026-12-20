import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import {
  SITE_URL,
  profileData,
} from '@/data/portfolioData';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#110D09',
};

const SITE_TITLE = 'Mahtab Hussain — AI Engineer & Full-Stack Developer';
const SITE_DESCRIPTION =
  'Mahtab Hussain is an AI Engineer, Computer Science student, and AI/ML Intern at AbramSoft in Lahore. Building LLM workflows, Python/FastAPI backends, Next.js apps, and PostgreSQL systems.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${profileData.name}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: profileData.name, url: profileData.github }],
  creator: profileData.name,
  icons: {
    icon: '/icon.svg',
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: profileData.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: profileData.avatar,
        width: 800,
        height: 800,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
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

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Inter+Tight:wght@300;400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body className="relative min-h-screen font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--on-accent)]"
        >
          Skip to main content
        </a>

        <ThemeProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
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
