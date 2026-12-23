import type { PlayerBooking } from "@/types/player";
import { displayDate, money, hasReceipt } from "@/lib/player";
import { Badge, Receipt } from "../../../components/common";
import Modal from "../../../components/modal";

export default function TransactionDialog({
  booking: b,
  close,
}: {
  booking: PlayerBooking;
  close: () => void;
}) {
  return (
    <Modal title="Transaction details" close={close}>
      <dl className="dash-details">
        <div>
          <dt>Transaction ID</dt>
          <dd>{b.transactionId}</dd>
        </div>
        <div>
          <dt>Booking ID</dt>
          <dd>#{b.id}</dd>
        </div>
        <div>
          <dt>Turf</dt>
          <dd>{b.venue}</dd>
        </div>
        <div>
          <dt>Payment date</dt>
          <dd>{displayDate(b.paymentDate)}</dd>
        </div>
        <div>
          <dt>Payment method</dt>
          <dd>{b.method}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>
            <Badge value={b.payment} />
          </dd>
        </div>
        <div>
          <dt>Amount</dt>
          <dd>{money(b.amount)}</dd>
        </div>
      </dl>
      {b.payment.startsWith("Refund") && (
        <div className="refund-state">
          <h3>Refund status</h3>
          <p>
            {b.payment === "Refunded"
              ? money(b.amount) + " returned to " + b.method + "."
              : "Your full refund has been requested and is being processed."}
          </p>
          <ol>
            <li>Requested</li>
            <li>Processing</li>
            <li className={b.payment === "Refunded" ? "" : "incomplete"}>
              Refunded
            </li>
          </ol>
        </div>
      )}
      {hasReceipt(b) && <Receipt b={b} />}
    </Modal>
  );
}
