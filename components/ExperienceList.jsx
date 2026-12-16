'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { aboutData } from '@/data/portfolioData';

export default function ExperienceList() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08] sm:mt-8">
      {aboutData.experience.map((exp, index) => {
        const hasHighlights = Array.isArray(exp.highlights) && exp.highlights.length > 0;
        const isOpen = hasHighlights && activeIndex === index;

        if (!hasHighlights) {
          return (
            <div
              key={`${exp.company}-${exp.role}`}
              className="px-2 py-5 sm:px-4 sm:py-6"
            >
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-2xl">
                  {exp.company}
                </h3>
                <p className="mt-1 text-xs font-medium text-zinc-300 sm:text-sm">
                  {exp.role}, {exp.period}
                </p>
              </div>
            </div>
          );
        }

        return (
          <div
            key={`${exp.company}-${exp.role}`}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') setActiveIndex(index);
            }}
            onClick={() => setActiveIndex(isOpen ? null : index)}
            role="button"
            tabIndex={0}
            aria-expanded={isOpen}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveIndex(isOpen ? null : index);
              }
            }}
            className={`group cursor-pointer px-2 py-5 transition-colors duration-300 sm:px-4 sm:py-6 ${
              isOpen ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'
            }`}
          >
            <div className="flex items-start justify-between gap-3 sm:items-center sm:gap-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <h3
                    className={`font-display text-lg font-bold tracking-tight transition-colors duration-200 sm:text-2xl ${
                      isOpen ? 'text-[#9CE231]' : 'text-white'
                    }`}
                  >
                    {exp.company}
                  </h3>
                  <span className="text-xs font-medium text-zinc-400">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-xs font-medium text-zinc-300 sm:text-sm">
                  {exp.role} · <span className="text-zinc-500">{exp.type}</span>
                </p>
              </div>

              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-9 sm:w-9 ${
                  isOpen
                    ? 'rotate-180 border-[#9CE231] bg-[#9CE231] text-[#151312]'
                    : 'border-white/10 text-zinc-400 group-hover:border-white/25 group-hover:text-white'
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </div>

            {/* Smooth Expand Highlights */}
            <div
              className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen
                  ? 'mt-4 grid-rows-[1fr] opacity-100'
                  : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <ul className="space-y-2 border-l-2 border-[#9CE231]/50 pl-3.5 text-xs leading-relaxed text-zinc-400 sm:pl-4 sm:text-sm">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9CE231] sm:mt-2" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
