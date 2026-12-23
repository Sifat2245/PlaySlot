import type { Overview, OwnerStore, Results, Totals } from "@/types/owner";
import { calendar } from "./slots";
import { bookingKey } from "./time";
import { protectedBooking } from "./manage";

export function overview(store: OwnerStore, now: string): Overview {
  const today = now.slice(0, 10);
  const { bookings } = store;

  const counts: Totals = {
    Pending: 0,
    Approved: 0,
    Completed: 0,
    Cancelled: 0,
    Rejected: 0,
  };

  for (const b of bookings) counts[b.status]++;

  const sales = bookings.filter(
    (b) => b.payment === "Paid" && ["Completed", "Approved"].includes(b.status),
  );

  const turfs = store.turfs
    .filter((t) => !t.deleted)
    .map((t) => {
      const rows = bookings.filter((b) => b.turfId === t.id);

      return {
        ...t,
        slotCount: Object.keys(calendar(store, t, today, t.horizon)).length,
        protected: rows.some((b) => protectedBooking(b, now)),
        revenue: sales
          .filter((b) => b.turfId === t.id)
          .reduce((sum, b) => sum + b.amount, 0),
      };
    });

  const slots = turfs
    .filter((t) => t.active)
    .flatMap((t) => Object.values(calendar(store, t, today, 1)))
    .filter((s) => !s.reason);

  const filled = slots.filter(
    (s) => s.booking && s.booking.status !== "Pending",
  ).length;

  return {
    today,
    turfs,
    counts,
    occupancy: slots.length ? Math.round((filled * 100) / slots.length) : 0,
    schedule: bookings
      .filter((b) => b.date === today)
      .sort((a, b) => a.start.localeCompare(b.start)),
    recent: bookings.filter((b) => b.status === "Pending").slice(0, 5),
    income: sales.map((b) => ({ date: b.paidOn, amount: b.amount })),
  };
}

export function bookingList(
  { bookings }: OwnerStore,
  p: URLSearchParams,
): Results {
  const query = p.get("q")?.trim().replace(/^#/, "").toLowerCase() || "";
  const digits = query.replace(/\D/g, "");

  const matches = bookings.filter(
    (b) =>
      (!p.get("turf") || p.get("turf") === b.turfId) &&
      (!p.get("date") || p.get("date") === b.date) &&
      (!p.get("status") || p.get("status") === b.status) &&
      (!p.get("payment") || p.get("payment") === b.payment) &&
      ((b.id + " " + b.player.name).toLowerCase().includes(query) ||
        (digits.length >= 3 &&
          /^[+0-9 ()-]+$/.test(query) &&
          b.player.phone.replace(/\D/g, "").includes(digits))),
  );

  const direction = p.get("sort") === "oldest" ? 1 : -1;

  matches.sort(
    (a, b) => direction * bookingKey(a).localeCompare(bookingKey(b)),
  );

  const pages = Math.max(1, Math.ceil(matches.length / 8));

  const page = Math.max(
    1,
    Math.min(pages, Math.floor(Number(p.get("page"))) || 1),
  );

  return {
    items: matches.slice((page - 1) * 8, page * 8),
    total: matches.length,
    page,
    pages,
  };
}
