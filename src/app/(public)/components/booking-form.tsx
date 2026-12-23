"use client";
import type { BookingFormValues } from "@/types/home";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { TurfProps } from "@/types/turfs";
export default function BookingForm({ turf }: TurfProps) {
  const { name, players: size, price, slots } = turf;
  const [summary, setSummary] = useState("");
  const { register, handleSubmit } = useForm<BookingFormValues>();
  return (
    <form
      onChange={() => setSummary("")}
      onSubmit={handleSubmit((data) =>
        setSummary(
          "Demo only — " +
            name +
            " on " +
            data.date +
            " at " +
            data.time +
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
          {...register("date")}
        />
      </label>
      <label>
        Format
        <input readOnly value={size + "-a-side (60 min)"} />
      </label>
      <fieldset>
        <legend>Select time slot</legend>
        <div>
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
