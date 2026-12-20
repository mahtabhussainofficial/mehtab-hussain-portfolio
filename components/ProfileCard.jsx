'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '@/data/portfolioData';

const MAX_DRAG_RAD = 1.15; // ~66deg max swing
const DRAG_SENSITIVITY = 185; // px per radian
const STIFFNESS = 44; // ~0.95s natural pendulum period
const DAMPING = 1.9; // smooth ~3s decay

export default function ProfileCard() {
  const [isDragging, setIsDragging] = useState(false);

  // 2D rigid-body pendulum state (direct DOM transform at 60/120fps)
  const swingRef = useRef(null);
  const physicsRef = useRef({
    angle: 0, // degrees
    omega: 0, // deg/s
    dragging: false,
    hasDragged: false,
    startX: 0,
    lastAngle: 0,
    lastTime: 0,
    rafId: null,
    nextClickDir: 1,
  });

  const applyTransform = () => {
    if (!swingRef.current) return;
    swingRef.current.style.transform = `rotate(${physicsRef.current.angle.toFixed(3)}deg)`;
  };

  const stopLoop = () => {
    if (physicsRef.current.rafId !== null) {
      cancelAnimationFrame(physicsRef.current.rafId);
      physicsRef.current.rafId = null;
    }
  };

  const startLoop = () => {
    if (physicsRef.current.rafId !== null) return;
    physicsRef.current.lastTime = performance.now();

    const tick = (now) => {
      const state = physicsRef.current;
      const dt = Math.min((now - state.lastTime) / 1000, 0.05);
      state.lastTime = now;

      if (!state.dragging) {
        const accel = -STIFFNESS * state.angle - DAMPING * state.omega;
        state.omega += accel * dt;
        state.angle += state.omega * dt;
      }

      applyTransform();

      const isSettled =
        !state.dragging &&
        Math.abs(state.angle) < 0.04 &&
        Math.abs(state.omega) < 0.12;

      if (isSettled) {
        state.angle = 0;
        state.omega = 0;
        applyTransform();
        state.rafId = null;
        return;
      }

      state.rafId = requestAnimationFrame(tick);
    };

    physicsRef.current.rafId = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => stopLoop();
  }, []);

  const handlePointerDown = (e) => {
    // Disable drag/swing on touch & mobile so vertical scrolling is never blocked
    if (e.pointerType === 'touch' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    // Allow social links or buttons inside the card to work normally
    if (e.target.closest('a, button')) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const state = physicsRef.current;
    state.dragging = true;
    state.hasDragged = false;
    state.startX = e.clientX;
    state.lastAngle = state.angle;
    state.lastTime = performance.now();
    state.omega = 0;
    setIsDragging(true);
    stopLoop();
  };

  const handlePointerMove = (e) => {
    const state = physicsRef.current;
    if (!state.dragging) return;

    const dx = e.clientX - state.startX;
    if (Math.abs(dx) > 4) {
      state.hasDragged = true;
    }

    const clampedRad = Math.max(
      -MAX_DRAG_RAD,
      Math.min(MAX_DRAG_RAD, -dx / DRAG_SENSITIVITY)
    );
    const nextAngle = clampedRad * (180 / Math.PI);

    const now = performance.now();
    const dt = Math.max((now - state.lastTime) / 1000, 0.008);
    state.omega = (nextAngle - state.lastAngle) / dt;
    state.lastAngle = nextAngle;
    state.lastTime = now;
    state.angle = nextAngle;

    applyTransform();
  };

  const handlePointerUp = (e) => {
    const state = physicsRef.current;
    if (!state.dragging) return;

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    state.dragging = false;
    setIsDragging(false);

    if (!state.hasDragged) {
      // Plain click: impart a crisp angular impulse based on click side (or alternate)
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      let dir;
      if (Math.abs(relX) > 0.08) {
        dir = relX < 0 ? 1 : -1;
      } else {
        dir = state.nextClickDir;
        state.nextClickDir *= -1;
      }
      state.omega += dir * 245;
    } else {
      // Cap release velocity so fast flicks stay natural
      state.omega = Math.max(-420, Math.min(420, state.omega * 0.45));
    }

    startLoop();
  };

  return (
    <aside className="relative z-20 lg:sticky lg:top-4 lg:-mt-[74px]">
      <div className="flex flex-col items-center">
        {/* Top Pivot Pin / Rivet aligned with navbar height */}
        <div
          aria-hidden="true"
          className="relative z-20 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900 shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
        >
          <span className="h-1 w-1 rounded-full bg-zinc-500" />
        </div>

        {/* Swinging Lanyard + Card Assembly */}
        <div
          ref={swingRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            transformOrigin: 'center top',
            marginTop: '-6px',
            willChange: 'transform',
          }}
          className={`flex w-full flex-col items-center touch-pan-y lg:select-none lg:touch-none ${
            isDragging ? 'lg:cursor-grabbing' : 'lg:cursor-grab'
          }`}
        >
          {/* Woven Lanyard Strap + Metal Clamp & Swivel Hook */}
          <svg
            width="44"
            height="86"
            viewBox="0 0 44 86"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none relative z-10 shrink-0 drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]"
          >
            <defs>
              <linearGradient id="lanyardStrap" x1="12" y1="0" x2="32" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#18181b" />
                <stop offset="35%" stopColor="#3f3f46" />
                <stop offset="65%" stopColor="#27272a" />
                <stop offset="100%" stopColor="#18181b" />
              </linearGradient>
              <linearGradient id="metalClamp" x1="10" y1="52" x2="34" y2="62" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#3f3f46" />
                <stop offset="45%" stopColor="#a1a1aa" />
                <stop offset="100%" stopColor="#27272a" />
              </linearGradient>
            </defs>

            {/* Strap */}
            <rect x="12" y="0" width="20" height="54" rx="2" fill="url(#lanyardStrap)" />
            {/* Side stitching */}
            <line
              x1="14.5"
              y1="3"
              x2="14.5"
              y2="52"
              stroke="#52525b"
              strokeWidth="0.9"
              strokeDasharray="3 2"
            />
            <line
              x1="29.5"
              y1="3"
              x2="29.5"
              y2="52"
              stroke="#52525b"
              strokeWidth="0.9"
              strokeDasharray="3 2"
            />

            {/* Metal clamp & rivets */}
            <rect x="10" y="52" width="24" height="10" rx="2.5" fill="url(#metalClamp)" stroke="#18181b" strokeWidth="0.75" />
            <circle cx="14" cy="57" r="1.3" fill="#18181b" />
            <circle cx="30" cy="57" r="1.3" fill="#18181b" />

            {/* Bail & collar */}
            <path d="M 15 62 C 15 69, 29 69, 29 62" stroke="#71717a" strokeWidth="2.2" fill="none" />
            <rect x="19" y="65" width="6" height="5" rx="1.5" fill="#52525b" stroke="#27272a" strokeWidth="0.75" />

            {/* Swivel U-hook */}
            <path
              d="M 20 69 L 20 76 C 20 83, 24 83, 24 76 L 24 69"
              stroke="#d4d4d8"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          {/* ID Card Body */}
          <div className="relative -mt-3.5 w-full overflow-hidden rounded-[24px] bg-[#0d0d0c] text-[#151312] shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
            {/* Sleek Dark Obsidian Metallic Header + Micro Dots (no green gradient) */}
            <div
              className="relative h-36 w-full overflow-hidden"
              style={{
                background:
                  'linear-gradient(125deg, #2a2927 0%, #1a1918 32%, #0e0d0d 66%, #161514 100%)',
              }}
            >
              {/* Crisp uniform micro-dot grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(255, 255, 255, 0.22) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              />
              {/* Soft diagonal glossy sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(118deg, transparent 28%, rgba(255,255,255,0.09) 46%, transparent 62%)',
                }}
              />

              {/* ID Card Punch Slot */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-2.5 z-30 flex h-2.5 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-[#09090b] shadow-inner ring-1 ring-white/15"
              >
                <span className="h-1 w-7 rounded-full bg-zinc-800" />
              </div>
            </div>

            {/* White Lower Card Section */}
            <div className="relative bg-white pb-5 pt-[1px]">
              {/* Circular Avatar */}
              <div className="relative z-20 -mt-[73px] flex justify-center">
              <div className="relative h-36 w-36 rounded-full border-4 border-white bg-[#9CE231] ring-4 ring-[#9CE231]/25 shadow-[0_12px_30px_rgba(21,19,18,0.22)]">
                <div className="relative h-full w-full overflow-hidden rounded-full">
                  <Image
                    src={profileData.avatar}
                    alt="Mahtab Hussain — Full-Stack Web Developer in Lahore"
                    fill
                    priority
                    draggable={false}
                    sizes="144px"
                    className="object-cover object-[50%_26%]"
                  />
                </div>
                {/* Orbiting #9CE231 Dot around the Circular Portrait */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 animate-[spin_6s_linear_infinite]"
                >
                  <span className="absolute left-1/2 top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#9CE231] shadow-[0_0_10px_rgba(156,226,49,0.85)]" />
                </div>
              </div>
            </div>

            {/* Identity & Role */}
            <div className="relative z-10 mt-3.5 px-5 text-center">
              <h2 className="font-display text-xl font-bold tracking-tight text-[#151312] sm:text-2xl">
                {profileData.name}
              </h2>
              <p className="mt-1.5 inline-block rounded-full border border-zinc-200/90 bg-zinc-50 px-3 py-0.5 text-[11px] font-semibold tracking-wide text-zinc-600">
                {profileData.role}
              </p>
              <div className="mt-3 h-px w-full bg-zinc-200/75" />
              <p className="mt-2.5 text-[13px] leading-relaxed text-zinc-600">
                Building reliable web products from frontend to backend, from idea
                to production.
              </p>

              {/* Clean Studio ID Meta Strip */}
              <div className="mt-3.5 grid grid-cols-2 divide-x divide-zinc-200/80 rounded-2xl border border-zinc-200/80 bg-zinc-50/90 py-2 text-left">
                <div className="px-3">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
                    Location
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#151312]">
                    Lahore, PK
                  </p>
                </div>
                <div className="px-3">
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-zinc-400">
                    Status
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[#151312]">
                    <span className="relative flex h-2.5 w-2.5 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9CE231] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9CE231]" />
                    </span>
                    Available
                  </p>
                </div>
              </div>
            </div>

              {/* Social Icon Row */}
              <div className="relative z-10 mx-5 mt-3.5 flex items-center justify-center gap-2.5 pt-1">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-[#151312] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9CE231] hover:bg-[#9CE231] hover:shadow-sm"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-[#151312] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9CE231] hover:bg-[#9CE231] hover:shadow-sm"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  aria-label="Email"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 text-[#151312] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9CE231] hover:bg-[#9CE231] hover:shadow-sm"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle interactive hint (desktop only) */}
        <p className="mt-2.5 hidden text-center text-[11px] font-medium tracking-wide text-zinc-500 lg:block">
          Drag or click the card
        </p>
      </div>
    </aside>
  );
}
