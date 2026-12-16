'use client';

import { ArrowUp } from 'lucide-react';

export default function BackToTopButton() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="inline-flex items-center gap-1.5 font-medium text-zinc-400 transition-colors hover:text-[#9CE231]"
    >
      <span>Back to top</span>
      <ArrowUp className="h-3.5 w-3.5" />
    </button>
  );
}
