"use client";

import { useLoginHref } from "@/hooks/use-login-href";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import {
  formatSlotRange,
  slotPrice,
  getDhakaDateTime,
  subscribeToClock,
} from "@/lib/date-time";
import type { TurfProps, TurfSlot } from "@/types/turfs";
import styles from "../details.module.css";

import type { AuthUser } from "@/types/auth";
import type { useBookingHold } from "@/hooks/api/player/bookings";
import { authError } from "@/services/auth.service";

type Props = TurfProps & {
  user: AuthUser | null | undefined;
  create: ReturnType<typeof useBookingHold>["create"];
};

function slotStatus(slot: TurfSlot, expired: boolean) {
  if (expired) return "Past";
  if (slot.available) return "Available";
  if (slot.held) return "On hold";
  return slot.blocked ? "Blocked" : "Booked";
}

export default function SlotPicker({ turf, user, create }: Props) {
  const loginHref = useLoginHref("#slots");
  const clock = useSyncExternalStore(
    subscribeToClock,
    getDhakaDateTime,
    () => null,
  );

  const [chosenDate, setDate] = useState("");
  const [selected, setSelected] = useState("");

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
    create.reset();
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

          if (!slot || user?.role !== "PLAYER" || create.isPending) return;
          const form = new FormData(e.currentTarget);
          create.mutate({
            turfId: turf.id,
            key: selected,
            duration,
            price: slot.price ?? slotPrice(turf.price, duration),
            phone: String(form.get("phone")).trim(),
          });
        }}
        onChange={() => {
          if (create.isError) create.reset();
        }}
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
            disabled={create.isPending}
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
            On hold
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

                        const status = slotStatus(s, expired);

                        return (
                          <label
                            key={s.time}
                            title={status}
                            data-held={s.held && !expired}
                          >
                            <input
                              type="radio"
                              name="time"
                              value={s.time}
                              checked={slot === s}
                              disabled={disabled || create.isPending}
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
        {selected && !slot && !create.error && (
          <p role="status" className="mb-3 text-sm text-amber-800">
            Your selected time is no longer available. Choose another slot.
          </p>
        )}
        {create.error && (
          <p role="alert" className="mb-3 text-sm text-red-700">
            {authError(create.error)}
          </p>
        )}
        {!user ? (
          <Link
            className="block rounded-lg bg-lime-brand text-center p-3 font-heading"
            href={loginHref}
          >
            Sign in to book
          </Link>
        ) : user.role !== "PLAYER" ? (
          <p className="text-sm text-slate-600">
            Sign in with a player account to book this slot.
          </p>
        ) : (
          slot && (
            <>
              <div className={styles.contact}>
                <label>
                  Name
                  <input value={user.name} readOnly />
                </label>
                <label>
                  Phone number
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    defaultValue={user.phone ?? ""}
                    required
                    maxLength={25}
                    placeholder="Your phone number"
                  />
                </label>
              </div>
              <p className="mb-3 text-sm text-slate-600">
                Hold this slot for up to 5 minutes or until kickoff. Pay
                securely with Stripe during your hold.
              </p>
              <button type="submit" disabled={create.isPending}>
                {create.isPending ? "Holding…" : "Hold slot"}{" "}
                <ArrowRight size={19} />
              </button>
            </>
          )
        )}
        <p className="mt-3 text-center text-sm text-slate-500">
          All times are in Dhaka time.
        </p>
      </form>
    </section>
  );
}
