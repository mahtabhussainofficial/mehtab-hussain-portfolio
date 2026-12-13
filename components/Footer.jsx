import Link from 'next/link';
import { Github, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { profileData } from '@/data/portfolioData';

export default function Footer() {
  const whatsappClean = profileData.whatsapp.replace(/[^0-9]/g, '');

  return (
    <footer className="mt-12 overflow-hidden border-t border-neutral-200 bg-[#FAFAFA] pb-12 pt-8 transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#050507]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Giant Outlined Watermark Name (Ditto of Reference) */}
        <div className="pb-8 pt-2 sm:pb-12">
          <svg
            viewBox="0 0 960 110"
            textRendering="geometricPrecision"
            className="h-auto max-h-[140px] w-full select-none"
            aria-hidden="true"
          >
            <text
              x="50%"
              y="55%"
              dominantBaseline="central"
              textAnchor="middle"
              fill="none"
              strokeWidth="1.2"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              className="stroke-neutral-900/15 text-[80px] font-extrabold tracking-tight dark:stroke-white/[0.16]"
            >
              Mehtab Hussain
            </text>
          </svg>
        </div>

        {/* 3-Column Grid */}
        <div className="grid items-start gap-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1.6fr_1fr] lg:gap-10">
          {/* Col 1: Bio + Email */}
          <div>
            <h3 className="text-base font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-lg">
              {profileData.name}
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-neutral-600 dark:text-zinc-400">
              {profileData.role} based in {profileData.location}. Building
              scalable web apps, APIs, and analytics systems.
            </p>
            <div className="mt-2.5 flex flex-col gap-1 text-sm text-neutral-600 dark:text-zinc-400">
              <a
                href={`mailto:${profileData.email}`}
                className="w-fit transition-colors hover:text-[#456E09] dark:hover:text-[#9CE231]"
              >
                {profileData.email}
              </a>
              <a
                href={`https://wa.me/${whatsappClean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit transition-colors hover:text-[#456E09] dark:hover:text-[#9CE231]"
              >
                {profileData.whatsapp}
              </a>
            </div>
          </div>

          {/* Col 2: 2x3 Link Grid */}
          <div className="grid grid-cols-2 gap-6 sm:gap-10">
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/#projects"
                  className="text-sm text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-sm text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-sm text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white"
                >
                  About
                </Link>
              </li>
            </ul>

            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/#skills"
                  className="text-sm text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white"
                >
                  Skills
                </Link>
              </li>
              <li>
                <Link
                  href="/#process"
                  className="text-sm text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white"
                >
                  Process
                </Link>
              </li>
              <li>
                <Link
                  href="/#contact"
                  className="text-sm text-neutral-600 transition-colors hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Circular Social Icon Buttons */}
          <div>
            <p className="text-xs font-semibold text-neutral-600 dark:text-zinc-400">
              Connect
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-neutral-400 hover:text-[#0A0A0A] dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white sm:h-11 sm:w-11"
              >
                <Github className="h-4 w-4" />
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-neutral-400 hover:text-[#0A0A0A] dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white sm:h-11 sm:w-11"
              >
                <Linkedin className="h-4 w-4" />
              </a>

              <a
                href={`https://wa.me/${whatsappClean}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-neutral-400 hover:text-[#0A0A0A] dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white sm:h-11 sm:w-11"
              >
                <MessageSquare className="h-4 w-4" />
              </a>

              <a
                href={`mailto:${profileData.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 transition-all duration-150 hover:-translate-y-0.5 hover:border-neutral-400 hover:text-[#0A0A0A] dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white sm:h-11 sm:w-11"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-neutral-200 pt-8 text-sm text-neutral-600 dark:border-white/[0.08] dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profileData.name}</p>
          <a
            href="#home"
            className="inline-flex w-fit items-center gap-2 text-xs font-semibold text-neutral-600 transition-colors hover:text-[#456E09] dark:text-zinc-400 dark:hover:text-[#9CE231]"
          >
            <span>Back to top</span>
            <span
              aria-hidden="true"
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-neutral-200 bg-white text-[10px] dark:border-white/10 dark:bg-white/[0.02]"
            >
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
