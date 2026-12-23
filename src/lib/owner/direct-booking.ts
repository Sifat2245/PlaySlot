import type { Command, OwnerStore, RequestRow, Venue } from "@/types/owner";
import { slotPrice } from "../date-time";
import { calendar } from "./slots";
import { shift } from "./time";

export function recordPayment(
  booking: RequestRow,
  today: string,
  cash = false,
) {
  if (
    !booking.direct ||
    booking.payment !== "Unpaid" ||
    (booking.status !== "Approved" && booking.status !== "Completed")
  )
    throw Error("This booking cannot accept an offline payment.");

  booking.payment = "Paid";
  booking.method = cash ? "Cash" : "Offline";
  booking.paidOn = today;

  return "Offline payment recorded.";
}

export function bookForPlayer(
  store: OwnerStore,
  turf: Venue,
  command: Extract<Command, { action: "book" }>,
  now: string,
) {
  const { key, name, phone, paid } = command;
  const [date, start] = key.split("T");
  const today = now.slice(0, 10);

  if (!turf.active) throw Error("Only active turfs can accept bookings.");

  if (key <= now || date >= shift(today, turf.horizon))
    throw Error("Choose a future slot within the booking window.");

  // Recheck the owner's selection against the live calendar before reserving it.
  const slot = calendar(store, turf, date, 1)[key];

  if (!slot || slot.booking || slot.reason)
    throw Error("This slot is no longer available. Choose another time.");

  const amount = slot.price ?? slotPrice(turf.price, slot.duration);

  if (amount !== command.price || slot.duration !== command.duration)
    throw Error("The slot changed. Review the updated time and price.");

  const booking: RequestRow = {
    id: "BK-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
    turfId: turf.id,
    venue: turf.name,
    sport: turf.sport,
    direct: true,
    player: { name, phone },
    date,
    start,
    duration: slot.duration,
    created: today,
    createdAt: now,
    status: "Approved",
    amount,
    payment: "Unpaid",
    transaction: "",
    method: "",
    paidOn: "",
  };

  if (paid) recordPayment(booking, today, command.cash);

  store.bookings.unshift(booking);

  return "Booking #" + booking.id + " confirmed for " + name + ".";
}
