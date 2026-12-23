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
export function slotTime(start: string) {
  const hour = Number(start.slice(0, 2));
  const format = (h: number) =>
    `${h % 12 || 12}:${start.slice(3)} ${h % 24 >= 12 ? "PM" : "AM"}`;
  return format(hour) + " – " + format(hour + 1);
}
export const startTime = (b: PlayerBooking) =>
  Date.parse(b.date + "T" + b.start + ":00+06:00");
export const directions = (b: PlayerBooking) =>
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(b.address);
export const receiptUrl = (b: PlayerBooking) =>
  "/api/player?receipt=" + encodeURIComponent(b.transactionId);
export const canCancel = (b: PlayerBooking) =>
  b.status === "Pending" && startTime(b) > Date.now();
export const canPay = (b: PlayerBooking) =>
  canCancel(b) && (b.payment === "Unpaid" || b.payment === "Failed");
export const canRebook = (b: PlayerBooking) =>
  ["Completed", "Cancelled", "Rejected"].includes(b.status);
export const hasReceipt = (b: PlayerBooking) =>
  ["Paid", "Refunded", "Refund pending"].includes(b.payment);
