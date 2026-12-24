import {
  ChartSkeleton,
  HeadingSkeleton,
  StatsSkeleton,
} from "../../components/skeletons";

export default function AdminSkeleton() {
  return (
    <>
      <HeadingSkeleton />
      <StatsSkeleton count={8} />
      <div className="grid gap-5 lg:grid-cols-2">
        <ChartSkeleton />
        <ChartSkeleton />
        <ChartSkeleton ring />
        <ChartSkeleton ring />
      </div>
    </>
  );
}
