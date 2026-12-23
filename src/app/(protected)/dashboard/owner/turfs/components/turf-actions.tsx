import Link from "next/link";
import { useState } from "react";
import { Clock3, Pencil, Trash2 } from "lucide-react";
import type { Listing } from "@/types/owner";
import Modal from "../../../components/modal";
import { useOwner } from "../../components/owner-provider";
import { useCommand } from "../../components/api";
import { Problem } from "../../components/shared";
import TurfBookings from "./turf-bookings";

export default function TurfActions({ turf }: { turf: Listing }) {
  const [deleting, setDeleting] = useState(false);
  const { notify } = useOwner();
  const close = () => setDeleting(false);

  const action = useCommand((m) => {
    close();
    notify(m);
  });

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
      <button data-danger onClick={() => setDeleting(true)}>
        <Trash2 />
        Delete turf
      </button>
      {deleting && (
        <Modal title="Delete turf" close={close}>
          <p className="mb-4">
            {turf.protected
              ? turf.name +
                " has upcoming or pending bookings and cannot be deleted."
              : "Remove " + turf.name + "? Its booking history will be kept."}
          </p>
          <Problem error={action.error} />
          <div className="dash-actions">
            <button className="dash-button secondary" onClick={close}>
              {turf.protected ? "Close" : "Cancel"}
            </button>
            {!turf.protected && (
              <button
                disabled={action.isPending}
                className="dash-button danger"
                onClick={() => action.mutate({ action: "delete", id: turf.id })}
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
