'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function ServiceFaqs({ faqs }) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!faqs?.length) return null;

  return (
    <div className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
      {faqs.map((faq, index) => {
        const isOpen = activeIndex === index;

        return (
          <div
            key={faq.q}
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
            className={`group cursor-pointer overflow-hidden px-2 py-5 transition-colors duration-300 sm:px-3 ${
              isOpen ? 'bg-white/[0.03]' : 'hover:bg-white/[0.03]'
            }`}
          >
            <div className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between gap-4">
                <h3
                  className={`text-sm font-semibold transition-colors duration-200 group-hover:text-[#9CE231] sm:text-base ${
                    isOpen ? 'text-[#9CE231]' : 'text-white'
                  }`}
                >
                  {faq.q}
                </h3>

                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? 'rotate-180 border-[#9CE231] bg-[#9CE231] text-[#151312]'
                      : 'border-white/10 text-zinc-400 group-hover:border-[#9CE231] group-hover:bg-[#9CE231] group-hover:text-[#151312]'
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </div>

              <div
                className={`grid transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? 'mt-3 grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
