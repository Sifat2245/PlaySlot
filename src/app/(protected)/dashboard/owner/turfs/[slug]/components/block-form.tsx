import Modal from "../../../../components/modal";
import type { Venue } from "@/types/owner";
import { displayDate } from "@/lib/player";
import { useUpdateSlots } from "@/hooks/api/owner/slots";
import { useOwner } from "../../../components/owner-provider";
import { Problem } from "../../../components/shared";

type Props = {
  turf: Venue;
  keys: string[];
  day?: string;
  close: () => void;
  done: () => void;
};

export default function BlockForm({ turf, keys, day, close, done }: Props) {
  const { notify } = useOwner();

  const change = useUpdateSlots((m) => {
    notify(m);
    done();
  });

  return (
    <Modal title={day ? "Block day" : "Block selected slots"} close={close}>
      <p>
        {turf.name} · {day ? displayDate(day) + " · " : ""}
        {keys.length} {keys.length === 1 ? "slot" : "slots"}
      </p>
      <p className="dash-help">
        Existing bookings, payment reservations and pending approvals are
        protected.
      </p>
      <form
        className="dash-form"
        onSubmit={(e) => {
          e.preventDefault();
          change.mutate({
            action: "block",
            id: turf.id,
            keys,
            reason: String(new FormData(e.currentTarget).get("reason")),
          });
        }}
      >
        <label>
          Reason for blocking
          <input
            required
            name="reason"
            maxLength={150}
            placeholder="e.g. Surface maintenance"
          />
        </label>
        <Problem error={change.error} />
        <div className="dash-actions">
          <button
            className="dash-button danger"
            disabled={!keys.length || change.isPending}
          >
            Confirm block
          </button>
          <button
            className="dash-button secondary"
            type="button"
            onClick={close}
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
