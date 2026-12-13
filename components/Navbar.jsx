'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';

const navLinks = [
  { id: 'home', label: 'Home', href: '/#home', routePrefix: null },
  { id: 'about', label: 'About', href: '/#about', routePrefix: null },
  { id: 'services', label: 'Services', href: '/#services', routePrefix: '/services' },
  { id: 'projects', label: 'Projects', href: '/#projects', routePrefix: '/projects' },
  { id: 'skills', label: 'Skills', href: '/#skills', routePrefix: null },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  // Reliable scroll-spy that accurately tracks tall sections like Services and Projects
  useEffect(() => {
    if (pathname !== '/') return;

    const sectionIds = ['home', 'about', 'services', 'projects', 'skills'];
    let ticking = false;

    const updateActiveFromScroll = () => {
      const scrollMarker = window.scrollY + 180;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          if (scrollMarker >= top) {
            current = id;
          }
        }
      }

      setActiveSection(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveFromScroll);
        ticking = true;
      }
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const isLinkActive = (link) => {
    if (link.routePrefix && pathname.startsWith(link.routePrefix)) {
      return true;
    }
    return pathname === '/' && activeSection === link.id;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200/80 bg-[#FAFAFA]/85 backdrop-blur-xl transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#050507]/85">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        {/* Left: Bespoke Editorial Developer Wordmark */}
        <Link
          href="/#home"
          onClick={() => {
            setActiveSection('home');
            setMobileOpen(false);
          }}
          className="group flex shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-[#0A0A0A] dark:text-white sm:text-base"
          aria-label="Mehtab Hussain — Home"
        >
          <svg
            viewBox="0 0 28 24"
            fill="none"
            className="h-5 w-6 shrink-0 transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            <path
              d="M2 19L8.5 5H12L5.5 19H2Z"
              className="fill-[#456E09] dark:fill-[#9CE231]"
            />
            <path
              d="M11 19L17.5 5H21L14.5 19H11Z"
              className="fill-[#0A0A0A] dark:fill-white"
            />
            <circle
              cx="23.5"
              cy="16.5"
              r="2.5"
              className="fill-[#456E09] dark:fill-[#9CE231]"
            />
          </svg>
          <span className="font-display text-base font-extrabold tracking-[-0.03em] sm:text-lg">
            mehtab<span className="text-[#456E09] dark:text-[#9CE231]">.</span>
          </span>
        </Link>

        {/* Center: Clean Links with Background Active Pill & Hover */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex lg:gap-1.5"
        >
          {navLinks.map((link) => {
            const active = isLinkActive(link);
            return (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setActiveSection(link.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 lg:px-4 ${
                  active
                    ? 'text-[#0A0A0A] dark:text-white'
                    : 'text-neutral-600 hover:bg-neutral-900/[0.06] hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-neutral-900/[0.08] dark:bg-white/[0.11]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Desktop Contact CTA + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <Link
            href="/#contact"
            className="btn-sweep-primary group hidden px-6 py-2.5 text-sm md:inline-flex"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-4 w-4 stroke-[2.25] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-900 transition-colors hover:border-[#9CE231] dark:border-white/10 dark:bg-[#111111] dark:text-zinc-200 dark:hover:border-[#9CE231] sm:h-10 sm:w-10 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-neutral-200 bg-[#FAFAFA] dark:border-white/[0.06] dark:bg-[#050507] md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {navLinks.map((link) => {
                const active = isLinkActive(link);
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      setActiveSection(link.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-neutral-900/[0.06] text-[#0A0A0A] dark:bg-white/[0.08] dark:text-white'
                        : 'text-neutral-600 hover:bg-neutral-100 hover:text-[#0A0A0A] dark:text-zinc-400 dark:hover:bg-white/[0.04] dark:hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#9CE231]" />}
                  </Link>
                );
              })}

              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="btn-sweep-primary mt-2 w-full px-6 py-3 text-sm"
              >
                <span>Contact</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Completion Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#9CE231]/85"
      />
    </header>
  );
}
