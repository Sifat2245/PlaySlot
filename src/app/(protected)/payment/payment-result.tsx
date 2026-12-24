"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  Clock3,
  Download,
  ArrowUpRight,
  AlertCircle,
} from "lucide-react";
import { usePaymentStatus } from "@/hooks/api/player/payments";
import { authError } from "@/services/auth.service";
import { money, receiptUrl, displayDate, slotTime } from "@/lib/player";
import type { PaymentResult as Result } from "@/types/player/payment";
import styles from "./payment.module.css";

function MatchDetails({ booking: b }: { booking: Result }) {
  const [date, time] = b.key.split("T");
  return (
    <dl className={styles.details}>
      {Object.entries({
        Turf: b.venue,
        "Match date": displayDate(date),
        "Time in Dhaka": slotTime(time, b.duration),
        "Booking ID": "#" + b.id,
        [b.payment === "PAID" ? "Amount paid" : "Booking amount"]: money(
          b.amount,
        ),
      }).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function resultCopy(b: Result, cancelled: boolean) {
  if (b.payment === "REFUNDED")
    return ["Payment refunded", "The refund has been confirmed."];
  if (b.payment === "REFUND_PENDING")
    return ["Refund pending", "Your payment is awaiting refund review."];
  if (b.payment === "PAID")
    return [
      "Payment successful",
      b.status === "APPROVED"
        ? "Your slot is confirmed. You can find your game and receipt in My bookings."
        : "Booking status " + b.status.toLowerCase() + ".",
    ];
  if (b.status === "CANCELLED")
    return ["Booking cancelled", "Your slot has been released."];
  return [
    cancelled ? "Checkout cancelled" : "Payment pending",
    "Payment hasn’t been confirmed. You can resume checkout while your hold is active.",
  ];
}

export default function PaymentResult({
  cancelled = false,
}: {
  cancelled?: boolean;
}) {
  const id = useSearchParams().get("booking") ?? "";
  const result = usePaymentStatus(id);
  const b = result.data;
  const paid = b?.payment === "PAID";
  const retry = b?.payment === "UNPAID" && b.status === "PENDING";
  const Icon = paid ? Check : result.isFetching || retry ? Clock3 : AlertCircle;
  const [title, message] = b
    ? resultCopy(b, cancelled)
    : result.isFetching
      ? ["Checking payment", "Please wait while we verify your payment."]
      : [
          "Payment unavailable",
          result.error
            ? authError(result.error)
            : "Missing or invalid booking reference.",
        ];
  return (
    <main className={styles.page}>
      <section className={styles.ticket} aria-live="polite">
        <div className={styles.header}>
          <Link href="/">PlaySlot</Link>
          <span className={styles.icon}>
            <Icon size={34} strokeWidth={2.5} />
          </span>
          <h1>{title}</h1>
          <p>{message}</p>
        </div>
        {b && <MatchDetails booking={b} />}
        <div className={styles.actions}>
          <Link
            href={
              retry
                ? "/turfs/" + b.turf.slug + "#slots"
                : "/dashboard/player/bookings"
            }
          >
            {retry ? "Return to turf" : "My bookings"}{" "}
            <ArrowUpRight size={18} />
          </Link>
          {b?.paymentIntentId && (
            <a download href={receiptUrl({ transactionId: b.paymentIntentId })}>
              <Download size={17} />
              PDF receipt
            </a>
          )}
          {(retry || result.error) && (
            <button
              disabled={result.isFetching}
              onClick={() => result.refetch()}
            >
              Check again
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
