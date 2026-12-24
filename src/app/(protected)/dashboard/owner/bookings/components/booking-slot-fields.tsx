import { SlotFieldSkeleton } from "../../../components/skeletons";
import { Clock3 } from "lucide-react";
import type { CalendarCell } from "@/types/owner";
import { money, slotTime } from "@/lib/player";

type Props = {
  date: string;
  today: string;
  last: string;
  slots: CalendarCell[];
  slot?: CalendarCell;
  price?: number;
  changeDate: (date: string) => void;
  select: (key: string) => void;
  loading: boolean;
  failed: boolean;
  disabled: boolean;
};

export default function BookingSlotFields({
  date,
  today,
  last,
  slots,
  slot,
  price,
  changeDate,
  select,
  loading,
  failed,
  disabled,
}: Props) {
  return (
    <>
      <label>
        Booking date
        <input
          type="date"
          required
          value={date}
          min={today}
          max={last}
          disabled={disabled}
          onChange={(e) => changeDate(e.target.value)}
        />
      </label>
      {loading ? (
        <SlotFieldSkeleton />
      ) : (
        <label>
          Time slot (Dhaka)
          <select
            required
            value={slot?.key ?? ""}
            disabled={disabled || !slots.length || failed}
            onChange={(e) => select(e.target.value)}
          >
            <option value="">Select a time</option>
            {slots.map((s) => (
              <option key={s.key} value={s.key}>
                {slotTime(s.key.slice(11), s.duration)}
              </option>
            ))}
          </select>
        </label>
      )}
      {failed ? (
        <p className="span-full" role="alert">
          Unable to load slots. Try another date or reopen the form.
        </p>
      ) : !loading && !slots.length ? (
        <p className="span-full dash-help" role="status">
          No available slots on this date. Choose another day.
        </p>
      ) : slot && price ? (
        <div className="slot-preview span-full" aria-live="polite">
          <span className="inline-flex items-center gap-2">
            <Clock3 size={16} />
            {slot.duration} minutes
          </span>
          <strong>Total {money(price)}</strong>
        </div>
      ) : null}
    </>
  );
}
