import { Panel, VenueSkeletons } from "@/components/skeleton";
import { FilterSkeleton, HeadingSkeleton } from "../../../components/skeletons";

export default function MyTurfsSkeleton() {
  return (
    <>
      <HeadingSkeleton />
      <Panel>
        <FilterSkeleton />
      </Panel>
      <VenueSkeletons actions={4} />
    </>
  );
}
