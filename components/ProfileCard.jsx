'use client';

import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '@/data/portfolioData';

export default function ProfileCard() {
  const prefersReducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), springConfig);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <aside className="lg:sticky lg:top-20">
      <div style={{ perspective: 1000 }}>
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX: prefersReducedMotion ? 0 : rotateX,
            rotateY: prefersReducedMotion ? 0 : rotateY,
            transformStyle: 'preserve-3d',
          }}
          transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          className="relative overflow-hidden rounded-[24px] border border-black/[0.04] bg-white p-4 text-[#151312] shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:p-5"
        >
          {/* Subtle Architectural Line-Art & Sawad-Style Dashed Accents */}
          <svg
            viewBox="0 0 320 420"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Soft architectural contour arcs */}
            <path
              d="M -30 140 C 30 90, 95 25, 195 10"
              stroke="#151312"
              strokeWidth="1.25"
              strokeLinecap="round"
              opacity="0.05"
            />
            <path
              d="M 125 430 C 190 365, 255 340, 345 315"
              stroke="#151312"
              strokeWidth="1.25"
              strokeLinecap="round"
              opacity="0.05"
            />

            {/* Signature dashed lime curves with endpoint dots */}
            <path
              d="M -18 72 C 40 20, 114 16, 170 46"
              stroke="#9CE231"
              strokeWidth="1.85"
              strokeDasharray="5 5"
              strokeLinecap="round"
              opacity="0.65"
            />
            <circle cx="170" cy="46" r="3" fill="#9CE231" opacity="0.75" />

            <path
              d="M 214 406 C 248 364, 290 350, 334 362"
              stroke="#9CE231"
              strokeWidth="1.85"
              strokeDasharray="5 5"
              strokeLinecap="round"
              opacity="0.55"
            />
            <circle cx="214" cy="406" r="2.75" fill="#9CE231" opacity="0.7" />
          </svg>

          {/* Clean Portrait Frame with Subtle Studio Depth */}
          <div className="group relative z-10 aspect-[4/3.3] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#a8ec3b] via-[#9CE231] to-[#84c91f] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
            <Image
              src={profileData.avatar}
              alt="Mehtab Hussain — Full-Stack Web Developer in Lahore"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 300px"
              className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </div>

          {/* Identity & Role */}
          <div className="relative z-10 mt-4 text-center">
            <h2 className="font-display text-xl font-bold tracking-tight text-[#151312] sm:text-2xl">
              {profileData.name}
            </h2>
            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {profileData.role}
            </p>
            <p className="mt-2.5 text-[13px] leading-relaxed text-zinc-600">
              Software engineer delivering production web applications, REST
              APIs, and relational databases.
            </p>
          </div>

          {/* Social Icon Row */}
          <div className="relative z-10 mt-4 flex items-center justify-center gap-2.5 border-t border-zinc-100 pt-3.5">
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-[#151312] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9CE231]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-[#151312] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9CE231]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profileData.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-100 text-[#151312] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#9CE231]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </aside>
  );
}
