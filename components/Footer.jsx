import Link from 'next/link';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '@/data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#151312] py-12 text-zinc-400">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link
              href="/#home"
              className="font-display text-xl font-bold tracking-tight text-white"
            >
              mehtab<span className="text-[#9CE231]">.</span>
            </Link>
            <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-zinc-400">
              {profileData.role} building reliable web applications, REST APIs,
              and data systems from {profileData.location}.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Navigation
            </p>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm font-medium">
              <Link href="/#home" className="transition-colors hover:text-[#9CE231]">
                Home
              </Link>
              <Link href="/#projects" className="transition-colors hover:text-[#9CE231]">
                Projects
              </Link>
              <Link href="/#experience" className="transition-colors hover:text-[#9CE231]">
                Experiences
              </Link>
              <Link href="/#services" className="transition-colors hover:text-[#9CE231]">
                Services
              </Link>
              <Link href="/#about" className="transition-colors hover:text-[#9CE231]">
                About
              </Link>
              <Link href="/#contact" className="transition-colors hover:text-[#9CE231]">
                Contact
              </Link>
            </div>
          </div>

          {/* Connect */}
          <div className="sm:col-span-2 lg:col-span-1 lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Connect
            </p>
            <div className="mt-3 flex items-center gap-2.5 lg:justify-end">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#1e1c1a] text-zinc-300 transition-colors hover:border-[#9CE231] hover:text-[#9CE231]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#1e1c1a] text-zinc-300 transition-colors hover:border-[#9CE231] hover:text-[#9CE231]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#1e1c1a] text-zinc-300 transition-colors hover:border-[#9CE231] hover:text-[#9CE231]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-sm text-zinc-400">
          <p>© 2026 {profileData.name}. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 font-medium text-zinc-400 transition-colors hover:text-[#9CE231]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
