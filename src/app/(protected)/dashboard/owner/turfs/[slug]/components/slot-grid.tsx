import { Fragment } from "react";
import SlotCell from "./slot-cell";

import { dayOf, shortDate } from "@/lib/owner/time";
import { weekdays } from "@/lib/owner/options";
import type { CalendarCell, Venue } from "@/types/owner";

type Props = {
  days: string[];
  empty: Set<string>;
  data: Record<string, CalendarCell>;
  turf: Venue;
  now: string;
  last: string;
  chosen: string[];
  toggle: (k: string) => void;
  open: (k: string) => void;
};

export default function SlotGrid({
  days,
  empty,
  data,
  turf,
  now,
  last,
  chosen,
  toggle,
  open,
}: Props) {
  const weekly = days.length > 1;

  const rows = [
    ...new Set(
      [...empty, ...Object.keys(data)]
        .filter((key) => days.includes(key.slice(0, 10)))
        .map((key) => key.slice(11)),
    ),
  ].sort();

  function cell(date: string, time: string) {
    const key = date + "T" + time;

    if (!data[key] && !empty.has(key)) return <span key={key} />;

    return (
      <SlotCell
        key={key}
        slot={data[key]}
        selected={chosen.includes(key)}
        {...{ date, time, now, last, turf, weekly, toggle, open }}
      />
    );
  }

  if (!weekly)
    return (
      <div className="slot-daily">{rows.map((h) => cell(days[0], h))}</div>
    );

  return (
    <div className="week-scroll">
      <div className="slot-week">
        <b>Start time</b>
        {days.map((d) => (
          <b key={d}>
            {weekdays[dayOf(d)]} {shortDate(d)}
          </b>
        ))}
        {rows.map((h) => (
          <Fragment key={h}>
            <b>{h}</b>
            {days.map((d) => cell(d, h))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
