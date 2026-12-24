import { bookingLabel } from "@/lib/player";
import { X } from "lucide-react";
import type { BookingFilters } from "@/types/owner";
import { TurfSelect } from "../../components/shared";
import { useOwner } from "../../components/owner-provider";

export default function Filters({
  filters: f,
  update,
  reset,
}: {
  filters: BookingFilters;
  update: (part: Partial<BookingFilters>) => void;
  reset: () => void;
}) {
  const { counts } = useOwner();

  return (
    <>
      <div className="history-tabs" role="group" aria-label="Booking status">
        {[
          "",
          ...Object.keys(counts).filter((s) => s !== "Rejected" || counts[s]),
        ].map((s) => (
          <button
            key={s}
            aria-pressed={f.status === s}
            onClick={() => update({ status: s })}
          >
            {bookingLabel(s) || "All bookings"}
          </button>
        ))}
      </div>
      <div className="history-filters owner-filters">
        <label className="history-search">
          Search
          <input
            type="search"
            placeholder="Booking ID, player or phone"
            value={f.q}
            onChange={(e) => update({ q: e.target.value })}
          />
        </label>
        <TurfSelect all value={f.turf} onChange={(turf) => update({ turf })} />
        <label>
          Booking date
          <input
            type="date"
            value={f.date}
            onChange={(e) => update({ date: e.target.value })}
          />
        </label>
        <label>
          Payment
          <select
            value={f.payment}
            onChange={(e) => update({ payment: e.target.value })}
          >
            <option value="">All payments</option>
            {["Paid", "Unpaid", "Refund pending", "Refunded"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select
            value={f.sort}
            onChange={(e) => update({ sort: e.target.value })}
          >
            <option value="latest">Latest</option>
            <option value="oldest">Oldest</option>
          </select>
        </label>
        <button
          aria-label="Reset filters"
          className="dash-icon"
          onClick={reset}
        >
          <X size={17} />
        </button>
      </div>
    </>
  );
}
