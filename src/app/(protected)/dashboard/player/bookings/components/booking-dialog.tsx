import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { CircleCheck, MapPin } from "lucide-react";
import {
  displayDate,
  slotTime,
  canCancel,
  canPay,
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
  const client = useQueryClient();

  const change = useMutation({
    mutationFn: async (kind: BookingAction) => {
      const res = await fetch("/api/player", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: b.id, action: kind }),
      });

      if (!res.ok)
        throw Error("Couldn’t update this booking. Close and retry.");
    },
    onSuccess: () => client.invalidateQueries({ queryKey: ["player"] }),
  });

  const title =
    action === "cancel"
      ? "Cancel booking"
      : action === "pay"
        ? "Payment preview"
        : "Booking details";

  const paid = b.payment === "Paid";

  return (
    <Modal title={title} close={close}>
      <div className="dialog-venue">
        <Image width={105} height={80} src={b.image} alt="" />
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
          {action === "pay"
            ? "Demo payment recorded. Awaiting owner approval."
            : paid
              ? "Booking cancelled. Your demo refund is pending."
              : "Booking cancelled."}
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
                  ? "This simulates a payment. No money will be charged."
                  : paid
                    ? "Cancel this booking and request a full demo refund?"
                    : "Cancel this booking? You’ll need to book again to play."}
              </p>
              {change.isError && <p role="alert">{change.error.message}</p>}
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
                  onClick={() => change.mutate(action)}
                >
                  {change.isPending
                    ? "Updating…"
                    : action === "pay"
                      ? "Confirm demo payment"
                      : "Confirm cancellation"}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="owner-line">
                <b>Turf owner · {b.owner.name}</b>
                <a href={"tel:" + b.owner.phone.replaceAll(" ", "")}>
                  {b.owner.phone}
                </a>
                <a href={"mailto:" + b.owner.email}>{b.owner.email}</a>
                <span>Sample contact details</span>
              </div>
              <div className="dash-actions">
                {canPay(b) && (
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
                {canCancel(b) && (
                  <button
                    className="dash-button danger"
                    onClick={() => setAction("cancel")}
                  >
                    Cancel booking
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
