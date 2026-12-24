import { Skeleton } from "@/components/skeleton";

export default function SlotsSkeleton({
  gridOnly = false,
}: {
  gridOnly?: boolean;
}) {
  return (
    <div
      role="status"
      aria-label="Loading available slots"
      className={gridOnly ? "" : "grid gap-5 p-5"}
    >
      {!gridOnly && (
        <>
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-12" />
          <Skeleton className="h-4 w-2/3" />
        </>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Array.from({ length: 9 }, (_, i) => (
          <Skeleton key={i} className="h-16" />
        ))}
      </div>
    </div>
  );
}
