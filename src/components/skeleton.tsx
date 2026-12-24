import type { ReactNode } from "react";

export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`rounded-lg bg-slate-200 motion-safe:animate-pulse ${className}`}
    />
  );
}

export function Panel({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-w-0 content-start gap-5 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
      {children}
    </div>
  );
}

export function Lines() {
  return (
    <div className="grid flex-1 gap-2">
      <Skeleton className="h-4 w-3/5 max-w-60" />
      <Skeleton className="h-3 w-4/5 max-w-80" />
    </div>
  );
}

export function VenueSkeletons({
  count = 3,
  actions = 2,
}: {
  count?: number;
  actions?: number;
}) {
  return (
    <div role="status" aria-label="Loading turfs" className="grid gap-5">
      {Array.from({ length: count }, (_, i) => (
        <Panel key={i}>
          <div className="flex items-center gap-4">
            <Skeleton className="size-14 rounded-full" />
            <Lines />
            <Skeleton className="hidden h-6 w-24 sm:block" />
          </div>
          <div className="grid grid-cols-2 divide-x divide-slate-200 py-2">
            {[0, 1].map((n) => (
              <div key={n} className="flex items-center justify-center gap-3">
                <Skeleton className="hidden size-10 sm:block" />
                <div className="grid gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
            ))}
          </div>
          <div
            className={
              actions === 4
                ? "grid grid-cols-2 gap-2 md:grid-cols-4"
                : "grid grid-cols-2 gap-2"
            }
          >
            {Array.from({ length: actions }, (_, j) => (
              <Skeleton key={j} className="h-11" />
            ))}
          </div>
        </Panel>
      ))}
    </div>
  );
}
