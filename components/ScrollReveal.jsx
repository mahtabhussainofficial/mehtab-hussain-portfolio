'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Hydration-safe, progressive scroll-reveal wrapper.
 * Renders visible on SSR (zero hydration mismatch), subtly primes below-the-fold
 * sections on mount, and smoothly reveals them as the user scrolls.
 */
export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
}) {
  const ref = useRef(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    // Already in or above the viewport on mount -> keep visible immediately
    if (rect.top < window.innerHeight + 20) return;

    setHidden(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setHidden(false);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: '60px 0px' }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: delay ? `${delay}s` : undefined,
      }}
      className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
        hidden ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
      } ${className}`}
    >
      {children}
    </div>
  );
}
