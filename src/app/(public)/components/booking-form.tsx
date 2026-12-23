"use client";

import { slotPrice, formatSlotRange } from "@/lib/date-time";
import type { BookingFormValues } from "@/types/home";
import { useState } from "react";
import { useWatch, useForm } from "react-hook-form";
import type { TurfProps } from "@/types/turfs";

export default function BookingForm({ turf }: TurfProps) {
  const { name, players: size } = turf;
  const [summary, setSummary] = useState("");

  const { register, handleSubmit, control, resetField } =
    useForm<BookingFormValues>();

  const date = useWatch({ control, name: "date" });
  const time = useWatch({ control, name: "time" });

  const slots =
    turf.schedule && date ? (turf.schedule[date] ?? []) : turf.slots;

  const selected = slots.find((s) => s.time === time);
  const duration = selected?.duration ?? turf.duration ?? 60;
  const price = selected?.price ?? slotPrice(turf.price, duration);

  return (
    <form
      id="quick-booking"
      onChange={() => setSummary("")}
      onSubmit={handleSubmit((data) =>
        setSummary(
          "Demo only — " +
            name +
            " on " +
            data.date +
            " at " +
            formatSlotRange(data.time, duration) +
            ". No reservation was sent.",
        ),
      )}
    >
      <h3>Book {name}</h3>
      <label>
        Name
        <input required placeholder="Your name" {...register("name")} />
      </label>
      <label>
        Phone number
        <input
          required
          type="tel"
          placeholder="Your phone number"
          {...register("phone")}
        />
      </label>
      <label>
        Date
        <input
          required
          type="date"
          onFocus={(event) => {
            event.currentTarget.min = new Date().toLocaleDateString("sv-SE");
          }}
          max={turf.lastDate}
          {...register("date", { onChange: () => resetField("time") })}
        />
      </label>
      <label>
        Format
        <input
          readOnly
          value={
            size +
            (turf.sport ? " players" : "-a-side") +
            " (" +
            duration +
            " min)"
          }
        />
      </label>
      <fieldset>
        <legend>Select time slot</legend>
        <div>
          {!slots.length && (
            <span className="col-span-full">No slots for this date.</span>
          )}
          {slots.map(({ time, available }) => (
            <label key={time}>
              <input
                type="radio"
                required
                value={time}
                disabled={!available}
                {...register("time")}
              />
              {time}
            </label>
          ))}
        </div>
      </fieldset>
      <p>
        Booking total <strong>৳{price}</strong>
      </p>
      <button
        className="disabled:opacity-50"
        disabled={!slots.some((slot) => slot.available)}
      >
        Preview booking
      </button>
      <output aria-live="polite">{summary}</output>
    </form>
  );
}
