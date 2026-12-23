import { useState } from "react";
import { UserRoundPlus } from "lucide-react";
import type { Venue } from "@/types/owner";
import Modal from "../../../components/modal";
import { useOwner } from "../../components/owner-provider";
import DirectBookingForm from "./direct-booking-form";

type Props = {
  turf?: Venue;
  initialTurf?: string;
  date: string;
  selected?: string[];
  onBooked: (id: string, date: string) => void;
};

export default function BookForPlayer({
  turf,
  initialTurf,
  date,
  selected = [],
  onBooked,
}: Props) {
  const { turfs } = useOwner();
  const [initial, setInitial] = useState<string>();
  const active = turfs.filter((t) => t.active);

  const canBook = turf
    ? turf.active && selected.length === 1
    : active.some((t) => t.id === initialTurf);

  return (
    <>
      {canBook && (
        <button
          className="dash-button"
          aria-haspopup="dialog"
          onClick={() => setInitial(selected[0] ?? date)}
        >
          <UserRoundPlus size={17} /> Book for player
        </button>
      )}
      {initial !== undefined && (
        <Modal title="Book for player" close={() => setInitial(undefined)}>
          <DirectBookingForm
            turfs={turf ? [turf] : active}
            initial={initial}
            initialTurf={initialTurf}
            close={() => setInitial(undefined)}
            onBooked={onBooked}
          />
        </Modal>
      )}
    </>
  );
}
