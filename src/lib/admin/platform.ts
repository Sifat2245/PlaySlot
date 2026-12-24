import type { Activity, Member } from "@/types/admin";
import type { OwnerStore, RequestRow } from "@/types/owner";

export const captured = (b: Activity) =>
  ["Paid", "Refunded", "Refund pending"].includes(b.payment);

export const sum = (rows: Activity[]) =>
  rows.reduce((total, b) => total + b.amount, 0);

export const volume = (rows: Activity[]) => sum(rows.filter(captured));

function activity(b: RequestRow, owner: Member): Activity {
  const transaction =
    b.transaction || (b.direct && b.payment === "Paid" ? "OFF-" + b.id : "");

  const gateway = transaction && !b.direct && b.payment !== "Unpaid";

  return {
    ...b,
    owner,
    transaction,
    created: b.createdAt ?? b.created,
    updated: b.updated ?? b.createdAt ?? b.created,
    intent: gateway ? "pi_demo_" + transaction : undefined,
    refund: b.payment === "Refunded" ? "re_demo_" + transaction : undefined,
  };
}

export function platformData(store: OwnerStore) {
  const { users, others, playerBookings } = store.platform;
  const member = (id: string) => users.find((u) => u.id === id)!;

  const ownerFor = (id: string) =>
    users.find((u) => u.id === "owner-" + id) ?? member("owner");

  const venues = [...store.turfs, ...others];
  const bookings = store.bookings.map((b) => activity(b, ownerFor(b.turfId)));

  for (const b of playerBookings) {
    const venue = venues.find((t) => t.slug === b.slug);

    if (!venue) continue;

    const { name, email, phone } = member("player");

    bookings.push(
      activity(
        {
          id: b.id,
          turfId: venue.id,
          venue: b.venue,
          sport: venue.sport,
          player: { name, email, phone },
          date: b.date,
          start: b.start,
          duration: b.duration,
          amount: b.amount,
          status: b.status,
          reason: b.reason,
          created: b.createdAt ?? b.paymentDate,
          updated: b.updated,
          payment: b.payment,
          transaction: b.transactionId,
          method: b.method,
          paidOn: b.paymentDate,
        },
        ownerFor(venue.id),
      ),
    );
  }

  bookings.sort((a, b) => b.created.localeCompare(a.created));
  // Keep one record per gateway transaction, including after a refund.
  const payments = [
    ...new Map(
      bookings
        .filter((b) => b.transaction && b.payment !== "Unpaid")
        .map((b) => [b.transaction, b]),
    ).values(),
  ].sort((a, b) => b.paidOn.localeCompare(a.paidOn));

  return {
    bookings,
    payments,
    current: store.role,
  };
}

export type Data = ReturnType<typeof platformData>;
