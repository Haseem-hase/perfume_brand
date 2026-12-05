import Link from "next/link";

export default function PerfumeNotFound() {
  return (
    <main className="min-h-screen bg-white px-6 py-24 text-center">
      <div className="mx-auto max-w-md space-y-4">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8A9F6A]">
          404
        </p>
        <h1 className="text-3xl font-bold uppercase tracking-tight text-neutral-900 md:text-4xl">
          Fragrance Not Found
        </h1>
        <p className="text-sm text-neutral-500">
          This perfume could not be found or is currently unavailable.
        </p>
        <div className="pt-4">
          <Link
            href="/collections"
            className="inline-flex h-11 items-center justify-center rounded-full bg-[#8A9F6A] px-8 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90"
          >
            Back to Collection
          </Link>
        </div>
      </div>
    </main>
  );
}
