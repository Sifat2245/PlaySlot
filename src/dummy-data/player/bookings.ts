import { turfs } from "@/dummy-data/turfs";
import type {
  BookingStatus,
  PaymentStatus,
  PlayerBooking,
} from "@/types/player";

const roads: Record<string, string> = {
  Mirpur: "Mirpur Road",
  Banani: "Kamal Ataturk Avenue",
  Uttara: "Sonargaon Janapath",
  Dhanmondi: "Satmasjid Road",
  Gulshan: "Gulshan Avenue",
  Bashundhara: "Bashundhara Road",
  Mohammadpur: "Asad Avenue",
};

// Venue index, days from the demo session start, hour in Dhaka, booking and payment states.
const fixtures: [number, number, number, BookingStatus, PaymentStatus][] = [
  [2, 2, 18, "Approved", "Paid"],
  [1, 5, 20, "Pending", "Unpaid"],
  [0, -1, 17, "Completed", "Paid"],
  [4, 3, 19, "Pending", "Paid"],
  [3, 4, 17, "Pending", "Failed"],
  [7, -2, 16, "Cancelled", "Refunded"],
  [6, 8, 11, "Approved", "Paid"],
  [9, -3, 19, "Rejected", "Refunded"],
  [10, 9, 20, "Pending", "Unpaid"],
  [5, -6, 18, "Completed", "Paid"],
  [8, -8, 21, "Completed", "Paid"],
  [13, -9, 9, "Cancelled", "Refund pending"],
  [16, 11, 17, "Approved", "Paid"],
  [12, -12, 19, "Completed", "Paid"],
  [14, -14, 8, "Completed", "Paid"],
  [15, -17, 20, "Completed", "Paid"],
  [17, -20, 16, "Rejected", "Refunded"],
  [0, -23, 11, "Completed", "Paid"],
  [4, -26, 19, "Completed", "Paid"],
  [1, -31, 6, "Cancelled", "Refunded"],
  [3, -34, 7, "Completed", "Paid"],
  [10, -37, 21, "Completed", "Paid"],
  [9, -39, 20, "Completed", "Paid"],
  [5, -42, 16, "Completed", "Paid"],
];

export function demoBookings(anchor: string): PlayerBooking[] {
  const day = (offset: number) =>
    new Date(Date.parse(anchor + "T00:00:00Z") + offset * 86400000)
      .toISOString()
      .slice(0, 10);

  return fixtures.map(([index, offset, hour, status, payment], i) => {
    const venue = turfs[index];

    return {
      id: "BK-" + (1024 - i),
      venue: venue.name,
      slug: venue.slug,
      image: venue.image,
      sport: venue.surface === "Indoor turf" ? "Futsal" : "Football",
      address: [roads[venue.area], venue.area, "Dhaka, Bangladesh"].join(", "),
      owner: venue.owner,
      date: day(offset),
      duration: 60,
      start: String(hour).padStart(2, "0") + ":00",
      amount: venue.price,
      status,
      payment,
      reason:
        status === "Cancelled"
          ? "Team unavailable"
          : status === "Rejected"
            ? "Court closed for maintenance"
            : undefined,
      createdAt: day(Math.min(-Math.floor(i / 2), offset - 1)) + "T00:00",
      transactionId: "TXN-" + (10245 - i),
      paymentDate: day(Math.min(-Math.floor(i / 2), offset - 1)),
      method: i % 3 === 0 ? "Visa •••• 4242" : "Mastercard •••• 4444",
    };
  });
}
