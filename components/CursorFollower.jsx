'use client';

import { useEffect, useRef } from 'react';

/**
 * Custom arrow cursor with 1:1 tip positioning (zero positional lag)
 * and smooth directional rotation toward mouse movement.
 */
export default function CursorFollower() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    document.documentElement.classList.add('custom-cursor-active');

    let isVisible = false;
    let isPressed = false;
    let isHoveringInteractive = false;

    let posX = -100;
    let posY = -100;
    let prevX = -100;
    let prevY = -100;

    let currentAngle = -25; // classic slight pointer angle at rest
    let targetAngle = -25;
    let rafId = 0;

    const applyTransform = () => {
      const scale = isPressed ? 0.88 : isHoveringInteractive ? 1.12 : 1;
      cursor.style.transform = `translate3d(${posX}px, ${posY}px, 0) rotate(${currentAngle.toFixed(2)}deg) scale(${scale})`;
    };

    const tick = () => {
      // Shortest-angle delta in [-180, 180]
      let diff = ((targetAngle - currentAngle + 540) % 360) - 180;
      if (Math.abs(diff) > 0.15) {
        currentAngle += diff * 0.24;
        applyTransform();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e) => {
      posX = e.clientX;
      posY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        prevX = posX;
        prevY = posY;
        cursor.style.opacity = '1';
      }

      const dx = posX - prevX;
      const dy = posY - prevY;
      const dist = Math.hypot(dx, dy);

      // Update direction only on deliberate movement (> 2.5px) to prevent jitter at rest
      if (dist > 2.5) {
        targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        prevX = posX;
        prevY = posY;
      }

      const target = e.target;
      isHoveringInteractive = Boolean(
        target?.closest?.(
          'a, button, input, textarea, select, [role="button"], .cursor-grab, .cursor-grabbing'
        )
      );

      applyTransform();
    };

    const onPointerDown = () => {
      isPressed = true;
      applyTransform();
    };

    const onPointerUp = () => {
      isPressed = false;
      applyTransform();
    };

    const onMouseLeave = () => {
      isVisible = false;
      cursor.style.opacity = '0';
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      data-cursor="arrow"
      className="pointer-events-none fixed left-0 top-0 z-[9999] opacity-0 transition-opacity duration-150 will-change-transform"
      style={{
        transformOrigin: '0px 0px',
      }}
    >
      {/* Symmetrical sleek black arrow with white outline; tip anchored at (0, 0) */}
      <svg
        width="26"
        height="26"
        viewBox="0 0 26 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="-translate-x-[13px] -translate-y-[3px] drop-shadow-[0_3px_10px_rgba(0,0,0,0.45)]"
      >
        <path
          d="M13 3L21.5 21.5C21.9 22.3 21 23.1 20.2 22.7L13 19.1L5.8 22.7C5 23.1 4.1 22.3 4.5 21.5L13 3Z"
          fill="#09090b"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
