import { clockTime, minutes } from "./date-time";
import type { PlayerBooking } from "@/types/player";

export const money = (amount: number) => "৳" + amount.toLocaleString("en-US");

export function displayDate(date: string) {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function slotTime(start: string, duration: number) {
  function format(time: string) {
    const hour = Number(time.slice(0, 2));

    return (hour % 12 || 12) + time.slice(2) + (hour >= 12 ? " PM" : " AM");
  }

  return format(start) + " – " + format(clockTime(minutes(start) + duration));
}

export const startTime = (b: PlayerBooking) =>
  Date.parse(b.date + "T" + b.start + ":00+06:00");

export const directions = (b: PlayerBooking) =>
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(b.address);

export function receiptUrl(
  transaction: string,
  scope: "player" | "owner" | "admin" = "player",
) {
  return (
    "/backend/api/v1/" +
    scope +
    "/payments/" +
    encodeURIComponent(transaction) +
    "/receipt"
  );
}

export const isActiveHold = (b: PlayerBooking) =>
  b.status === "Pending" &&
  b.payment === "Unpaid" &&
  startTime(b) > Date.now() &&
  !!b.expiresAt &&
  Date.parse(b.expiresAt) > Date.now();

export function bookingLabel(status: string) {
  if (status === "Approved") return "Confirmed";
  if (status === "Pending") return "On hold";
  return status;
}

export const canRebook = (b: PlayerBooking) =>
  !!b.slug && ["Completed", "Cancelled", "Rejected"].includes(b.status);

export const hasReceipt = (b: PlayerBooking) =>
  ["Paid", "Refunded", "Refund pending"].includes(b.payment);
