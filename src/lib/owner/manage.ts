import type { Command, OwnerStore, RequestRow, Venue } from "@/types/owner";
import { bookForPlayer, recordPayment } from "./direct-booking";
import { generate } from "./generate";
import { updateSlots } from "./slots";
import { bookingKey, paidRequest, shift } from "./time";

export function protectedBooking(b: RequestRow, now: string) {
  return (
    b.status === "Pending" || (b.status === "Approved" && bookingKey(b) >= now)
  );
}

function decide(store: OwnerStore, c: Command, now: string) {
  const b = store.bookings.find((b) => b.id === c.id);

  if (!b) throw Error("Booking not found.");

  if (c.action === "record-payment")
    return recordPayment(b, now.slice(0, 10), c.cash);

  if (c.action === "complete" && b.status === "Approved") {
    b.status = "Completed";
    return "Booking marked as completed.";
  }

  if (!paidRequest(b))
    throw Error("Only pending paid bookings can be reviewed.");

  if (c.action === "approve") {
    b.status = "Approved";
    return "Booking approved.";
  }

  if (c.action === "reject") {
    b.status = "Rejected";
    b.reason = c.reason;
    b.payment = "Refund pending";

    if (bookingKey(b) > now)
      store.slots[b.turfId][bookingKey(b)] ??= { duration: b.duration };

    return "Booking rejected. A demo refund is pending.";
  }

  throw Error("Action unavailable.");
}

export function manage(store: OwnerStore, c: Command, now: string) {
  if (
    c.action === "record-payment" ||
    c.action === "approve" ||
    c.action === "complete" ||
    c.action === "reject"
  ) {
    const message = decide(store, c, now);
    const booking = store.bookings.find((b) => b.id === c.id);

    if (booking) booking.updated = now;

    return message;
  }

  if (c.action === "save" && !c.id) {
    const id = crypto.randomUUID();

    const t: Venue = {
      ...c.values,
      id,
      slug: "venue-" + id,
      rating: 0,
      active: false,
      review: "activation",
    };
    store.turfs.unshift(t);
    store.slots[id] = {};
    generate(store, t, now);

    return "Turf submitted for admin approval.";
  }

  const t = store.turfs.find((t) => t.id === c.id && !t.deleted);

  if (!t) throw Error("This turf isn’t in your account.");
  if (c.action === "book") return bookForPlayer(store, t, c, now);

  if (c.action === "save") {
    const previousWindow = t.horizon;

    const changed =
      t.duration !== c.values.duration ||
      t.open !== c.values.open ||
      t.close !== c.values.close ||
      c.values.days.some((day) => !t.days.includes(day));
    Object.assign(t, c.values);

    if (changed) generate(store, t, now);
    else if (t.horizon > previousWindow)
      generate(store, t, now, {
        firstDay: shift(now.slice(0, 10), previousWindow),
      });

    return "Changes saved.";
  }

  if (c.action === "request-deactivation") {
    if (!t.active || t.review)
      throw Error("This turf cannot be submitted for deactivation.");

    t.review = "deactivation";

    return "Deactivation requested. The turf stays active until admin approval.";
  }

  if (c.action === "delete") {
    if (
      store.bookings.some((b) => b.turfId === t.id && protectedBooking(b, now))
    )
      throw Error(
        "A turf with upcoming or pending bookings cannot be deleted.",
      );

    t.deleted = true;
    t.active = false;

    return "Turf removed. Historical bookings are still available.";
  }

  return updateSlots(store, t, c, now);
}
