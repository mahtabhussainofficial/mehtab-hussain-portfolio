'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Code2,
  Layers,
  LayoutDashboard,
  Palette,
  Plug,
} from 'lucide-react';

const slugIconMap = {
  'web-design-development': Palette,
  'full-stack-application-development': Layers,
  'backend-api-development': Code2,
  'api-integration-automation': Plug,
  'dashboard-admin-panel-development': LayoutDashboard,
  'business-analytics': BarChart3,
};

const cardThemes = {
  'web-design-development': {
    container: 'border border-white/[0.08] bg-[#1e1c1a] text-white hover:border-white/25',
    iconClass: 'text-[#9CE231]',
    timelineClass: 'text-zinc-400',
    arrowClass: 'border-white/25 text-white',
    pattern: (
      <svg
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M-20 190 C 60 150, 100 205, 165 160 C 230 115, 200 40, 290 20 L 380 10"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M-10 110 C 70 125, 120 65, 180 25 C 215 0, 275 15, 360 -10"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  'full-stack-application-development': {
    container: 'bg-[#9CE231] text-[#151312]',
    iconClass: 'text-[#151312]',
    timelineClass: 'text-[#151312]/70',
    arrowClass: 'border-[#151312]/30 text-[#151312]',
    pattern: (
      <svg
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M-20 45 L 65 -10 L 95 115 L 185 35 L 220 165 L 330 45 L 380 180"
          stroke="rgba(21,19,18,0.11)"
          strokeWidth="5"
          strokeLinejoin="miter"
        />
        <path
          d="M-10 180 L 55 130 L 115 230 L 210 145 L 270 235 L 365 140"
          stroke="rgba(21,19,18,0.09)"
          strokeWidth="5"
          strokeLinejoin="miter"
        />
      </svg>
    ),
  },
  'backend-api-development': {
    container: 'border border-sky-400/20 bg-[#131c26] text-white hover:border-sky-400/45',
    iconClass: 'text-sky-400',
    timelineClass: 'text-sky-200/70',
    arrowClass: 'border-sky-300/30 text-white',
    pattern: (
      <svg
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <circle cx="310" cy="40" r="70" stroke="rgba(56,189,248,0.14)" strokeWidth="3" />
        <circle cx="310" cy="40" r="120" stroke="rgba(56,189,248,0.08)" strokeWidth="3" strokeDasharray="8 8" />
        <circle cx="310" cy="40" r="175" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
      </svg>
    ),
  },
  'api-integration-automation': {
    container: 'bg-white text-[#151312]',
    iconClass: 'text-[#456E09]',
    timelineClass: 'text-zinc-500',
    arrowClass: 'border-[#151312]/25 text-[#151312]',
    pattern: (
      <svg
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M 40 0 V 90 H 160 V 150 H 290 V 220"
          stroke="rgba(21,19,18,0.07)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 220 0 V 60 H 310 V 120 H 360"
          stroke="rgba(101,163,13,0.18)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="160" cy="90" r="6" fill="rgba(21,19,18,0.12)" />
        <circle cx="290" cy="150" r="6" fill="rgba(101,163,13,0.28)" />
      </svg>
    ),
  },
  'dashboard-admin-panel-development': {
    container: 'bg-[#F46D3A] text-white',
    iconClass: 'text-white',
    timelineClass: 'text-white/80',
    arrowClass: 'border-white/35 text-white',
    pattern: (
      <svg
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <rect x="200" y="-10" width="90" height="90" rx="14" stroke="rgba(255,255,255,0.16)" strokeWidth="4" />
        <rect x="240" y="95" width="130" height="95" rx="14" stroke="rgba(255,255,255,0.18)" strokeWidth="4" />
        <rect x="85" y="135" width="135" height="95" rx="14" stroke="rgba(255,255,255,0.12)" strokeWidth="4" />
      </svg>
    ),
  },
  'business-analytics': {
    container: 'bg-[#6D28D9] text-white',
    iconClass: 'text-violet-200',
    timelineClass: 'text-violet-200/80',
    arrowClass: 'border-white/30 text-white',
    pattern: (
      <svg
        viewBox="0 0 360 220"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        <path
          d="M 10 190 L 90 140 L 160 155 L 245 75 L 350 25"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="195" y="135" width="24" height="85" rx="6" fill="rgba(255,255,255,0.08)" />
        <rect x="235" y="105" width="24" height="115" rx="6" fill="rgba(255,255,255,0.1)" />
        <rect x="275" y="75" width="24" height="145" rx="6" fill="rgba(255,255,255,0.14)" />
      </svg>
    ),
  },
};

export default function ServicePatternCard({ service, compact = false, index = 0 }) {
  const Icon = slugIconMap[service.slug] || Layers;
  const theme =
    cardThemes[service.slug] || cardThemes['web-design-development'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.42, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={`/services/${service.slug}`}
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1 ${
          compact ? 'min-h-[165px] p-5' : 'min-h-[195px] p-6'
        } ${theme.container}`}
      >
        {theme.pattern}

        <div className="relative z-10 flex items-center justify-between gap-3">
          <Icon className={`h-7 w-7 ${theme.iconClass}`} strokeWidth={1.75} />
          <span
            className={`text-[11px] font-semibold uppercase tracking-wider ${theme.timelineClass}`}
          >
            {service.timeline}
          </span>
        </div>

        <div className="relative z-10 mt-6 flex items-end justify-between gap-3">
          <h3
            className={`font-display font-bold uppercase leading-snug tracking-tight ${
              compact ? 'text-base' : 'text-lg'
            }`}
          >
            {service.title}
          </h3>
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-300 group-hover:translate-x-0.5 ${theme.arrowClass}`}
          >
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
