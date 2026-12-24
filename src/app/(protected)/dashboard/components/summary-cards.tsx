import {
  CalendarDays,
  Clock3,
  CircleCheck,
  Wallet,
  ReceiptText,
  Undo2,
} from "lucide-react";
import type { PlayerSummary } from "@/types/player";
import { money } from "@/lib/player";

export default function SummaryCards({
  summary: s,
  payments,
}:
  | {
      summary: PlayerSummary;
      payments?: false;
    }
  | {
      summary: Pick<PlayerSummary, "spent" | "successful" | "refunded">;
      payments: true;
    }) {
  const spent = { label: "Total spent", value: money(s.spent), icon: Wallet };

  const cards = payments
    ? [
        spent,
        {
          label: "Successful payments",
          value: s.successful,
          icon: ReceiptText,
        },
        { label: "Total refunded", value: money(s.refunded), icon: Undo2 },
      ]
    : [
        { label: "Total bookings", value: s.total, icon: CalendarDays },
        { label: "Upcoming games", value: s.upcoming, icon: Clock3 },
        { label: "Completed games", value: s.completed, icon: CircleCheck },
        spent,
      ];

  return (
    <div className={`dash-metrics ${payments ? "payment-metrics" : ""}`}>
      {cards.map(({ label, value, icon: Icon }) => (
        <div className="dash-box metric" key={label}>
          <div>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
          <Icon size={42} />
        </div>
      ))}
    </div>
  );
}
