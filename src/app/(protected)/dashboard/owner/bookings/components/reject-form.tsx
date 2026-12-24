import { useState } from "react";
import { reasons } from "@/lib/owner/options";
import type { RequestRow } from "@/types/owner";
import type { useUpdateBooking } from "@/hooks/api/owner/bookings";
import { Problem } from "../../components/shared";

export default function RejectForm({
  booking: b,
  back,
  action,
}: {
  booking: RequestRow;
  back: () => void;
  action: ReturnType<typeof useUpdateBooking>;
}) {
  const [reason, set] = useState("");
  const [custom, write] = useState("");

  return (
    <form
      className="dash-form"
      onSubmit={(e) => {
        e.preventDefault();
        action.mutate({
          action: "reject",
          id: b.id,
          reason: reason === "Other" ? custom.trim() : reason,
        });
      }}
    >
      <p>
        Reject #{b.id} for {b.player.name} at {b.venue}? This releases the slot
        and marks the refund as pending.
      </p>
      <label>
        Reason
        <select required value={reason} onChange={(e) => set(e.target.value)}>
          <option value="">Choose a reason</option>
          {reasons.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </label>
      {reason === "Other" && (
        <label>
          Explain why
          <input
            required
            value={custom}
            maxLength={150}
            onChange={(e) => write(e.target.value)}
          />
        </label>
      )}
      <Problem error={action.error} />
      <div className="dash-actions">
        <button type="button" className="dash-button secondary" onClick={back}>
          Back
        </button>
        <button
          className="dash-button danger"
          disabled={
            action.isPending ||
            !reason ||
            (reason === "Other" && !custom.trim())
          }
        >
          Confirm rejection
        </button>
      </div>
    </form>
  );
}
