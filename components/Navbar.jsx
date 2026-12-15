'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, Folder, Home, Layers, Mail, User } from 'lucide-react';

const navItems = [
  { id: 'home', label: 'Home', href: '/#home', icon: Home },
  { id: 'projects', label: 'Projects', href: '/#projects', icon: Folder, routePrefix: '/projects' },
  { id: 'experience', label: 'Experiences', href: '/#experience', icon: Briefcase },
  { id: 'services', label: 'Services', href: '/#services', icon: Layers, routePrefix: '/services' },
  { id: 'about', label: 'About', href: '/#about', icon: User },
  { id: 'contact', label: 'Contact', href: '/#contact', icon: Mail },
];

export default function Navbar() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    if (pathname !== '/') return;

    const sectionIds = ['home', 'projects', 'experience', 'services', 'about', 'contact'];
    let ticking = false;

    const updateActive = () => {
      const marker = window.scrollY + 180;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const sectionTop = el.getBoundingClientRect().top + window.scrollY;
          if (marker >= sectionTop) {
            current = id;
          }
        }
      }

      setActiveId(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActive);
        ticking = true;
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const isItemActive = (item) => {
    if (item.routePrefix && pathname.startsWith(item.routePrefix)) {
      return true;
    }
    return pathname === '/' && activeId === item.id;
  };

  return (
    <header className="sticky top-0 z-50 flex w-full justify-center px-4 pt-4 pb-2">
      <nav
        aria-label="Primary Navigation"
        className="flex items-center gap-1 rounded-2xl border border-white/[0.08] bg-[#1c1a19]/90 px-2.5 py-1.5 shadow-lg backdrop-blur-md"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isItemActive(item);
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setActiveId(item.id)}
              aria-label={item.label}
              title={item.label}
              className={`group relative flex h-9 w-10 items-center justify-center rounded-xl transition-all duration-200 hover:scale-105 ${
                active
                  ? 'bg-[#9CE231] text-[#151312] hover:bg-[#b0ee50] hover:shadow-[0_0_16px_rgba(156,226,49,0.35)]'
                  : 'text-zinc-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="h-[17px] w-[17px]" strokeWidth={2} />
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
