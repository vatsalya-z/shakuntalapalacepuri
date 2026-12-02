/**
 * Route-Change & Suspense Loading UI (Server Component)
 * Next.js automatically renders this file while navigating between routes
 * or waiting for Suspense boundaries.
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading page content"
      className="min-h-[82svh] bg-ivory pt-24 pb-16 px-4 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-[1380px] space-y-10">
        {/* Top Semantic Indeterminate Spinner + Brand Status */}
        <div className="flex items-center gap-3.5">
          <progress aria-label="Loading" className="loading-spinner shrink-0" />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-terracotta">
              Shakuntala Palace Puri
            </p>
            <p className="text-sm font-medium text-obsidian">
              Preparing your page...
            </p>
          </div>
        </div>

        {/* Yahan apna content daalo: Route Skeleton Layout */}
        <div className="rounded-2xl bg-sand/70 border border-obsidian/8 p-6 sm:p-10 space-y-5 animate-pulse">
          <div className="h-3 w-36 rounded-full bg-obsidian/10" />
          <div className="h-10 sm:h-12 w-3/4 max-w-xl rounded-lg bg-obsidian/12" />
          <div className="h-4 w-full max-w-lg rounded-md bg-obsidian/8" />
          <div className="flex gap-3 pt-2">
            <div className="h-11 w-36 rounded-lg bg-brass/30" />
            <div className="h-11 w-36 rounded-lg bg-obsidian/10" />
          </div>
        </div>

        {/* 3-Column Card Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 animate-pulse">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="rounded-xl bg-alabaster border border-obsidian/8 overflow-hidden"
            >
              <div className="aspect-[4/3] w-full bg-sand/80" />
              <div className="p-5 space-y-3">
                <div className="h-3 w-24 rounded-full bg-obsidian/10" />
                <div className="h-6 w-4/5 rounded-md bg-obsidian/12" />
                <div className="h-4 w-full rounded-md bg-obsidian/8" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
