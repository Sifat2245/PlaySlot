import {
  Users,
  UserRound,
  Store,
  Landmark,
  CalendarDays,
  Wallet,
  Clock3,
  UserRoundX,
  CheckCircle2,
  Ban,
  RotateCcw,
  CircleDollarSign,
} from "lucide-react";
import { money } from "@/lib/player";

const icons = [
  Users,
  UserRound,
  Store,
  Landmark,
  CalendarDays,
  Wallet,
  Clock3,
  UserRoundX,
];

function icon(label: string, i: number) {
  if (/volume|refunded|earnings/.test(label)) return CircleDollarSign;
  if (/Blocked|Suspended|Cancelled|Failed|Rejected/.test(label)) return Ban;
  if (/Active|Completed|Successful|Approved/.test(label)) return CheckCircle2;
  if (/Pending/.test(label)) return Clock3;
  if (/bookings/.test(label)) return CalendarDays;
  if (/refund/.test(label)) return RotateCcw;
  if (/turfs/.test(label)) return Store;

  return icons[i];
}

export default function Metrics({
  metrics,
}: {
  metrics: Record<string, number>;
}) {
  return (
    <div className="admin-stats" data-six={Object.keys(metrics).length === 6}>
      {Object.entries(metrics).map(([label, value], i) => {
        const Icon = icon(label, i);

        return (
          <div className="dash-box metric" key={label}>
            <div>
              <span>{label}</span>
              <strong>
                {/volume|refunded|earnings/.test(label)
                  ? money(value)
                  : value.toLocaleString("en-US")}
              </strong>
            </div>
            <Icon size={40} />
          </div>
        );
      })}
    </div>
  );
}
