import { RowsSkeleton } from "../../../components/skeletons";
import Pagination from "@/components/pagination";
import type { BookingFilters } from "@/types/owner";
import { useOwnerBookings } from "@/hooks/api/owner/bookings";
import { LoadError } from "../../../components/common";
import BookingTable from "./booking-table";

export default function BookingResults({
  filters,
  onPage,
}: {
  filters: Partial<BookingFilters>;
  onPage: (page: number) => void;
}) {
  const { data, isError, refetch } = useOwnerBookings(filters);

  if (!data) return isError ? <LoadError retry={refetch} /> : <RowsSkeleton />;
  if (!data.total) return <div className="dash-empty">No bookings found.</div>;

  return (
    <>
      <BookingTable rows={data.items} />
      <div className="dash-pages">
        <span>{data.total} bookings</span>
        <Pagination
          page={data.page}
          totalPages={data.pages}
          onPageChange={onPage}
          label="Owner booking pages"
        />
      </div>
    </>
  );
}
