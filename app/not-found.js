import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[#0A0A0A]">
        404
      </span>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        The requested portfolio page or case study could not be found.
      </p>
      <Link
        href="/"
        className="btn-sweep-primary mt-6 px-5 py-2.5 text-xs"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
