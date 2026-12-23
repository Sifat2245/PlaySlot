import { useState } from "react";
import { slotPrice, minutes, formatSlotRange } from "@/lib/date-time";
import { money } from "@/lib/player";
import { weekdays } from "@/lib/owner/options";
import type { VenueInput } from "@/types/owner";

export default function OperatingHours({
  turf: t,
  limit = false,
}: {
  turf: VenueInput;
  limit?: boolean;
}) {
  const [duration, setDuration] = useState(t.duration);
  const [open, setOpen] = useState(t.open);
  const [close, setClose] = useState(t.close);
  const span = minutes(close) - minutes(open);
  const fits = Number.isInteger(duration) && duration > 0 && duration <= span;

  return (
    <>
      <div className="operating-hours span-full">
        <label>
          Opening time
          <input
            type="time"
            name="open"
            required
            step={60}
            min={limit ? t.open : "00:00"}
            defaultValue={t.open}
            onChange={(e) => setOpen(e.target.value)}
          />
        </label>
        <label>
          Closing time
          <input
            type="time"
            name="close"
            required
            step={60}
            max={limit ? t.close : "23:59"}
            defaultValue={t.close}
            onChange={(e) => setClose(e.target.value)}
          />
        </label>
        <label>
          Duration (min)
          <input
            type="number"
            name="duration"
            required
            min={1}
            step={1}
            defaultValue={t.duration}
            onChange={(e) => setDuration(e.target.valueAsNumber)}
          />
        </label>
      </div>
      {limit && fits && (
        <p className="slot-preview span-full" aria-live="polite">
          <strong>{formatSlotRange(open, duration)}</strong>
          <span>{money(slotPrice(t.price, duration))} per slot</span>
        </p>
      )}
      <fieldset className="span-full">
        <legend>Operating days</legend>
        <div className="sport-options">
          {[6, 0, 1, 2, 3, 4, 5].map((day) => (
            <label key={day}>
              <input
                type="checkbox"
                name="days"
                value={day}
                disabled={limit && !t.days.includes(day)}
                defaultChecked={t.days.includes(day)}
              />
              {weekdays[day]}
            </label>
          ))}
        </div>
      </fieldset>
    </>
  );
}
