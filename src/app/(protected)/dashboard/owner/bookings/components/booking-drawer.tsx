import Image from "next/image";
import { CircleUserRound } from "lucide-react";
import { useState } from "react";
import type { RequestRow } from "@/types/owner";
import { money, displayDate, slotTime } from "@/lib/player";
import BookingActions from "./booking-actions";
import { Badge } from "../../../components/common";
import Modal from "../../../components/modal";
import { useUpdateBooking } from "@/hooks/api/owner/bookings";
import { Problem } from "../../components/shared";
import RejectForm from "./reject-form";

function Facts({ items }: { items: Record<string, React.ReactNode> }) {
  return (
    <dl className="dash-details">
      {Object.entries(items).map(([title, value]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

type Props = {
  booking: RequestRow;
  reject: boolean;
  close: () => void;
  notify: (message: string) => void;
};

export default function BookingDrawer({
  booking: b,
  close,
  reject,
  notify,
}: Props) {
  const [rejecting, set] = useState(reject);

  const action = useUpdateBooking((message) => {
    close();
    notify(message);
  });

  if (rejecting)
    return (
      <Modal title="Reject booking" close={close}>
        <RejectForm booking={b} back={() => set(false)} action={action} />
      </Modal>
    );

  const paid = b.payment !== "Unpaid";

  return (
    <Modal title={"Booking #" + b.id} close={close} drawer>
      <div className="owner-person">
        {b.player.photo ? (
          <Image width={54} height={54} src={b.player.photo} alt="" />
        ) : (
          <CircleUserRound size={44} aria-hidden />
        )}
        <div>
          <strong>{b.player.name}</strong>
          {b.player.email && (
            <a href={"mailto:" + b.player.email}>{b.player.email}</a>
          )}
          <a href={"tel:" + b.player.phone}>{b.player.phone}</a>
        </div>
      </div>
      <Facts
        items={{
          Turf: b.venue,
          Sport: b.sport,
          Date: displayDate(b.date),
          "Slot (Dhaka)": slotTime(b.start, b.duration),
          Duration: b.duration + " minutes",
          Status: <Badge value={b.status} />,
          Created: displayDate(b.created),
          ...(b.direct && { "Booked by": "Turf owner" }),
          ...(b.reason ? { Reason: b.reason } : {}),
        }}
      />
      <h2>Payment details</h2>
      <Facts
        items={{
          ...(!b.direct && { Transaction: paid ? b.transaction : "—" }),
          Amount: money(b.amount),
          Method: paid ? b.method : b.direct ? "Pay at venue" : "—",
          "Payment date": paid ? displayDate(b.paidOn) : "—",
          Payment: <Badge value={b.payment} />,
          Refund: b.payment.startsWith("Refund") ? b.payment : "None",
        }}
      />
      <Problem error={action.error} />
      <BookingActions booking={b} action={action} reject={() => set(true)} />
    </Modal>
  );
}
