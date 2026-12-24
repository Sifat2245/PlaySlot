import { useCheckout } from "@/hooks/api/player/payments";
import { authError } from "@/services/auth.service";
import { useEffect, useState, useEffectEvent } from "react";
import { Clock3 } from "lucide-react";
import type { BookingHold } from "@/types/player/booking";
import { formatSlotRange } from "@/lib/date-time";
import styles from "../details.module.css";

type Props = {
  booking: BookingHold;
  release: () => void;
  busy: boolean;
  expire: () => void;
};

export default function ActiveHold({ booking, release, busy, expire }: Props) {
  const checkout = useCheckout();
  const [seconds, setSeconds] = useState<number>();
  const [date, time] = booking.key.split("T");

  const onExpire = useEffectEvent(expire);
  useEffect(() => {
    const end = Date.parse(booking.expiresAt);
    function tick() {
      const left = Math.ceil((end - Date.now()) / 1000);
      if (left <= 0) {
        clearInterval(timer);
        onExpire();
      }
      setSeconds(Math.max(0, left));
    }
    const timer = setInterval(tick, 1000);
    const frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(timer);
    };
  }, [booking.expiresAt]);

  return (
    <section className={styles.panel}>
      <h2 id="slot-title">Slot on hold</h2>
      <p className="text-sm text-slate-600">#{booking.id} · Awaiting payment</p>
      <div className={styles.summary}>
        <Clock3 size={17} />
        {date} · {formatSlotRange(time, booking.duration)}
        <b>৳{booking.amount.toLocaleString("en-US")}</b>
      </div>
      <div className="rounded-xl bg-navy text-white p-5 mb-4 text-center">
        <p className="text-sm">Time remaining</p>
        <strong className="text-4xl font-heading tabular-nums text-lime-brand">
          {seconds === undefined
            ? "—"
            : String(Math.floor(seconds / 60)).padStart(2, "0") +
              ":" +
              String(seconds % 60).padStart(2, "0")}
        </strong>
      </div>
      <p className="mb-5 text-sm text-slate-600">
        Pay before the timer ends. Your booking is confirmed automatically once
        payment is verified.
      </p>
      <button
        type="button"
        disabled={busy || seconds === 0 || checkout.isPending}
        onClick={() => checkout.mutate(booking.id)}
      >
        {checkout.isPending ? "Opening Stripe…" : "Pay with Stripe"}
      </button>
      {checkout.error && (
        <p role="alert" className="text-red-700 my-2">
          {authError(checkout.error)}
        </p>
      )}
      <button
        className="mt-3 !bg-slate-100"
        type="button"
        onClick={release}
        disabled={busy || checkout.isPending || seconds === 0}
      >
        {busy ? "Releasing…" : "Release slot"}
      </button>
    </section>
  );
}
