import { Eye } from "lucide-react";
import type { RequestRow } from "@/types/owner";
import { Badge } from "../../../components/common";
import { useOwner } from "../../components/owner-provider";
import { money, displayDate, slotTime } from "@/lib/player";

export default function BookingTable({ rows }: { rows: RequestRow[] }) {
  const { inspect } = useOwner();

  return (
    <table className="dash-table records owner-table">
      <thead>
        <tr>
          {[
            "Booking ID",
            "Player",
            "Turf",
            "Date",
            "Slot",
            "Amount",
            "Payment",
            "Status",
            "Details",
          ].map((x) => (
            <th key={x}>{x}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((b) => (
          <tr key={b.id}>
            <td>
              <button className="record-id" onClick={() => inspect(b)}>
                #{b.id}
              </button>
            </td>
            <td className="record-venue">
              <strong>{b.player.name}</strong>
            </td>
            <td data-label="Turf">{b.venue}</td>
            <td data-label="Date">{displayDate(b.date)}</td>
            <td data-label="Slot">{slotTime(b.start, b.duration)}</td>
            <td data-label="Amount">{money(b.amount)}</td>
            <td data-label="Payment">
              <Badge value={b.payment} />
            </td>
            <td data-label="Booking">
              <Badge value={b.status} />
            </td>
            <td className="record-actions">
              <button
                className="dash-icon"
                aria-label={"View " + b.id}
                onClick={() => inspect(b)}
              >
                <Eye size={18} />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
