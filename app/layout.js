import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import './globals.css';
import ThemeProvider from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import BackgroundLineArt from '@/components/BackgroundLineArt';
import CursorFollower from '@/components/CursorFollower';
import {
  SITE_URL,
  profileData,
} from '@/data/portfolioData';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#151312',
};

const SITE_TITLE = 'Mehtab Hussain — Full-Stack Web Developer in Lahore';
const SITE_DESCRIPTION =
  'Mehtab Hussain is a Full-Stack Web Developer in Lahore, Pakistan, building scalable web apps and REST APIs with Next.js, React, FastAPI, and PostgreSQL.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${profileData.name}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: profileData.name, url: profileData.github }],
  creator: profileData.name,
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
      <body className="relative min-h-screen font-sans antialiased">

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#9CE231] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0A0A0A]"
        >
          Skip to main content
        </a>

        <ThemeProvider>
          <BackgroundLineArt />
          <CursorFollower />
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
