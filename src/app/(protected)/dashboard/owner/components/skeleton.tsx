import { Skeleton } from "@/components/skeleton";
import {
  ChartSkeleton,
  HeadingSkeleton,
  StatsSkeleton,
  RowsSkeleton,
} from "../../components/skeletons";

export default function OwnerSkeleton() {
  return (
    <>
      <HeadingSkeleton />
      <StatsSkeleton count={6} />
      <Skeleton className="h-16" />
      <div className="grid gap-5 lg:grid-cols-2">
        <ChartSkeleton />
        <ChartSkeleton ring />
      </div>
      <RowsSkeleton rows={3} />
    </>
  );
}
