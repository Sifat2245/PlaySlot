import type { OwnerStore, Slot, Venue } from "@/types/owner";
import { minutes } from "../date-time";
import {
  bookingKey,
  dayOf,
  freeStarts,
  occupies,
  shift,
  slotStarts,
} from "./time";

type Schedule = Pick<Venue, "days" | "open" | "close" | "duration">;

export function generate(
  store: OwnerStore,
  t: Venue,
  now: string,
  {
    hours = t,
    firstDay = now.slice(0, 10),
  }: { hours?: Schedule; firstDay?: string } = {},
) {
  const { days, open, close, duration } = hours;

  if (
    open < t.open ||
    close > t.close ||
    days.some((day) => !t.days.includes(day))
  )
    throw Error("Choose days and times within the turf’s operating hours.");

  const today = now.slice(0, 10);
  const end = shift(today, t.horizon);
  const slots = store.slots[t.id];
  const byDate = new Map<string, Record<string, Slot>>();

  for (
    let date = firstDay < today ? today : firstDay;
    date < end;
    date = shift(date, 1)
  ) {
    if (days.includes(dayOf(date))) byDate.set(date, {});
  }

  for (const booking of store.bookings) {
    const day = byDate.get(booking.date);

    if (day && booking.turfId === t.id && occupies(booking))
      day[bookingKey(booking)] = { duration: booking.duration };
  }

  const starts = new Set(slotStarts(hours));
  const fullDay = open === t.open && close === t.close;

  for (const [key, slot] of Object.entries(slots)) {
    const day = byDate.get(key.slice(0, 10));

    if (!day || day[key]) continue;

    const time = key.slice(11);
    // A full schedule edit can move opening or closing past an old slot.
    const inRange =
      time >= open && minutes(time) + slot.duration <= minutes(close);

    if (
      key > now &&
      !slot.reason &&
      slot.price === undefined &&
      (fullDay || inRange) &&
      (slot.duration !== duration || !starts.has(time))
    ) {
      delete slots[key];
    } else day[key] = slot;
  }

  let count = 0;

  for (const [date, day] of byDate) {
    for (const start of freeStarts(hours, date, day)) {
      const key = date + "T" + start;

      if (key <= now) continue;

      slots[key] = { duration };
      count++;
    }
  }

  return count;
}

export function rollBookingWindow(store: OwnerStore, now: string) {
  const today = now.slice(0, 10);

  if (store.scheduleDay >= today) return;
  // Only fill newly bookable days so manually removed slots stay removed.
  for (const t of store.turfs) {
    if (!t.deleted)
      generate(store, t, now, {
        firstDay: shift(store.scheduleDay, t.horizon),
      });
  }

  store.scheduleDay = today;
}
