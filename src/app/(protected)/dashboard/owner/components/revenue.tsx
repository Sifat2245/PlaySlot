import { useState } from "react";
import { money } from "@/lib/player";
import { shift, shortDate, dayOf } from "@/lib/owner/time";
import { useOwner } from "./owner-provider";

function bucket(date: string, period: string) {
  if (period === "Monthly") return date.slice(0, 7) + "-01";
  if (period === "Weekly") return shift(date, -((dayOf(date) + 1) % 7));

  return date;
}

export default function Revenue() {
  const { income, today } = useOwner();
  const [period, choose] = useState("Daily");
  const [from, start] = useState(shift(today, -13));
  const [to, end] = useState(today);
  const totals = new Map<string, number>();

  const valid =
    from && to && from <= to && to <= today && from >= shift(today, -365);

  if (valid)
    for (let day = from; day <= to; day = shift(day, 1))
      totals.set(bucket(day, period), 0);

  for (const row of income) {
    if (row.date < from || row.date > to || !valid) continue;

    const key = bucket(row.date, period);
    totals.set(key, (totals.get(key) || 0) + row.amount);
  }

  const peak = Math.max(1, ...totals.values());
  const sum = Array.from(totals.values()).reduce((a, b) => a + b, 0);

  return (
    <section className="dash-box owner-panel">
      <div className="owner-heading">
        <h2>Revenue overview</h2>
        <div className="owner-switch">
          {["Daily", "Weekly", "Monthly"].map((p) => (
            <button
              key={p}
              aria-pressed={period === p}
              onClick={() => {
                choose(p);
                start(
                  shift(
                    today,
                    p === "Daily" ? -13 : p === "Weekly" ? -55 : -179,
                  ),
                );
                end(today);
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <div className="owner-heading revenue-controls">
        <strong>{money(sum)}</strong>
        <div>
          <input
            type="date"
            aria-label="Revenue from"
            min={shift(today, -365)}
            max={to}
            value={from}
            onChange={(e) => start(e.target.value)}
          />{" "}
          –{" "}
          <input
            aria-label="Revenue to"
            type="date"
            min={from}
            max={today}
            value={to}
            onChange={(e) => end(e.target.value)}
          />
        </div>
      </div>
      {!valid ? (
        <p role="alert">Choose a valid range within the last year.</p>
      ) : (
        <div className="owner-plot" aria-label="Revenue by payment date">
          {Array.from(totals).map(([date, amount]) => {
            const label =
              period === "Monthly"
                ? new Date(date + "T00:00Z").toLocaleDateString("en-GB", {
                    month: "short",
                    year: "2-digit",
                    timeZone: "UTC",
                  })
                : shortDate(date);

            return (
              <div
                key={date}
                tabIndex={0}
                aria-label={label + " " + money(amount)}
              >
                <div className="bar-area">
                  <i
                    style={{ height: Math.max(1, (amount * 100) / peak) + "%" }}
                  />
                  <span>{money(amount)}</span>
                </div>
                <small>{label}</small>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
