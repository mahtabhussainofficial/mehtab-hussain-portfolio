'use client';

const techStack = [
  {
    name: 'Next.js',
    color: '#F3EADB',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm3.78 14.52l-5.73-7.38v5.58H8.8V7.28h1.36l5.65 7.28V7.28h1.24v9.24h-1.27z" />
      </svg>
    ),
  },
  {
    name: 'React',
    color: '#61DAFB',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    name: 'Python',
    color: '#F7CC46',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M11.9 2C8.9 2 9.1 3.3 9.1 3.3v1.4h5.7v.5H6.8S4 4.9 4 8.2s2.5 3.2 2.5 3.2h1.5V9.9s-.1-1.9 1.9-1.9h4.6s1.8 0 1.8-1.8V3.7S16.6 2 11.9 2zm-1.4 1.3a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3z" />
        <path d="M12.1 22c3 0 2.8-1.3 2.8-1.3v-1.4H9.2v-.5h8s2.8.3 2.8-3-2.5-3.2-2.5-3.2H16v1.5s.1 1.9-1.9 1.9H9.5s-1.8 0-1.8 1.8v2.5S7.4 22 12.1 22zm1.4-1.3a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3z" />
      </svg>
    ),
  },
  {
    name: 'FastAPI',
    color: '#05998B',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-.6 16.5v-4.9H8.3l4.3-8.1v4.9h3.1z" />
      </svg>
    ),
  },
  {
    name: 'PostgreSQL',
    color: '#699ECA',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="12" cy="6.5" rx="7" ry="3" />
        <path d="M5 6.5v11c0 1.66 3.13 3 7 3s7-1.34 7-3v-11" />
        <path d="M5 12c0 1.66 3.13 3 7 3s7-1.34 7-3" />
      </svg>
    ),
  },
  {
    name: 'Tailwind CSS',
    color: '#38BDF8',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.5 12 7 12z" />
      </svg>
    ),
  },
  {
    name: 'Framer Motion',
    color: '#E64980',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M5 3h14v6h-7L5 3zm0 6h7l7 6H5V9zm0 6h7v6l-7-6z" />
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    color: '#F7DF1E',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path
          d="M10.5 16.2c0 1.2-.7 1.8-1.8 1.8-.8 0-1.3-.4-1.6-.9l1-.6c.2.3.4.5.7.5.4 0 .6-.2.6-.8v-4.4h1.1v4.4zm5.7.2c0 1.1-.8 1.6-2 1.6-1 0-1.7-.4-2.1-1.1l1-.6c.3.4.6.7 1.1.7.5 0 .8-.2.8-.6 0-.4-.3-.6-.9-.8l-.4-.2c-1-.4-1.6-.9-1.6-1.9 0-1 .8-1.7 1.9-1.7.8 0 1.4.3 1.8 1l-.9.6c-.2-.4-.5-.5-.9-.5-.4 0-.7.2-.7.5 0 .4.3.6.8.8l.4.2c1.1.4 1.7.9 1.7 2z"
          fill="#110D09"
        />
      </svg>
    ),
  },
  {
    name: 'Docker',
    color: '#2496ED',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M13 7h2v2h-2V7zm-3 0h2v2h-2V7zm-3 0h2v2H7V7zm6 3h2v2h-2v-2zm-3 0h2v2h-2v-2zm-3 0h2v2H7v-2zm9-3h2v2h-2V7zm-6-3h2v2h-2V4zm9.7 7.2c-.5-.3-1.4-.4-2.1-.2-.2-1.1-1-2-1.1-2.1l-.4-.3-.3.4c-.4.6-.5 1.5-.3 2.3.1.4.3.8.5 1.1-.5.2-1.1.3-1.7.3H3.5l-.1.5c-.2 1.5.2 3.1 1.2 4.3 1.2 1.4 2.9 2.1 5.1 2.1 4.1 0 7.2-1.8 8.9-5.3.6 0 1.9 0 2.6-1.3.1-.1.4-.7.5-1l-.5-.3z" />
      </svg>
    ),
  },
  {
    name: 'SQLAlchemy',
    color: '#D74A38',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 7h16M4 12h16M4 17h10" strokeLinecap="round" />
        <circle cx="18" cy="17" r="2.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Flask',
    color: '#C8BAA4',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M9 3h6M10 3v5l-4.5 9.2A2 2 0 0 0 7.3 20h9.4a2 2 0 0 0 1.8-2.8L14 8V3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Git',
    color: '#F05032',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
        <path d="M21.6 11.2l-8.8-8.8a1.2 1.2 0 0 0-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 0 1 1.8 1.8l2.2 2.2a1.4 1.4 0 1 1-.8.8l-2-2v5.4a1.4 1.4 0 1 1-1.1 0V9.3a1.4 1.4 0 0 1-.8-1.8L8.5 5.2l-6.1 6a1.2 1.2 0 0 0 0 1.7l8.8 8.8a1.2 1.2 0 0 0 1.7 0l8.7-8.8a1.2 1.2 0 0 0 0-1.7z" />
      </svg>
    ),
  },
];

export default function TechMarquee() {
  const items = [...techStack, ...techStack];

  return (
    <section
      aria-label="Technologies and stack"
      className="marquee-wrap relative w-full overflow-hidden border-y border-[var(--line)] bg-[var(--bg2)]/60 py-5"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)',
      }}
    >
      <div className="marquee-ltr-track gap-3.5 px-2">
        {items.map((tech, idx) => (
          <div
            key={`${tech.name}-${idx}`}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-[var(--line2)] bg-[var(--card)]/90 px-4 py-2 text-[13px] font-medium text-[var(--fg)] shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition-colors duration-200 hover:border-[var(--accent)]/60"
          >
            <span className="flex shrink-0 items-center justify-center" style={{ color: tech.color }}>
              {tech.icon}
            </span>
            <span className="whitespace-nowrap">{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
