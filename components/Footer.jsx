'use client';

import { ArrowUp } from 'lucide-react';
import { profileData } from '@/data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--line)] bg-[var(--bg)] px-5 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 font-mono text-xs text-[var(--fg3)]">
        <p>© 2026 {profileData.name}</p>

        <p className="hidden uppercase tracking-[0.2em] text-[var(--fg3)] sm:block">
          AI/ML · Full-Stack
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 text-[var(--fg2)] transition-colors duration-200 hover:text-[var(--accent)]"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
