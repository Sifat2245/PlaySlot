import Modal from "../../../../components/modal";
import type { CalendarCell, Venue } from "@/types/owner";
import { displayDate } from "@/lib/player";
import { formatSlotRange } from "@/lib/date-time";
import { useUpdateSlots } from "@/hooks/api/owner/slots";
import { useOwner } from "../../../components/owner-provider";
import { Problem } from "../../../components/shared";
import { useState } from "react";
import SlotForm from "./slot-form";

type Props = {
  turf: Venue;
  slot?: CalendarCell;
  initial: string;
  now: string;
  last: string;
  close: () => void;
  go: (date: string) => void;
};

export default function SlotDialog({
  turf,
  slot,
  initial,
  now,
  last,
  close,
  go,
}: Props) {
  const { notify } = useOwner();
  const [remove, set] = useState(false);

  const change = useUpdateSlots((m) => {
    notify(m);
    close();
  });

  const title = slot?.reason
    ? "Blocked slot"
    : remove
      ? "Delete slot"
      : slot
        ? "Edit slot"
        : "Add slot";

  return (
    <Modal title={title} close={close}>
      <p>{turf.name}</p>
      {slot && (
        <p className="dash-help">
          {displayDate(initial.slice(0, 10))} ·{" "}
          {formatSlotRange(initial.slice(11), slot.duration)} · {slot.duration}{" "}
          minutes
        </p>
      )}
      {slot?.reason || remove ? (
        <div className="dash-form">
          <p>
            {slot?.reason || "Remove this slot from the available schedule?"}
          </p>
          <Problem error={change.error} />
          <div className="dash-actions">
            <button
              disabled={change.isPending}
              className={remove ? "dash-button danger" : "dash-button"}
              onClick={() =>
                change.mutate({
                  action: remove ? "remove" : "unblock",
                  id: turf.id,
                  key: initial,
                })
              }
            >
              {remove ? "Confirm deletion" : "Unblock slot"}
            </button>
            <button className="dash-button secondary" data-dialog-close>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <SlotForm
          {...{ turf, slot, initial, now, last }}
          remove={() => set(true)}
          done={(date) => {
            close();

            if (!slot) go(date);
          }}
        />
      )}
    </Modal>
  );
}
