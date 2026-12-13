import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ContactSection from '@/components/ContactSection';
import { profileData } from '@/data/portfolioData';

export const metadata = {
  title: 'Contact',
  description: `Get in touch with ${profileData.name} (${profileData.role}) for freelance web development, Next.js frontends, FastAPI backends, and full-stack projects.`,
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: `Contact | ${profileData.name}`,
    description: `Reach out to ${profileData.name} for Next.js, React, FastAPI, and full-stack web development projects.`,
    url: '/contact',
  },
  twitter: {
    card: 'summary_large_image',
    title: `Contact | ${profileData.name}`,
    description: `Reach out to ${profileData.name} for Next.js, React, FastAPI, and full-stack web development projects.`,
  },
};

export default function ContactPage() {
  return (
    <div className="pt-8 sm:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <ContactSection isStandalonePage />
    </div>
  );
}
