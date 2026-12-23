import { slotPrice } from "../date-time";
import { generate } from "./generate";
import type { CalendarCell, OwnerStore, Venue, Command } from "@/types/owner";
import { bookingKey, freeStarts, occupies, operating, shift } from "./time";

export function calendar(
  store: OwnerStore,
  t: Venue,
  date: string,
  days: number,
) {
  const end = shift(date, days);
  const range = (key: string) => key >= date && key < end;
  const cells: Record<string, CalendarCell> = {};

  for (const [key, slot] of Object.entries(store.slots[t.id])) {
    if (range(key) && operating(t, key, slot.duration))
      cells[key] = { key, ...slot };
  }

  for (const b of store.bookings) {
    const key = bookingKey(b);

    if (b.turfId === t.id && occupies(b) && range(key))
      cells[key] = { key, booking: b, duration: b.duration };
  }

  return cells;
}

export function updateSlots(
  store: OwnerStore,
  t: Venue,
  c: Command,
  now: string,
) {
  if (c.action === "generate") {
    const n = generate(store, t, now, { hours: c });
    t.duration = c.duration;

    return n
      ? n + " new slots generated."
      : "Schedule updated. No new slots fit these hours.";
  }

  if (!("keys" in c || "key" in c)) throw Error("Unknown slot action.");

  const slots = store.slots[t.id];

  const busy = new Set(
    store.bookings
      .filter((b) => b.turfId === t.id && occupies(b))
      .map(bookingKey),
  );

  const keys = c.action === "block" ? c.keys : [c.key];
  const free = new Map<string, Set<string>>();

  for (const key of keys) {
    const slot = slots[key];

    if (
      key <= now ||
      key.slice(0, 10) > shift(now.slice(0, 10), t.horizon - 1) ||
      !operating(t, key, slot?.duration) ||
      !Number.isFinite(Date.parse(key))
    )
      throw Error("Choose a future slot within operating hours.");

    if (busy.has(key))
      throw Error("Booked and reserved slots cannot be changed.");

    if (!slot && (c.action === "block" || c.action === "create")) {
      const date = key.slice(0, 10);

      if (!free.has(date))
        free.set(
          date,
          new Set(freeStarts(t, date, calendar(store, t, date, 1))),
        );

      if (!free.get(date)?.has(key.slice(11)))
        throw Error("Choose an empty slot that fits the current schedule.");
    }

    if (c.action === "create") {
      if (slot) throw Error("That slot already exists.");
    } else if (
      (!slot && c.action !== "block") ||
      Boolean(slot?.reason) !== (c.action === "unblock")
    )
      throw Error("Slot availability changed. Refresh and try again.");
  }

  if (c.action === "block") {
    for (const key of keys)
      slots[key] = {
        ...slots[key],
        duration: slots[key]?.duration ?? t.duration,
        reason: c.reason,
      };

    return keys.length === 1
      ? "Slot blocked."
      : keys.length + " slots blocked.";
  }

  if (c.action === "remove") delete slots[c.key];
  else if (c.action === "unblock") delete slots[c.key].reason;
  else if ("price" in c) {
    const duration = slots[c.key]?.duration ?? t.duration;
    slots[c.key] = {
      duration,
      price: c.price === slotPrice(t.price, duration) ? undefined : c.price,
    };
  }

  return "Availability updated.";
}
