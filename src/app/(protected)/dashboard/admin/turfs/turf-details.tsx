import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Court, TurfUpdate } from "@/types/admin";
import { money } from "@/lib/player";
import Modal from "../../components/modal";
import { Badge } from "../../components/common";
import Facts from "../components/facts";
import { useUpdateTurf } from "@/hooks/api/admin/turfs";
import { authError } from "@/services/auth.service";

export default function TurfDetails({
  turf: t,
  close,
}: {
  turf: Court;
  close: () => void;
}) {
  const [action, set] = useState<TurfUpdate["action"]>();
  const change = useUpdateTurf();

  const actions: TurfUpdate["action"][] = t.suspended
    ? ["restore"]
    : t.active
      ? ["deactivate", "suspend"]
      : ["activate"];

  const labels: Record<TurfUpdate["action"], string> = {
    suspend: "Suspend turf",
    restore: "Restore turf",
    activate: t.review ? "Approve turf" : "Activate turf",
    deactivate: t.review ? "Approve deactivation" : "Deactivate turf",
  };

  if (action)
    return (
      <Modal title={labels[action]} close={close}>
        <p>
          <strong>{t.name}</strong> · {t.owner.name}
        </p>
        <p className="my-4 dash-help">
          {action === "activate" || action === "restore"
            ? "Players will be able to find and book this turf."
            : "This will hide the listing and stop new bookings. Review existing confirmed bookings separately."}
        </p>
        {change.error && <p role="alert">{authError(change.error)}</p>}
        <div className="dash-actions">
          <button
            className={"dash-button " + (t.active ? "danger" : "")}
            disabled={change.isPending}
            onClick={() =>
              change.mutate({ action, id: t.id }, { onSuccess: close })
            }
          >
            Confirm
          </button>
          <button
            className="dash-button secondary"
            onClick={() => {
              change.reset();
              set(undefined);
            }}
          >
            Cancel
          </button>
        </div>
      </Modal>
    );

  return (
    <Modal title={t.name} drawer close={close}>
      <Image
        src={t.image}
        width={540}
        height={220}
        alt={t.name}
        unoptimized
        className="w-full h-40 object-cover rounded-xl"
      />
      <p className="dash-help">{t.description}</p>
      {t.suspended && t.confirmedBookings > 0 && (
        <Link
          className="block my-3 text-amber-800 underline"
          href={"/dashboard/admin/bookings?status=Approved&turf=" + t.id}
        >
          Review confirmed bookings ({t.confirmedBookings})
        </Link>
      )}
      <Facts
        items={{
          Status: <Badge value={t.status} />,
          "Confirmed bookings": t.confirmedBookings,
          Owner: t.owner.name,
          Email: t.owner.email,
          Phone: t.owner.phone || "—",
          Sport: t.sport,
          Location: t.address,
          "Hourly rate": money(t.price),
          Hours: t.open + " – " + t.close,
          Facilities: t.amenities.join(", "),
        }}
      />
      <div className="dash-actions">
        <Link
          className="dash-button secondary"
          href={"/dashboard/admin/bookings?turf=" + t.id}
        >
          View bookings
        </Link>
        {actions.map((a) => (
          <button
            className={"dash-button " + (a === "suspend" ? "danger" : "")}
            key={a}
            onClick={() => set(a)}
          >
            {labels[a]}
          </button>
        ))}
      </div>
    </Modal>
  );
}
