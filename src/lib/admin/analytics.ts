import { type Data, volume } from "./platform";
import { shift, shortDate } from "@/lib/owner/time";
import { statuses } from "./report";
import type { Analytics } from "@/types/admin";

export function analytics(
  { accounts, courts, bookings, payments }: Data,
  today: string,
): Analytics {
  const roles = (role: string) =>
    accounts.filter((u) => u.role === role).length;

  function series(mode: string, growth = false): [string, number][] {
    const monthly = mode === "Monthly",
      step = mode === "Weekly" ? 7 : 1;

    const count = monthly ? 6 : step === 7 ? 8 : 14;

    const boundary = (i: number) => {
      if (!monthly) return shift(today, 1 + (i - count) * step);

      const d = new Date(today.slice(0, 7) + "-01");
      d.setUTCMonth(d.getUTCMonth() + i - count + 1);

      return d.toISOString().slice(0, 10);
    };

    return Array.from({ length: count }, (_, i) => {
      const from = boundary(i),
        to = boundary(i + 1);

      const inside = (day: string) => day >= from && day < to;

      return [
        monthly ? shortDate(from).split(" ").at(-1)! : shortDate(from),
        growth
          ? accounts.filter((u) => inside(u.memberSince)).length
          : volume(payments.filter((b) => inside(b.paidOn))),
      ];
    });
  }

  return {
    metrics: {
      "Total users": accounts.length,
      "Total players": roles("Player"),
      "Total turf owners": roles("Turf Owner"),
      "Total turfs": courts.length,
      "Total bookings": bookings.length,
      "Total payment volume": volume(payments),
      "Pending bookings": bookings.filter((b) => b.status === "Pending").length,
      "Blocked users": accounts.filter((u) => u.block).length,
    },
    charts: {
      Daily: series("Daily"),
      Weekly: series("Weekly"),
      Monthly: series("Monthly"),
      growth: series("Monthly", true),
      status: statuses.map((s) => [
        s,
        bookings.filter((b) => b.status === s).length,
      ]),
      sports: [...new Set(bookings.map((b) => b.sport))]
        .map((s): [string, number] => [
          s,
          bookings.filter((b) => b.sport === s).length,
        ])
        .sort((a, b) => b[1] - a[1]),
    },
    users: accounts.slice(0, 5),
    turfs: [...courts].sort((a, b) => b.volume - a.volume).slice(0, 5),
    bookings: bookings.slice(0, 5),
    payments: payments.slice(0, 5),
  };
}
