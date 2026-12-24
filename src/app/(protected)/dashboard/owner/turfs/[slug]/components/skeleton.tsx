import { Lines, Panel, Skeleton } from "@/components/skeleton";
import { HeadingSkeleton } from "../../../../components/skeletons";

export function SlotGridSkeleton() {
  return (
    <Panel>
      <Skeleton className="h-6 w-24" />
      <div
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        role="status"
        aria-label="Loading schedule"
      >
        {Array.from({ length: 9 }, (_, i) => (
          <div
            key={i}
            className="grid gap-4 rounded-xl border border-slate-200 p-4"
          >
            <Lines />
            <Skeleton className="h-5 w-16" />
          </div>
        ))}
      </div>
    </Panel>
  );
}

export default function SlotsSkeleton() {
  return (
    <>
      <HeadingSkeleton />
      <Panel>
        <Skeleton className="h-11 w-64 max-w-full" />
      </Panel>
      <SlotGridSkeleton />
    </>
  );
}
