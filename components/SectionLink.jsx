'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function scrollToSectionId(sectionId) {
  if (typeof window === 'undefined') return;
  if (sectionId === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function SectionLink({
  sectionId,
  onClick,
  children,
  ...props
}) {
  const pathname = usePathname();
  const targetHref = sectionId === 'home' ? '/' : `/#${sectionId}`;

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (pathname === '/') {
      e.preventDefault();
      scrollToSectionId(sectionId);
    }
  };

  return (
    <Link href={targetHref} onClick={handleClick} {...props}>
      {children}
    </Link>
  );
}
