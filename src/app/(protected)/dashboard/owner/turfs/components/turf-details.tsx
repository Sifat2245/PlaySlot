import Link from "next/link";
import { Pencil, Power } from "lucide-react";
import { useState } from "react";
import type { Listing } from "@/types/owner";
import { venueStatus } from "@/lib/owner/status";
import { money } from "@/lib/player";
import { weekdays } from "@/lib/owner/options";
import Modal from "../../../components/modal";
import { useRequestDeactivation } from "@/hooks/api/owner/turfs";
import { authError } from "@/services/auth.service";
import { useOwner } from "../../components/owner-provider";
import VenuePhotos from "./venue-photos";

export default function TurfDetails({
  turf: t,
  close,
}: {
  turf: Listing;
  close: () => void;
}) {
  const { notify } = useOwner();
  const [confirm, setConfirm] = useState(false);

  const request = useRequestDeactivation();

  function submitRequest() {
    request.mutate(t.id, {
      onSuccess: () => {
        notify(
          "Deactivation requested. The turf stays active until admin approval.",
        );
        close();
      },
    });
  }

  const area = t.area + ", " + t.city;

  const address = t.address.toLowerCase().includes(area.toLowerCase())
    ? t.address
    : t.address + " · " + area;

  const facts = {
    Sport: t.sport + " · " + t.kind,
    Surface: t.surface,
    "Court size": t.lengthM + " × " + t.widthM + " m",
    Capacity: t.players + " players",
    "Hourly rate": money(t.price),
    "Slot duration": t.duration + " minutes",
    Hours: t.open + " – " + t.close,
    "Operating days":
      t.days.length === 7
        ? "Every day"
        : t.days.map((d) => weekdays[d]).join(", "),
    "Booking window": t.horizon + " days",
    Contact: t.phone,
    Facilities: t.amenities.join(", ") || "None listed",
  };

  return (
    <Modal size="large" title={t.name} close={close}>
      <VenuePhotos turf={t} />
      <div className="turf-summary">
        <strong>{venueStatus(t)}</strong>
        <span>{address}</span>
        {t.map && (
          <a href={t.map} target="_blank" rel="noreferrer">
            Map ↗
          </a>
        )}
      </div>
      <p className="text-sm text-slate-600">{t.description}</p>
      <dl className="info-fields">
        {Object.entries(facts).map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {t.review === "deactivation" && (
        <p className="dash-help">
          This turf remains active until an admin approves the request.
        </p>
      )}
      {confirm ? (
        <div className="review-confirm">
          <p>
            Request deactivation? Players can still book until an admin
            approves. Existing bookings will be kept.
          </p>
          {request.error && <p role="alert">{authError(request.error)}</p>}
          <div className="dash-actions">
            <button
              className="dash-button secondary"
              onClick={() => setConfirm(false)}
            >
              Cancel
            </button>
            <button
              className="dash-button danger"
              disabled={request.isPending}
              onClick={submitRequest}
            >
              Send request
            </button>
          </div>
        </div>
      ) : (
        <div className="dash-actions turf-dialog-actions">
          <Link
            className="dash-button"
            onClick={close}
            href={"/dashboard/owner/turfs/" + t.id + "/edit"}
          >
            <Pencil size={16} />
            Edit turf
          </Link>
          {t.active && !t.review && (
            <button
              className="dash-button danger"
              onClick={() => setConfirm(true)}
            >
              <Power size={16} />
              Request deactivation
            </button>
          )}
        </div>
      )}
    </Modal>
  );
}
