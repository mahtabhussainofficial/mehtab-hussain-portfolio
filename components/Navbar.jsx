'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Moon, Sun } from 'lucide-react';
import SectionLink from '@/components/SectionLink';

const navItems = [
  { id: 'about', label: 'About', keep: true },
  { id: 'experience', label: 'Timeline', keep: true },
  { id: 'projects', label: 'Projects', routePrefix: '/projects', keep: false },
  { id: 'credentials', label: 'Education', keep: false },
  { id: 'focus', label: 'Focus', keep: false },
  { id: 'contact', label: 'Contact', keep: true },
];

export default function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0);

      if (pathname === '/') {
        const sectionIds = ['home', 'about', 'experience', 'projects', 'credentials', 'focus', 'contact'];
        const marker = scrollTop + 200;
        let current = '';

        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el) {
            const sectionTop = el.getBoundingClientRect().top + scrollTop;
            if (marker >= sectionTop) {
              current = id === 'home' ? '' : id;
            }
          }
        }
        setActiveId(current);
      }

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const isItemActive = (item) => {
    if (item.routePrefix && pathname.startsWith(item.routePrefix)) {
      return true;
    }
    return pathname === '/' && activeId === item.id;
  };

  const isDark = !mounted || resolvedTheme === 'dark';

  const toggleTheme = () => {
    setTheme(isDark ? 'light' : 'dark');
  };

  return (
    <>
      {/* Top 2px Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-0 z-[90] h-[2px] origin-left"
        style={{
          background: 'linear-gradient(90deg, var(--leaf), var(--accent))',
          transform: `scaleX(${scrollProgress})`,
        }}
      />

      {/* Exact Floating Frosted-Glass Pill Navbar */}
      <nav
        aria-label="Sections"
        className="fixed left-1/2 top-[14px] z-[80] flex -translate-x-1/2 items-center gap-0 rounded-full border border-[var(--line2)] bg-[var(--nav)] p-[5px] shadow-[0_10px_40px_-14px_rgba(0,0,0,0.35)] backdrop-blur-[18px] backdrop-saturate-[1.3] sm:gap-1 sm:p-[6px]"
      >
        {/* Left Circular Monogram Badge */}
        <SectionLink
          sectionId="home"
          onClick={() => setActiveId('')}
          aria-label="Mahtab Hussain — Back to top"
          className="mr-[2px] grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[var(--accent)] font-serif text-[18px] italic text-[var(--on-accent)] sm:mr-[6px] sm:h-[38px] sm:w-[38px] sm:text-[20px]"
        >
          m
        </SectionLink>

        {/* Center Links */}
        {navItems.map((item) => {
          const active = isItemActive(item);
          return (
            <SectionLink
              key={item.id}
              sectionId={item.id}
              onClick={() => setActiveId(item.id)}
              className={`${
                item.keep ? 'inline-block' : 'hidden md:inline-block'
              } whitespace-nowrap rounded-full px-[9px] py-[8px] text-[12.5px] transition-[background,color] duration-300 sm:px-[14px] sm:py-[9px] sm:text-[13px] ${
                active
                  ? 'bg-[var(--fg)] text-[var(--bg)]'
                  : 'text-[var(--fg2)] hover:text-[var(--fg)]'
              }`}
            >
              {item.label}
            </SectionLink>
          );
        })}

        {/* Right Circular Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="ml-[2px] grid h-[34px] w-[34px] shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--line2)] bg-transparent text-[var(--fg)] transition-all duration-300 hover:rotate-[30deg] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] sm:ml-[6px] sm:h-[38px] sm:w-[38px]"
        >
          {isDark ? (
            <Sun className="h-[15px] w-[15px]" strokeWidth={1.75} />
          ) : (
            <Moon className="h-[15px] w-[15px]" strokeWidth={1.75} />
          )}
        </button>
      </nav>
    </>
  );
}
