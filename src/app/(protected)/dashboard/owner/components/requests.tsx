import { Check, X } from "lucide-react";
import Image from "next/image";
import { shortDate, paidRequest } from "@/lib/owner/time";
import { useUpdateBooking } from "@/hooks/api/owner/bookings";
import { useOwner } from "./owner-provider";
import { Problem } from "./shared";

export default function Requests() {
  const { recent, inspect, notify } = useOwner();
  const change = useUpdateBooking(notify);

  return (
    <div className="owner-requests">
      <Problem error={change.error} />
      {recent.length ? (
        recent.map((b) => (
          <div key={b.id}>
            <button className="owner-person" onClick={() => inspect(b)}>
              {b.player.photo && (
                <Image src={b.player.photo} width={40} height={40} alt="" />
              )}
              <span>
                <strong>{b.player.name}</strong>
                <small>
                  {b.venue} · {shortDate(b.date)}, {b.start}
                </small>
              </span>
            </button>
            {paidRequest(b) ? (
              <>
                <button
                  disabled={change.isPending}
                  className="dash-icon yes"
                  aria-label={"Approve " + b.id}
                  title="Approve"
                  onClick={() => change.mutate({ action: "approve", id: b.id })}
                >
                  <Check size={18} />
                </button>
                <button
                  disabled={change.isPending}
                  className="dash-icon no"
                  aria-label={"Reject " + b.id}
                  title="Reject"
                  onClick={() => inspect(b, true)}
                >
                  <X size={18} />
                </button>
              </>
            ) : (
              <button
                className="ml-auto text-sm underline"
                onClick={() => inspect(b)}
              >
                Unpaid
              </button>
            )}
          </div>
        ))
      ) : (
        <p className="dash-empty">No pending requests.</p>
      )}
    </div>
  );
}
