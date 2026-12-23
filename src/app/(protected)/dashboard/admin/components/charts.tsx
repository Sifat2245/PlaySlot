import { useState } from "react";
import type { Analytics } from "@/types/admin";
import { money } from "@/lib/player";

type Series = [string, number][];
const palette = ["#eea835", "#3678df", "#00a67a", "#dd6679", "#8292ab"];

function Trend({
  series,
  growth = false,
}: {
  series: Series;
  growth?: boolean;
}) {
  const max = Math.max(1, ...series.map((s) => s[1]));
  const heights = series.map(([, v]) => Math.round((100 * v) / max));

  const points = heights
    .map((v, i) => [(100 * i) / (heights.length - 1), 100 - v].join(","))
    .join(" ");

  const [index, set] = useState<number>();
  const selected = series[index ?? series.length - 1] ?? series.at(-1)!;
  const fmt = (v: number) => (growth ? v + " registrations" : money(v));

  return (
    <>
      <p className="admin-trend-label">
        {selected[0]} · <strong>{fmt(selected[1])}</strong>
      </p>
      <div
        className={"admin-plot " + (growth ? "growth" : "")}
        onMouseLeave={() => set(undefined)}
      >
        {!growth && (
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="wash" x2="0" y2="1">
                <stop stopColor="#9cd200" stopOpacity=".45" />
                <stop offset="1" stopColor="#9cd200" stopOpacity=".02" />
              </linearGradient>
            </defs>
            <polygon
              points={"0,100 " + points + " 100,100"}
              fill="url(#wash)"
            />
            <polyline
              points={points}
              stroke="#729c00"
              strokeWidth="3"
              fill="none"
              vectorEffect="non-scaling-stroke"
              strokeLinejoin="round"
            />
          </svg>
        )}
        {series.map(([label, n], i) => (
          <button
            key={label}
            className={index === i ? "picked" : ""}
            aria-label={label + " " + fmt(n)}
            onFocus={() => set(i)}
            onClick={() => set(i)}
            onMouseEnter={() => set(i)}
            style={{ height: heights[i] + "%" }}
          >
            {(!growth || n > 0) && <i />}
            {(growth || series.length < 10 || i % 2 === 0) && (
              <span>{label}</span>
            )}
          </button>
        ))}
      </div>
    </>
  );
}

function Ring({ series }: { series: Series }) {
  const total = series.reduce((s, item) => s + item[1], 0);

  const stops = series.map(([, n], i) => {
    const start =
      (100 * series.slice(0, i).reduce((sum, item) => sum + item[1], 0)) /
      (total || 1);

    const end = start + (100 * n) / (total || 1);

    return palette[i] + " " + start + "% " + end + "%";
  });

  return (
    <div className="admin-distribution">
      <div
        className="admin-ring"
        style={{ background: "conic-gradient(" + stops.join(",") + ")" }}
      >
        <div>
          <strong>{total}</strong>Bookings
        </div>
      </div>
      <div>
        {series.map(([name, n], i) => (
          <p key={name}>
            <i style={{ background: palette[i] }} />
            {name}
            <strong>{n}</strong>
          </p>
        ))}
      </div>
    </div>
  );
}

export default function Charts({ charts: c }: { charts: Analytics["charts"] }) {
  const [mode, set] = useState("Daily");

  return (
    <div className="admin-charts">
      <section className="dash-box">
        <div className="admin-inline">
          <h2>Payment volume</h2>
          <div className="admin-period">
            {["Daily", "Weekly", "Monthly"].map((m) => (
              <button key={m} aria-pressed={m === mode} onClick={() => set(m)}>
                {m}
              </button>
            ))}
          </div>
        </div>
        <Trend key={mode} series={c[mode]} />
      </section>
      <section className="dash-box">
        <h2>User growth</h2>
        <Trend series={c.growth} growth />
      </section>
      <section className="dash-box">
        <h2>Booking overview</h2>
        <Ring series={c.status} />
      </section>
      <section className="dash-box">
        <h2>Popular sports</h2>
        <div className="admin-sports">
          {c.sports.map(([sport, n], i) => (
            <div key={sport}>
              <p>
                {sport}
                <strong>{n}</strong>
              </p>
              <div>
                <i
                  style={{
                    width: (100 * n) / c.sports[0][1] + "%",
                    background: ["#153c5b", "#93c600", "#3e83d6", "#04a67d"][
                      i % 4
                    ],
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
