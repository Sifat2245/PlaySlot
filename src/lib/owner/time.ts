import { clockTime, minutes } from "../date-time";
import type { VenueInput, RequestRow } from "@/types/owner";

export function shift(date: string, n: number) {
  const d = new Date(date + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);

  return d.toISOString().slice(0, 10);
}

export const dayOf = (date: string) =>
  new Date(date + "T00:00:00Z").getUTCDay();

export const hour = (n: number) => String(n).padStart(2, "0") + ":00";
type Schedule = Pick<VenueInput, "open" | "close" | "duration">;

export function slotStarts({ open, close, duration }: Schedule) {
  const first = minutes(open);
  const count = Math.floor((minutes(close) - first) / duration);

  return Array.from({ length: count }, (_, i) =>
    clockTime(first + i * duration),
  );
}

export function operating(t: VenueInput, key: string, duration = t.duration) {
  const [date, start] = key.split("T");

  return (
    t.days.includes(dayOf(date)) &&
    start >= t.open &&
    minutes(start) + duration <= minutes(t.close)
  );
}

// A protected interval may span several shorter slots or straddle a new start.
export function freeStarts(
  schedule: Schedule,
  date: string,
  existing: Record<string, { duration: number }>,
) {
  const busy = Object.keys(existing)
    .filter((key) => key.startsWith(date + "T"))
    .sort();

  let i = 0;

  return slotStarts(schedule).filter((time) => {
    const start = minutes(time);

    while (
      i < busy.length &&
      minutes(busy[i].slice(11)) + existing[busy[i]].duration <= start
    )
      i++;

    return (
      i === busy.length ||
      minutes(busy[i].slice(11)) >= start + schedule.duration
    );
  });
}

export const bookingKey = (b: RequestRow) => b.date + "T" + b.start;

export const occupies = (b: RequestRow) =>
  b.status !== "Rejected" && b.status !== "Cancelled";

export const paidRequest = (b: RequestRow) =>
  b.status === "Pending" && b.payment === "Paid";

export function shortDate(date: string) {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-GB", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
