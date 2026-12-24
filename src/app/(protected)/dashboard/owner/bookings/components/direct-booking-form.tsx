import { useState, useSyncExternalStore } from "react";
import type { Venue } from "@/types/owner";
import { getDhakaDateTime, slotPrice, subscribeToClock } from "@/lib/date-time";
import { shift } from "@/lib/owner/time";
import { useSlots } from "@/hooks/api/owner/slots";
import { useBookForPlayer } from "@/hooks/api/owner/bookings";
import { useOwner } from "../../components/owner-provider";
import { Problem } from "../../components/shared";
import PlayerFields from "./player-fields";
import BookingSlotFields from "./booking-slot-fields";

type Props = {
  turfs: Venue[];
  initial: string;
  initialTurf?: string;
  close: () => void;
  onBooked: (id: string, date: string) => void;
};

export default function DirectBookingForm({
  turfs,
  initial,
  initialTurf,
  close,
  onBooked,
}: Props) {
  const { today, notify } = useOwner();

  const [id, setId] = useState(
    turfs.find((t) => t.id === initialTurf)?.id ?? turfs[0].id,
  );

  const turf = turfs.find((t) => t.id === id);
  const [day, setDay] = useState(initial.slice(0, 10));
  const [key, select] = useState(initial.includes("T") ? initial : "");
  const last = shift(today, (turf?.horizon ?? 1) - 1);
  const date = day >= today && day <= last ? day : today;

  const now = useSyncExternalStore(subscribeToClock, getDhakaDateTime).replace(
    " ",
    "T",
  );

  const report = useSlots(id, date);

  const slots = Object.values(report.data ?? {})
    .filter(
      (s) => s.key.startsWith(date) && s.key > now && !s.booking && !s.reason,
    )
    .sort((a, b) => a.key.localeCompare(b.key));

  const slot = slots.find((s) => s.key === key);

  const change = useBookForPlayer((message) => {
    notify(message);
    close();
    onBooked(id, date);
  });

  if (!turf) return <p role="alert">This turf is no longer available.</p>;

  const price = slot && (slot.price ?? slotPrice(turf.price, slot.duration));

  return (
    <form
      className="dash-form owner-fields direct-booking"
      onSubmit={(e) => {
        e.preventDefault();

        if (!slot || !price || change.isPending) return;

        const data = new FormData(e.currentTarget);

        change.mutate(
          {
            action: "book",
            id,
            key,
            price,
            duration: slot.duration,
            name: String(data.get("name")),
            phone: String(data.get("phone")),
            paid: ["paid", "cash"].includes(String(data.get("payment"))),
            cash: data.get("payment") === "cash",
          },
          { onError: () => report.refetch() },
        );
      }}
    >
      {turfs.length === 1 ? (
        <strong className="span-full">{turf.name}</strong>
      ) : (
        <label className="span-full">
          Turf
          <select
            value={id}
            disabled={change.isPending}
            onChange={(e) => {
              setId(e.target.value);
              select("");
            }}
          >
            {turfs.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <BookingSlotFields
        {...{ today, last, date, slots, slot, price, select }}
        changeDate={(d) => {
          setDay(d);
          select("");
        }}
        loading={report.isPending}
        failed={report.isError}
        disabled={change.isPending}
      />
      <PlayerFields slotKey={key} />
      {change.error && (
        <div className="span-full">
          <Problem error={change.error} />
        </div>
      )}
      <div className="dash-actions span-full">
        <button
          className="dash-button"
          disabled={change.isPending || !slot || report.isError}
        >
          {change.isPending ? "Booking…" : "Confirm booking"}
        </button>
        <button
          type="button"
          className="dash-button secondary"
          data-dialog-close
          disabled={change.isPending}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
