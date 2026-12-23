import Pagination from "@/components/pagination";
import type { Results, BookingFilters } from "@/types/owner";
import { useReport } from "../../components/api";
import { LoadState } from "../../../components/common";
import BookingTable from "./booking-table";

export default function BookingResults({
  filters,
  onPage,
}: {
  filters: Partial<BookingFilters>;
  onPage: (page: number) => void;
}) {
  const { data, isError, refetch } = useReport<Results>("bookings", filters);

  if (!data) return <LoadState failed={isError} retry={refetch} />;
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
