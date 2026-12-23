import { useState } from "react";
import { CalendarDays } from "lucide-react";
import type { Venue } from "@/types/owner";
import Modal from "../../../components/modal";
import BookingResults from "../../bookings/components/booking-results";

export default function TurfBookings({
  turf,
  className,
}: {
  turf: Venue;
  className?: string;
}) {
  const [page, setPage] = useState(0);

  return (
    <>
      <button
        className={className}
        aria-haspopup="dialog"
        onClick={() => setPage(1)}
      >
        <CalendarDays size={16} />
        View bookings
      </button>
      {page > 0 && (
        <Modal
          title={turf.name + " bookings"}
          size="wide"
          close={() => setPage(0)}
        >
          <BookingResults filters={{ turf: turf.id, page }} onPage={setPage} />
        </Modal>
      )}
    </>
  );
}
