import Link from "next/link";
import { useState } from "react";
import { Clock3, Pencil, Trash2 } from "lucide-react";
import type { Listing } from "@/types/owner";
import Modal from "../../../components/modal";
import { useOwner } from "../../components/owner-provider";
import { useDeleteTurf } from "@/hooks/api/owner/turfs";
import { authError } from "@/services/auth.service";
import TurfBookings from "./turf-bookings";

export default function TurfActions({ turf }: { turf: Listing }) {
  const [deleting, setDeleting] = useState(false);
  const { notify } = useOwner();
  const close = () => setDeleting(false);

  const action = useDeleteTurf();

  function remove() {
    action.mutate(turf.id, {
      onSuccess: () => {
        close();
        notify("Turf removed.");
      },
    });
  }

  const path = "/dashboard/owner/turfs/" + turf.id;

  return (
    <>
      <Link href={path}>
        <Clock3 />
        Manage slots
      </Link>
      <TurfBookings turf={turf} />
      <Link href={path + "/edit"}>
        <Pencil />
        Edit turf
      </Link>
      <button
        data-danger
        disabled={turf.suspended}
        onClick={() => setDeleting(true)}
      >
        <Trash2 />
        Delete turf
      </button>
      {deleting && (
        <Modal title="Delete turf" close={close}>
          <p className="mb-4">
            {turf.protected
              ? turf.name + " has booking history and cannot be deleted."
              : "Remove " + turf.name + " and its photos permanently?"}
          </p>
          {action.error && <p role="alert">{authError(action.error)}</p>}
          <div className="dash-actions">
            <button className="dash-button secondary" data-dialog-close>
              {turf.protected ? "Close" : "Cancel"}
            </button>
            {!turf.protected && (
              <button
                disabled={action.isPending}
                className="dash-button danger"
                onClick={remove}
              >
                Delete turf
              </button>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}
