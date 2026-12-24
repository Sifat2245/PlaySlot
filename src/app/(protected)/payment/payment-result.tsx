"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { usePaymentStatus } from "@/hooks/api/player/payments";
import { authError } from "@/services/auth.service";

export default function PaymentResult({
  cancelled = false,
}: {
  cancelled?: boolean;
}) {
  const id = useSearchParams().get("booking") ?? "";
  const result = usePaymentStatus(id);
  const booking = result.data;
  const paid = booking?.payment === "PAID";
  const closed = booking?.status === "CANCELLED";

  return (
    <main className="min-h-screen grid place-items-center bg-navy p-5">
      <section
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl text-navy"
        aria-live="polite"
      >
        <p className="text-sm font-semibold uppercase tracking-wider">
          PlaySlot · Checkout
        </p>
        <h1 className="my-4 font-heading text-4xl">
          {paid
            ? "Payment received"
            : closed
              ? "Booking cancelled"
              : booking && cancelled
                ? "Checkout cancelled"
                : booking
                  ? "Payment pending"
                  : result.isFetching
                    ? "Checking payment…"
                    : "Payment unavailable"}
        </h1>
        {booking ? (
          <>
            <p className="font-semibold">
              {booking.venue} · ৳{booking.amount.toLocaleString("en-US")}
            </p>
            <p className="text-sm my-2">
              {booking.key.replace("T", " ")} Dhaka · #{booking.id}
            </p>
            <p>
              {paid
                ? booking.status === "PENDING"
                  ? "Your booking is awaiting owner approval."
                  : "Booking status " + booking.status
                : booking.payment === "REFUND_PENDING"
                  ? "Your payment needs a refund."
                  : closed
                    ? "This slot is no longer held."
                    : "Payment has not been confirmed. Return to your turf to resume or release an active hold."}
            </p>
            <Link
              className="block text-center mt-6 p-3 rounded-lg bg-lime-brand font-semibold"
              href={"/turfs/" + booking.turf.slug + (paid ? "" : "#slots")}
            >
              Return to turf
            </Link>
          </>
        ) : result.error ? (
          <p role="alert">{authError(result.error)}</p>
        ) : (
          !result.isFetching && <p>Missing or invalid booking reference.</p>
        )}
        {!paid && !closed && result.isEnabled && (
          <button
            disabled={result.isFetching}
            className="underline mt-4"
            onClick={() => result.refetch()}
          >
            Check payment again
          </button>
        )}
        <Link className="block mt-4 text-sm underline" href="/dashboard/player">
          Player dashboard
        </Link>
      </section>
    </main>
  );
}
