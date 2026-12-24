import { useState } from "react";
import { useReleaseHold } from "@/hooks/api/player/bookings";
import { useCheckout } from "@/hooks/api/player/payments";
import { authError } from "@/services/auth.service";
import Image from "next/image";
import { CircleCheck, MapPin } from "lucide-react";
import {
  displayDate,
  slotTime,
  isActiveHold,
  canRebook,
  hasReceipt,
  money,
} from "@/lib/player";
import type { PlayerBooking, BookingAction } from "@/types/player";
import Modal from "../../../components/modal";
import { Badge, Directions, Receipt } from "../../../components/common";

export default function BookingDialog({
  booking: b,
  close,
  initial,
}: {
  booking: PlayerBooking;
  close: () => void;
  initial?: BookingAction;
}) {
  const [action, setAction] = useState(initial);
  const cancel = useReleaseHold();
  const checkout = useCheckout();
  const change = action === "pay" ? checkout : cancel;

  const title =
    action === "cancel"
      ? "Release hold"
      : action === "pay"
        ? "Review payment"
        : "Booking details";

  return (
    <Modal title={title} close={close}>
      <div className="dialog-venue">
        <Image unoptimized width={105} height={80} src={b.image} alt="" />
        <div>
          <span>
            #{b.id} · {b.sport}
          </span>
          <h3>{b.venue}</h3>
          <p>
            <MapPin size={14} />
            {b.address}
          </p>
        </div>
      </div>
      {change.isSuccess ? (
        <div className="dash-notice" role="status">
          <CircleCheck size={18} />
          {action === "pay" ? "Opening Stripe Checkout…" : "Hold released."}
        </div>
      ) : (
        <>
          <dl className="dash-details">
            <div>
              <dt>Booking date</dt>
              <dd>{displayDate(b.date)}</dd>
            </div>
            <div>
              <dt>Time in Dhaka</dt>
              <dd>{slotTime(b.start, b.duration)}</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>{b.duration} minutes</dd>
            </div>
            <div>
              <dt>Hourly rate</dt>
              <dd>{money(Math.round((b.amount * 60) / b.duration))}</dd>
            </div>
            <div>
              <dt>Payment</dt>
              <dd>
                <Badge value={b.payment} />
              </dd>
            </div>
            <div>
              <dt>Booking status</dt>
              <dd>
                <Badge value={b.status} />
              </dd>
            </div>
            {b.reason && (
              <div>
                <dt>
                  {b.status === "Rejected" ? "Rejection" : "Cancellation"}{" "}
                  reason
                </dt>
                <dd>{b.reason}</dd>
              </div>
            )}
            <div>
              <dt>Total amount</dt>
              <dd>{money(b.amount)}</dd>
            </div>
          </dl>
          {action ? (
            <>
              <p className="dialog-note">
                {action === "pay"
                  ? "Continue to Stripe to pay securely."
                  : "Release this hold? Other players will be able to book the slot."}
              </p>
              {change.isError && <p role="alert">{authError(change.error)}</p>}
              <div className="dash-actions">
                <button
                  className="dash-button secondary"
                  disabled={change.isPending}
                  onClick={() => {
                    setAction(undefined);
                    change.reset();
                  }}
                >
                  Go back
                </button>
                <button
                  className={
                    action === "cancel" ? "dash-button danger" : "dash-button"
                  }
                  disabled={change.isPending}
                  onClick={() => change.mutate(b.id)}
                >
                  {change.isPending
                    ? "Updating…"
                    : action === "pay"
                      ? "Continue to Stripe"
                      : "Confirm release"}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="owner-line">
                <b>Turf owner · {b.owner.name}</b>
                {b.owner.phone && (
                  <a href={"tel:" + b.owner.phone.replaceAll(" ", "")}>
                    {b.owner.phone}
                  </a>
                )}
              </div>
              <div className="dash-actions">
                {isActiveHold(b) && (
                  <button
                    className="dash-button"
                    onClick={() => setAction("pay")}
                  >
                    {b.payment === "Failed" ? "Retry payment" : "Pay now"}
                  </button>
                )}
                {canRebook(b) && (
                  <a
                    className="dash-button"
                    href={"/turfs/" + b.slug + "#slots"}
                  >
                    Book again
                  </a>
                )}
                <Directions b={b} />
                {hasReceipt(b) && <Receipt b={b} />}
                {isActiveHold(b) && (
                  <button
                    className="dash-button danger"
                    onClick={() => setAction("cancel")}
                  >
                    Release hold
                  </button>
                )}
              </div>
            </>
          )}
        </>
      )}
    </Modal>
  );
}
