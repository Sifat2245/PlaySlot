import Link from "next/link";
import { useOwner } from "./owner-provider";

const colors = ["#f2b540", "#276dc2", "#91c210", "#b7c4cf", "#dc5666"];

export default function Breakdown() {
  const { counts } = useOwner();
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  let angle = 0;

  const stops = Object.values(counts).map((count, i) => {
    const start = angle;
    angle += (count * 360) / (total || 1);

    return colors[i] + " " + start + "deg " + angle + "deg";
  });

  return (
    <section className="dash-box owner-panel">
      <h2>Booking overview</h2>
      <div className="owner-breakdown">
        <div
          className="owner-ring"
          style={{
            background: total
              ? "conic-gradient(" + stops.join(",") + ")"
              : "#eee",
          }}
        >
          <div>
            <strong>{total}</strong>Bookings
          </div>
        </div>
        <div>
          {Object.entries(counts).map(([label, n], i) => (
            <Link
              key={label}
              href={"/dashboard/owner/bookings?status=" + label}
            >
              <i style={{ background: colors[i] }} />
              {label}
              <b>{n}</b>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
