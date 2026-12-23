import { Pencil, Check } from "lucide-react";
import { formatSlotRange, slotPrice } from "@/lib/date-time";
import { operating } from "@/lib/owner/time";

import { money } from "@/lib/player";
import type { CalendarCell, Venue } from "@/types/owner";
import { useOwner } from "../../../components/owner-provider";

type Props = {
  date: string;
  time: string;
  slot?: CalendarCell;
  now: string;
  last: string;
  turf: Venue;
  weekly: boolean;
  selected: boolean;
  toggle: (key: string) => void;
  open: (key: string) => void;
};

function state(s?: CalendarCell) {
  if (s?.booking?.status === "Pending")
    return s.booking.payment === "Paid" ? "Pending approval" : "Reserved";

  if (s?.booking) return "Booked";
  if (s?.reason) return "Blocked";

  return s ? "Available" : "Add slot";
}

export default function SlotCell({
  date,
  time,
  slot,
  now,
  last,
  turf,
  weekly,
  selected,
  toggle,
  open,
}: Props) {
  const { inspect } = useOwner();
  const key = date + "T" + time;

  const status = state(slot);
  const duration = slot?.duration ?? turf.duration;

  const past = key <= now;

  const disabled =
    !slot?.booking && (past || date > last || !operating(turf, key, duration));

  const label = disabled
    ? past
      ? "Past"
      : date > last
        ? "Outside window"
        : "Closed"
    : status;

  const available = !disabled && status === "Available";

  const detail =
    slot?.booking?.player.name ||
    slot?.reason ||
    (available ? money(slot?.price ?? slotPrice(turf.price, duration)) : "");

  return (
    <div
      className="slot-cell"
      data-state={disabled ? "" : status}
      data-selected={selected}
    >
      <button
        disabled={disabled}
        aria-pressed={available ? selected : undefined}
        aria-label={date + " " + time + " " + label}
        title={detail || label}
        onClick={() =>
          slot?.booking
            ? inspect(slot.booking)
            : available
              ? toggle(key)
              : open(key)
        }
      >
        {weekly ? (
          <small>{duration} min</small>
        ) : (
          <b>{formatSlotRange(time, duration)}</b>
        )}
        <span>
          {selected && <Check size={14} />}
          {label}
        </span>
        {!weekly && detail && <small>{detail}</small>}
      </button>
      {available && (
        <button
          className="slot-pencil"
          aria-label={"Edit " + key}
          onClick={() => open(key)}
        >
          <Pencil size={14} />
        </button>
      )}
    </div>
  );
}
