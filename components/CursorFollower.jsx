'use client';

import { useEffect, useRef } from 'react';

/**
 * Non-intrusive ambient cursor spotlight for fine-pointer desktop devices.
 * Sits behind content (z-[1]) so it never blocks text, links, or buttons.
 */
export default function CursorFollower() {
  const glowRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const glow = glowRef.current;
    if (!glow) return;

    let mouseX = -400;
    let mouseY = -400;
    let currentX = -400;
    let currentY = -400;
    let visible = false;
    let rafId = 0;

    const updateVisibility = (show) => {
      visible = show;
      glow.style.opacity = show ? '1' : '0';
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        currentX = mouseX;
        currentY = mouseY;
        updateVisibility(true);
      }
    };

    const onMouseLeave = () => updateVisibility(false);

    const tick = () => {
      currentX += (mouseX - currentX) * 0.15;
      currentY += (mouseY - currentY) * 0.15;
      glow.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      data-cursor="spotlight"
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[340px] w-[340px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
      style={{
        background:
          'radial-gradient(circle, rgba(156, 226, 49, 0.08) 0%, rgba(156, 226, 49, 0.025) 42%, transparent 72%)',
      }}
    />
  );
}
