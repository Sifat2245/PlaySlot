import { Lines, Panel, Skeleton } from "@/components/skeleton";

export function HeadingSkeleton() {
  return (
    <div
      className="grid gap-3"
      role="status"
      aria-label="Loading dashboard content"
    >
      <Skeleton className="h-9 w-3/5 max-w-60" />
      <Skeleton className="h-4 w-4/5 max-w-80" />
    </div>
  );
}

export function StatsSkeleton({ count }: { count: number }) {
  return (
    <div
      className={`grid grid-cols-2 gap-3 sm:gap-4 ${count === 3 || count === 6 ? "md:grid-cols-3" : "xl:grid-cols-4"}`}
    >
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6"
        >
          <div className="grid flex-1 gap-3">
            <Skeleton className="h-3 w-4/5 max-w-28" />
            <Skeleton className="h-7 w-1/2 max-w-20" />
          </div>
          <Skeleton className="hidden size-10 sm:block" />
        </div>
      ))}
    </div>
  );
}

export function ChartSkeleton({ ring = false }: { ring?: boolean }) {
  return (
    <Panel>
      <Skeleton className="h-5 w-40" />
      {ring ? (
        <div className="flex h-52 items-center gap-5">
          <div className="grid aspect-square w-2/5 max-w-48 place-items-center rounded-full bg-slate-200 motion-safe:animate-pulse">
            <div className="size-3/5 rounded-full bg-white" />
          </div>
          <Lines />
        </div>
      ) : (
        <div className="flex h-52 items-end gap-3 border-b border-slate-200">
          {["h-2/5", "h-3/5", "h-1/3", "h-2/3", "h-1/2", "h-5/6", "h-3/4"].map(
            (h) => (
              <Skeleton key={h} className={`flex-1 ${h}`} />
            ),
          )}
        </div>
      )}
    </Panel>
  );
}

export function FilterSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className={i === 0 ? "md:col-span-2" : ""}>
          <Skeleton className="mb-2 h-3 w-16" />
          <Skeleton className="h-11" />
        </div>
      ))}
    </div>
  );
}

export function RowsSkeleton({
  rows = 6,
  columns = 6,
}: {
  rows?: number;
  columns?: number;
}) {
  return (
    <div
      role="status"
      aria-label="Loading records"
      className="divide-y divide-slate-100"
    >
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-3 px-3 py-4 sm:gap-6">
          <Skeleton className="size-10 shrink-0" />
          <Lines />
          {Array.from({ length: columns - 2 }, (_, j) => (
            <Skeleton key={j} className="hidden h-3 min-w-0 flex-1 md:block" />
          ))}
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}

export function ListSkeleton({
  stats = 0,
  columns,
  tabs = false,
}: {
  stats?: number;
  columns: number;
  tabs?: boolean;
}) {
  return (
    <>
      <HeadingSkeleton />
      {stats > 0 && <StatsSkeleton count={stats} />}
      <Panel>
        {tabs && <Skeleton className="h-7 w-4/5 max-w-lg" />}
        <FilterSkeleton />
        <RowsSkeleton columns={columns} />
      </Panel>
    </>
  );
}

export function SlotFieldSkeleton() {
  return (
    <div role="status" aria-label="Loading time slots" className="grid gap-2">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-11" />
    </div>
  );
}
