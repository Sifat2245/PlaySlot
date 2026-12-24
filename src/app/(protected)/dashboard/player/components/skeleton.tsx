import { Lines, Panel, Skeleton } from "@/components/skeleton";
import {
  HeadingSkeleton,
  StatsSkeleton,
  RowsSkeleton,
} from "../../components/skeletons";

export default function PlayerSkeleton() {
  return (
    <>
      <HeadingSkeleton />
      <StatsSkeleton count={4} />
      <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        <Skeleton className="min-h-72 rounded-2xl" />
        <Panel>
          <Skeleton className="h-6 w-32" />
          {[1, 2, 3].map((n) => (
            <div key={n} className="flex items-center gap-3 py-2">
              <Skeleton className="size-10" />
              <Lines />
            </div>
          ))}
        </Panel>
      </div>
      <Panel>
        <Skeleton className="h-6 w-44" />
        <RowsSkeleton rows={5} />
      </Panel>
    </>
  );
}
