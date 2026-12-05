"use client";

import Link from "next/link";

interface PerfumeErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PerfumeDetailError({ reset }: PerfumeErrorProps) {
  return (
    <main className="min-h-screen bg-white px-6 py-24 text-center">
      <div className="mx-auto max-w-md space-y-4">
        <h1 className="text-2xl font-bold uppercase tracking-tight text-neutral-900">
          Unable to load fragrance
        </h1>
        <p className="text-sm text-neutral-500">
          We couldn&apos;t retrieve this fragrance right now. Please try again.
        </p>
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-10 items-center justify-center rounded-full bg-[#8A9F6A] px-6 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90"
          >
            Retry
          </button>
          <Link
            href="/collections"
            className="inline-flex h-10 items-center justify-center rounded-full border border-neutral-300 px-6 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-700 transition-colors hover:border-neutral-900"
          >
            Collections
          </Link>
        </div>
      </div>
    </main>
  );
}
