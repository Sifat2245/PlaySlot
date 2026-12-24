import { Lines, Panel, Skeleton } from "@/components/skeleton";
import { HeadingSkeleton } from "../../components/skeletons";

export default function ProfileSkeleton() {
  return (
    <>
      <HeadingSkeleton />
      <Panel>
        <div className="flex items-center gap-4">
          <Skeleton className="size-20 rounded-full" />
          <Lines />
          <Skeleton className="h-10 w-20" />
        </div>
        <div className="grid gap-7 sm:grid-cols-2">
          {Array.from({ length: 6 }, (_, i) => (
            <Lines key={i} />
          ))}
        </div>
      </Panel>
      <Panel>
        <Skeleton className="h-6 w-44" />
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex justify-between gap-5">
            <Lines />
            <Skeleton className="h-10 w-28" />
          </div>
        ))}
      </Panel>
    </>
  );
}
