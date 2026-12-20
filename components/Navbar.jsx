'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { Menu, Moon, Sun, X } from 'lucide-react';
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
  const [menuOpen, setMenuOpen] = useState(false);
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

      {/* Floating Frosted-Glass Pill Navbar */}
      <div className="fixed left-1/2 top-[14px] z-[80] flex -translate-x-1/2 flex-col items-center">
        <nav
          aria-label="Sections"
          className="flex w-[calc(100vw-48px)] max-w-[320px] items-center justify-between gap-1 rounded-full border border-[var(--line2)] bg-[var(--nav)] p-[6px] shadow-[0_10px_40px_-14px_rgba(0,0,0,0.35)] backdrop-blur-[18px] backdrop-saturate-[1.3] md:w-auto md:max-w-none md:justify-start"
        >
          {/* Left Circular Monogram Badge */}
          <SectionLink
            sectionId="home"
            onClick={() => {
              setActiveId('');
              setMenuOpen(false);
            }}
            aria-label="Mahtab Hussain — Back to top"
            className="mr-[2px] grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-[var(--accent)] font-serif text-[18px] italic text-[var(--on-accent)] sm:mr-[6px] sm:h-[38px] sm:w-[38px] sm:text-[20px]"
          >
            m
          </SectionLink>

          {/* Center Links (Desktop >= md only; mobile uses menu toggle) */}
          {navItems.map((item) => {
            const active = isItemActive(item);
            return (
              <SectionLink
                key={item.id}
                sectionId={item.id}
                onClick={() => {
                  setActiveId(item.id);
                  setMenuOpen(false);
                }}
                className={`hidden md:inline-block whitespace-nowrap rounded-full px-[14px] py-[9px] text-[13px] transition-[background,color] duration-300 ${
                  active
                    ? 'bg-[var(--fg)] text-[var(--bg)]'
                    : 'text-[var(--fg2)] hover:text-[var(--fg)]'
                }`}
              >
                {item.label}
              </SectionLink>
            );
          })}

          {/* Mobile Controls (< md): Menu + Theme grouped on right */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="grid h-[34px] w-[34px] shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--line2)] bg-transparent text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="grid h-[34px] w-[34px] shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--line2)] bg-transparent text-[var(--fg)] transition-all duration-300 hover:rotate-[30deg] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)]"
            >
              {isDark ? (
                <Sun className="h-[15px] w-[15px]" strokeWidth={1.75} />
              ) : (
                <Moon className="h-[15px] w-[15px]" strokeWidth={1.75} />
              )}
            </button>
          </div>

          {/* Desktop Theme Toggle (>= md) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="ml-[6px] hidden h-[38px] w-[38px] shrink-0 cursor-pointer place-items-center rounded-full border border-[var(--line2)] bg-transparent text-[var(--fg)] transition-all duration-300 hover:rotate-[30deg] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--on-accent)] md:grid"
          >
            {isDark ? (
              <Sun className="h-[15px] w-[15px]" strokeWidth={1.75} />
            ) : (
              <Moon className="h-[15px] w-[15px]" strokeWidth={1.75} />
            )}
          </button>
        </nav>

        {/* Mobile Dropdown Drawer with All Sections */}
        {menuOpen && (
          <div className="mt-2 flex flex-wrap justify-center gap-1.5 rounded-2xl border border-[var(--line2)] bg-[var(--nav)] p-2.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.45)] backdrop-blur-[18px] backdrop-saturate-[1.3] md:hidden">
            {navItems.map((item) => {
              const active = isItemActive(item);
              return (
                <SectionLink
                  key={item.id}
                  sectionId={item.id}
                  onClick={() => {
                    setActiveId(item.id);
                    setMenuOpen(false);
                  }}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[var(--fg)] text-[var(--bg)]'
                      : 'bg-[var(--card)]/70 text-[var(--fg2)] hover:text-[var(--fg)]'
                  }`}
                >
                  {item.label}
                </SectionLink>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
