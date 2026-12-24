import { readHours } from "@/lib/owner/forms";
import type { Venue } from "@/types/owner";
import Modal from "../../../../components/modal";
import { useOwner } from "../../../components/owner-provider";
import { useUpdateSlots } from "@/hooks/api/owner/slots";
import { Problem } from "../../../components/shared";
import OperatingHours from "../../../components/operating-hours";

type Props = {
  turf: Venue;
  close: () => void;
};

export default function Generate({ turf, close }: Props) {
  const { notify } = useOwner();
  const action = useUpdateSlots(notify);

  return (
    <Modal title="Generate slots" close={close}>
      <p className="dialog-note">
        Set the default duration and update available slots for the selected
        days and hours in your {turf.horizon}-day window. Bookings, blocks and
        custom prices stay unchanged.
      </p>
      <form
        key={turf.id}
        className="dash-form owner-fields"
        onSubmit={(e) => {
          e.preventDefault();
          action.mutate(
            {
              action: "generate",
              id: turf.id,
              ...readHours(new FormData(e.currentTarget)),
            },
            { onSuccess: close },
          );
        }}
      >
        <strong className="span-full">{turf.name}</strong>
        <OperatingHours turf={turf} limit />
        <div className="span-full">
          <Problem error={action.error} />
        </div>
        <div className="dash-actions span-full">
          <button className="dash-button" disabled={action.isPending}>
            Generate slots
          </button>
          <button
            type="button"
            className="dash-button secondary"
            data-dialog-close
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
