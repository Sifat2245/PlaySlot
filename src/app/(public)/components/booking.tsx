"use client";
import { useState } from "react";
import { MapPin, Layers, Zap } from "lucide-react";
import { useForm } from "react-hook-form";

const turfs = [
  ["Turf Arena A1", "Mirpur", "Artificial turf", 5, 1200],
  ["Stadium Court B3", "Banani", "Hybrid grass", 7, 1800],
  ["Elite Pitch C2", "Uttara", "Natural grass", 11, 3000],
  ["Indoor Arena D1", "Dhanmondi", "Indoor turf", 5, 1400],
  ["Velocity Arena", "Gulshan", "Artificial turf", 7, 2200],
] as const;
const slots = [
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
];
export default function Booking() {
  const [index, select] = useState(0);
  const [name, , , size, price] = turfs[index];
  const [summary, setSummary] = useState("");
  const { register, handleSubmit, resetField } = useForm<{
    name: string;
    phone: string;
    date: string;
    time: string;
  }>();
  return (
    <section id="turfs" className="wrap block-space">
      <small>Demo court booking</small>
      <h2>
        Reserve your <span>pitch</span>
      </h2>
      <div className="booking">
        <div className="choices">
          {turfs.map(([title, area, surface, players], i) => (
            <button
              key={title}
              aria-pressed={index === i}
              onClick={() => {
                select(i);
                setSummary("");
                resetField("time");
              }}
            >
              <b>{title}</b>
              <mark>Available</mark>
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
              {slots.map((slot, i) => (
                <label key={slot}>
                  <input
                    type="radio"
                    required
                    value={slot}
                    disabled={(i + index) % 5 === 2}
                    {...register("time")}
                  />
                  {slot}
                </label>
              ))}
            </div>
          </fieldset>
          <p>
            Booking total <strong>৳{price}</strong>
          </p>
          <button>Preview booking</button>
          <output aria-live="polite">{summary}</output>
        </form>
      </div>
    </section>
  );
}
