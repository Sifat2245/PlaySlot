import { Panel, Skeleton } from "@/components/skeleton";
import { HeadingSkeleton } from "../../../../components/skeletons";

export default function TurfFormSkeleton() {
  return (
    <>
      <HeadingSkeleton />
      {[6, 4].map((n) => (
        <Panel key={n}>
          <Skeleton className="h-6 w-40" />
          <div className="grid gap-5 sm:grid-cols-2">
            {Array.from({ length: n }, (_, i) => (
              <div key={i}>
                <Skeleton className="mb-2 h-3 w-24" />
                <Skeleton className="h-11" />
              </div>
            ))}
          </div>
          <Skeleton className="h-28" />
        </Panel>
      ))}
    </>
  );
}
