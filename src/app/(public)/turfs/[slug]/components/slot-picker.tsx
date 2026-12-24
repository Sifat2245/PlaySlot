"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowRight, CalendarDays, Check, Clock3 } from "lucide-react";
import {
  formatSlotRange,
  slotPrice,
  getDhakaDateTime,
  subscribeToClock,
} from "@/lib/date-time";
import type { TurfProps } from "@/types/turfs";
import styles from "../details.module.css";

export default function SlotPicker({ turf }: TurfProps) {
  const clock = useSyncExternalStore(
    subscribeToClock,
    getDhakaDateTime,
    () => null,
  );

  const [chosenDate, setDate] = useState("");
  const [selected, setSelected] = useState("");
  const [preview, setPreview] = useState(false);

  const [today, currentTime] = (clock ?? "").split(" ");
  const schedule = turf.schedule ?? {};
  const nextAvailable = Object.keys(schedule).find(
    (day) =>
      day >= today &&
      schedule[day].some(
        (slot) => slot.available && (day !== today || slot.time > currentTime),
      ),
  );

  const date =
    chosenDate && chosenDate >= today ? chosenDate : nextAvailable || today;
  const slots = schedule[date] ?? [];

  const available = slots.filter(
    (s) => s.available && (date !== today || s.time > currentTime),
  );

  const slot = available.find((s) => date + "T" + s.time === selected);
  const duration = slot?.duration ?? turf.duration ?? 60;

  const price = (slot?.price ?? slotPrice(turf.price, duration)).toLocaleString(
    "en-US",
  );

  const groups = [
    { label: "Morning", slots: slots.filter((s) => s.time < "12:00") },
    {
      label: "Afternoon & evening",
      slots: slots.filter((s) => s.time >= "12:00"),
    },
  ];

  function changeDate(value: string) {
    setDate(value);
    setSelected("");
    setPreview(false);
  }

  return (
    <section className={styles.panel} aria-labelledby="slot-title">
      <div className={styles.title}>
        <h2 id="slot-title">Book a slot</h2>
        <div>
          <strong>৳{price}</strong> / {duration} min
        </div>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();

          if (slot) setPreview(true);
        }}
        onChange={() => setPreview(false)}
      >
        <div className={styles.date}>
          <label htmlFor="booking-date">
            <CalendarDays size={18} /> Match date
          </label>
          <input
            id="booking-date"
            name="date"
            type="date"
            required
            min={today}
            max={turf.lastDate}
            value={date}
            onChange={(e) => changeDate(e.target.value)}
          />
        </div>
        <div className={styles.legend}>
          <span>
            <i />
            Available
          </span>
          <span>
            <i />
            Selected
          </span>
          <span>
            <i />
            Unavailable
          </span>
        </div>
        {!clock ? (
          <p className="py-16" role="status">
            Loading slots…
          </p>
        ) : (
          <>
            {groups.map(
              (group) =>
                group.slots.length > 0 && (
                  <fieldset key={group.label}>
                    <legend>{group.label}</legend>
                    <div className={styles.slots}>
                      {group.slots.map((s) => {
                        const expired = date === today && s.time <= currentTime;
                        const disabled = !s.available || expired;

                        const status = expired
                          ? "Past"
                          : !s.available
                            ? s.blocked
                              ? "Blocked"
                              : "Booked"
                            : "Available";

                        return (
                          <label key={s.time} title={status}>
                            <input
                              type="radio"
                              name="time"
                              value={s.time}
                              checked={slot === s}
                              disabled={disabled}
                              onChange={() => setSelected(date + "T" + s.time)}
                            />
                            <b>
                              {formatSlotRange(
                                s.time,
                                s.duration ?? turf.duration,
                              )}
                            </b>
                            {s.available &&
                              (s.price || s.duration !== turf.duration) && (
                                <small>
                                  ৳
                                  {s.price ?? slotPrice(turf.price, s.duration)}
                                </small>
                              )}
                            <span>{slot === s ? "Selected" : status}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                ),
            )}
            {available.length === 0 && (
              <p role="status" className="mt-4 text-sm text-slate-600">
                No slots available. Choose another date.{" "}
                {!nextAvailable && (
                  <Link className="underline" href="/turfs">
                    Explore other turfs
                  </Link>
                )}
              </p>
            )}
          </>
        )}
        <div className={styles.summary} aria-live="polite">
          <Clock3 size={17} />
          {slot
            ? formatSlotRange(slot.time, duration)
            : "Select a time slot"}{" "}
          <b>{slot ? "৳" + price : "—"}</b>
        </div>
        {slot && (
          <div className={styles.contact}>
            <label>
              Name
              <input
                name="name"
                autoComplete="name"
                required
                placeholder="Your name"
              />
            </label>
            <label>
              Phone number
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                placeholder="Your phone number"
              />
            </label>
          </div>
        )}
        <button type="submit" disabled={!slot}>
          Preview booking <ArrowRight size={19} />
        </button>
        {preview && slot && (
          <output className="mt-4 block text-sm">
            <Check className="inline text-olive" size={18} /> {turf.name} ·{" "}
            {date} · {formatSlotRange(slot.time, duration)} · ৳{price}. No
            reservation was sent.
          </output>
        )}
        <p className="mt-3 text-center text-sm text-slate-500">
          All times are in Dhaka time.
        </p>
      </form>
    </section>
  );
}
