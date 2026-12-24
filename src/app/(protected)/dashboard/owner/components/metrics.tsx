import {
  CalendarDays,
  CalendarCheck,
  Clock3,
  Store,
  ChartPie,
  Wallet,
  CircleCheck,
  Flag,
} from "lucide-react";
import type { TurfSummary } from "@/types/owner";
import { money } from "@/lib/player";
import { useOwner } from "./owner-provider";

export default function Metrics({
  bookings = false,
  summary,
}: {
  bookings?: boolean;
  summary?: TurfSummary;
}) {
  const { counts, income, turfs, schedule, occupancy } = useOwner();

  const common = [
    {
      label: "Total bookings",
      value: Object.values(counts).reduce((a, b) => a + b, 0),
      Icon: CalendarDays,
    },
    {
      label: "Pending bookings",
      value: counts.Pending,
      Icon: Clock3,
    },
  ];

  const cards = bookings
    ? [
        ...common,
        {
          label: "Approved bookings",
          value: counts.Approved,
          Icon: CircleCheck,
        },
        { label: "Completed bookings", value: counts.Completed, Icon: Flag },
      ]
    : [
        {
          label: "Total revenue",
          value: money(income.reduce((a, b) => a + b.amount, 0)),
          Icon: Wallet,
        },
        {
          label: "Total turfs",
          value: summary?.total ?? turfs.length,
          Icon: Store,
        },
        ...common,
        {
          label: "Today’s bookings",
          value: schedule.length,
          Icon: CalendarCheck,
        },
        { label: "Occupancy today", value: occupancy + "%", Icon: ChartPie },
      ];

  return (
    <div className={"dash-metrics " + (bookings ? "" : "owner-metrics")}>
      {cards.map(({ label, value, Icon }) => (
        <div key={label} className="dash-box metric">
          <div>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
          <Icon size={40} />
        </div>
      ))}
    </div>
  );
}
