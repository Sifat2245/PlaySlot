import { useState } from "react";
import type { RequestRow } from "@/types/owner";
import type { useUpdateBooking } from "@/hooks/api/owner/bookings";
import { money } from "@/lib/player";
import { paidRequest } from "@/lib/owner/time";

export default function BookingActions({
  booking: b,
  action,
  reject,
}: {
  booking: RequestRow;
  action: ReturnType<typeof useUpdateBooking>;
  reject: () => void;
}) {
  const [confirmPayment, setConfirmPayment] = useState(false);
  const [cash, setCash] = useState(false);

  const canRecord =
    b.direct &&
    b.payment === "Unpaid" &&
    (b.status === "Approved" || b.status === "Completed");

  if (canRecord && confirmPayment)
    return (
      <div className="review-confirm">
        <p>
          Confirm you received {money(b.amount)} from {b.player.name} outside
          PlaySlot.
        </p>
        <label className="flex items-center gap-2 my-3">
          <input
            type="checkbox"
            checked={cash}
            onChange={(e) => setCash(e.target.checked)}
          />{" "}
          Received in cash
        </label>
        <div className="dash-actions">
          <button
            className="dash-button"
            disabled={action.isPending}
            onClick={() =>
              action.mutate({ action: "record-payment", id: b.id, cash })
            }
          >
            Confirm payment
          </button>
          <button
            className="dash-button secondary"
            disabled={action.isPending}
            onClick={() => setConfirmPayment(false)}
          >
            Cancel
          </button>
        </div>
      </div>
    );

  return (
    <div className="dash-actions">
      {paidRequest(b) && (
        <>
          <button
            className="dash-button"
            disabled={action.isPending}
            onClick={() => action.mutate({ action: "approve", id: b.id })}
          >
            Approve booking
          </button>
          <button
            className="dash-button danger"
            disabled={action.isPending}
            onClick={() => reject()}
          >
            Reject
          </button>
        </>
      )}
      {canRecord && (
        <button className="dash-button" onClick={() => setConfirmPayment(true)}>
          Record payment
        </button>
      )}
      {b.status === "Approved" && (
        <button
          className={canRecord ? "dash-button secondary" : "dash-button"}
          disabled={action.isPending}
          onClick={() => action.mutate({ action: "complete", id: b.id })}
        >
          Mark as completed
        </button>
      )}
    </div>
  );
}
