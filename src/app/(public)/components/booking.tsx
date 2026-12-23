"use client";
import { useState } from "react";
import { MapPin, Layers, Zap } from "lucide-react";
import { useForm } from "react-hook-form";

export type Turf = {
  id: string;
  name: string;
  area: string;
  surface: string;
  players: number;
  price: number;
  slots: { time: string; available: boolean }[];
};
export default function Booking({ turfs }: { turfs: Turf[] }) {
  const [selectedId, select] = useState<string>();
  const selected = turfs.find((turf) => turf.id === selectedId) ?? turfs[0];
  const [summary, setSummary] = useState("");
  const { register, handleSubmit, resetField } = useForm<{
    name: string;
    phone: string;
    date: string;
    time: string;
  }>();
  if (!selected)
    return (
      <section id="turfs" className="wrap block-space">
        <h2>No turfs available</h2>
      </section>
    );
  const { name, players: size, price, slots } = selected;
  return (
    <section id="turfs" className="wrap block-space">
      <small>Demo court booking</small>
      <h2>
        Reserve your <span>pitch</span>
      </h2>
      <div className="booking">
        <div className="choices">
          {turfs.map(({ id, name: title, area, surface, players, slots }) => (
            <button
              key={id}
              aria-pressed={selected.id === id}
              onClick={() => {
                select(id);
                setSummary("");
                resetField("time");
              }}
            >
              <b>{title}</b>
              <mark>
                {slots.some((slot) => slot.available)
                  ? "Available"
                  : "Fully booked"}
              </mark>
              <span>
                <MapPin />
                {area}
                <Layers />
                {surface}
                <Zap />
                {players}-a-side
              </span>
            </button>
          ))}
        </div>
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
                event.currentTarget.min = new Date().toLocaleDateString(
                  "sv-SE",
                );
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
          <button disabled={!slots.some((slot) => slot.available)}>
            Preview booking
          </button>
          <output aria-live="polite">{summary}</output>
        </form>
      </div>
    </section>
  );
}
