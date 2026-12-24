import { SlotFieldSkeleton } from "../../../../components/skeletons";
import { useState } from "react";
import { freeStarts, operating } from "@/lib/owner/time";
import type { CalendarCell, Venue } from "@/types/owner";
import { formatSlotRange, slotPrice } from "@/lib/date-time";
import { useSlots, useUpdateSlots } from "@/hooks/api/owner/slots";
import { useOwner } from "../../../components/owner-provider";
import { Problem } from "../../../components/shared";

type Props = {
  turf: Venue;
  initial: string;
  now: string;
  last: string;
  slot?: CalendarCell;
  done: (date: string) => void;
  remove: () => void;
};

export default function SlotForm({
  turf,
  initial,
  slot,
  now,
  last,
  done,
  remove,
}: Props) {
  const { today, notify } = useOwner();
  const initialDate = initial.slice(0, 10);

  const [date, choose] = useState(
    initialDate >= today && initialDate <= last ? initialDate : today,
  );

  const { data, isError } = useSlots(turf.id, date);

  const change = useUpdateSlots((message) => {
    notify(message);
    done(date);
  });

  const options = freeStarts(turf, date, data ?? {})
    .map((h) => date + "T" + h)
    .filter((k) => k > now && operating(turf, k) && data && !data[k]);

  return (
    <form
      className="dash-form"
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);

        change.mutate({
          action: slot ? "edit" : "create",
          id: turf.id,
          key: slot ? initial : String(form.get("key")),
          price: Number(form.get("price")),
        });
      }}
    >
      {!slot && (
        <>
          <label>
            Slot date
            <input
              type="date"
              min={today}
              max={last}
              value={date}
              onChange={(e) => {
                if (e.target.value) choose(e.target.value);
              }}
              required
            />
          </label>
          {!data && !isError ? (
            <SlotFieldSkeleton />
          ) : options.length ? (
            <label>
              Time slot
              <select key={date} name="key" defaultValue={initial}>
                {options.map((k) => (
                  <option key={k} value={k}>
                    {formatSlotRange(k.slice(11), turf.duration)}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <p role="status">
              {isError
                ? "Unable to load availability."
                : "No empty slots on this date. Select a different day."}
            </p>
          )}
        </>
      )}
      <label>
        Slot price (৳)
        <input
          type="number"
          name="price"
          min={1}
          max={24000000}
          required
          defaultValue={
            slot?.price ??
            slotPrice(turf.price, slot?.duration ?? turf.duration)
          }
        />
      </label>
      <Problem error={change.error} />
      <div className="dash-actions">
        <button
          className="dash-button"
          disabled={change.isPending || (!slot && !options.length)}
        >
          {slot ? "Save changes" : "Create slot"}
        </button>
        {slot && (
          <button className="dash-button danger" type="button" onClick={remove}>
            Delete slot
          </button>
        )}
      </div>
    </form>
  );
}
