import { useState } from "react";
import type { Activity } from "@/types/admin";
import { money, slotTime, displayDate } from "@/lib/player";
import { Badge } from "../../components/common";
import Modal from "../../components/modal";
import { canDownload, receiptLink } from "./records";
import Facts from "./facts";

export default function ActivityDetails({
  scope = "admin",
  item: b,
  payment,
  close,
}: {
  scope?: "admin" | "owner";
  item: Activity;
  payment: boolean;
  close: () => void;
}) {
  const [transaction, set] = useState(payment);
  const player = b.player;

  const contact = {
    Player: player.name,
    Phone: player.phone,
    ...(player.email && { Email: player.email }),
    Turf: b.venue,
    Owner: b.owner.name,
    "Owner phone": b.owner.phone,
  };

  const paid = {
    "Payment status": <Badge value={b.payment} />,
    Amount: money(b.amount),
    Method: b.payment === "Unpaid" ? "—" : b.method,
  };

  return (
    <Modal
      key={String(transaction)}
      title={transaction ? "Transaction details" : "Booking #" + b.id}
      drawer={!transaction}
      close={close}
    >
      {transaction ? (
        <Facts
          items={{
            "Transaction ID": b.transaction,
            ...(b.intent && { "Stripe payment intent": b.intent }),
            "Booking ID": "#" + b.id,
            ...contact,
            ...paid,
            Currency: "BDT",
            "Payment date": b.paidOn ? displayDate(b.paidOn) : "—",
            "Refund amount": money(
              b.payment.startsWith("Refund") ? b.amount : 0,
            ),
            "Refund reference": b.refund,
          }}
        />
      ) : (
        <Facts
          items={{
            Status: <Badge value={b.status} />,
            ...contact,
            Sport: b.sport,
            Date: displayDate(b.date),
            "Time (Dhaka)": slotTime(b.start, b.duration),
            Duration: b.duration + " min",
            ...paid,
            ...(b.reason && { Reason: b.reason }),
            Created: (b.createdAt ?? b.created).replace("T", " "),
            Updated: b.updated.replace("T", " "),
          }}
        />
      )}
      <div className="dash-actions">
        {transaction ? (
          <>
            <button className="dash-button" onClick={() => set(false)}>
              View booking
            </button>
            {canDownload(b.payment) && (
              <a
                className="dash-button secondary"
                download
                href={receiptLink(b.transaction, scope)}
              >
                Download receipt
              </a>
            )}
          </>
        ) : b.payment !== "Unpaid" && b.transaction ? (
          <button className="dash-button" onClick={() => set(true)}>
            View payment
          </button>
        ) : (
          <p>No payment recorded.</p>
        )}
      </div>
    </Modal>
  );
}
