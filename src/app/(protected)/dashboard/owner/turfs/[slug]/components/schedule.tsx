import { useState, useSyncExternalStore } from "react";
import BookForPlayer from "../../../bookings/components/book-for-player";
import TurfBookings from "../../components/turf-bookings";
import { Ban, CalendarOff } from "lucide-react";
import { subscribeToClock, getDhakaDateTime } from "@/lib/date-time";
import { freeStarts, operating, shift, shortDate } from "@/lib/owner/time";
import type { Venue, CalendarCell } from "@/types/owner";
import { LoadState } from "../../../../components/common";
import { useReport } from "../../../components/api";
import SlotGrid from "./slot-grid";
import BlockForm from "./block-form";
import SlotDialog from "./slot-dialog";

type Props = {
  turf: Venue;
  date: string;
  weekly: boolean;
  last: string;
  go: (date: string) => void;
  edit?: string;
  open: (key?: string) => void;
};

export default function Schedule({
  turf,
  date,
  weekly,
  last,
  go,
  edit,
  open,
}: Props) {
  const clock = useSyncExternalStore(
    subscribeToClock,
    getDhakaDateTime,
    () => null,
  );

  const now = clock?.replace(" ", "T") || "";

  const { data, isError, refetch } = useReport<Record<string, CalendarCell>>(
    "slots",
    { id: turf.id, date },
  );

  const [selected, set] = useState<string[]>([]);
  const [blocking, block] = useState<"day" | "selected">();

  if (!data || !now) return <LoadState failed={isError} retry={refetch} />;

  const days = Array.from({ length: weekly ? 7 : 1 }, (_, i) => shift(date, i));

  const empty = new Set(
    days.flatMap((day) =>
      freeStarts(turf, day, data).map((h) => day + "T" + h),
    ),
  );

  const editable = (key: string) =>
    key > now &&
    key.slice(0, 10) <= last &&
    operating(turf, key, data[key]?.duration) &&
    !data[key]?.booking &&
    !data[key]?.reason;

  const dayKeys = [...Object.keys(data), ...empty].filter(
    (key) => key.startsWith(date) && editable(key),
  );

  const chosen = selected.filter((k) => data[k] && editable(k));

  function toggle(key: string) {
    set(
      chosen.includes(key) ? chosen.filter((k) => k !== key) : [...chosen, key],
    );
  }

  const legend = [
    "Available",
    "Reserved",
    "Pending approval",
    "Booked",
    "Blocked",
  ];

  return (
    <>
      <section className="owner-calendar dash-box">
        <div className="owner-heading">
          <div>
            <h2>
              {shortDate(date)}
              {weekly ? " – " + shortDate(days[6]) : ""}
            </h2>
            <p className="dash-help">
              Select one slot to book or several to block. Use the pencil to
              edit.
            </p>
          </div>
          <div className="dash-actions">
            <BookForPlayer
              turf={turf}
              date={date}
              selected={chosen}
              onBooked={(_, day) => {
                set([]);
                go(day);
              }}
            />
            <TurfBookings turf={turf} className="dash-button secondary" />
            <button
              className="dash-button secondary"
              disabled={!dayKeys.length}
              onClick={() => block("day")}
            >
              <CalendarOff size={16} />
              Block day
            </button>
            {chosen.length > 0 && (
              <button
                className="dash-button danger"
                onClick={() => block("selected")}
              >
                <Ban size={16} />
                Block selected ({chosen.length})
              </button>
            )}
          </div>
        </div>
        <div className="slot-legend">
          {legend.map((s) => (
            <span key={s} data-state={s}>
              {s}
            </span>
          ))}
        </div>
        <SlotGrid
          {...{ days, empty, data, turf, now, last, chosen, toggle, open }}
        />
      </section>
      {blocking && (
        <BlockForm
          turf={turf}
          keys={blocking === "day" ? dayKeys : chosen}
          day={blocking === "day" ? date : undefined}
          close={() => block(undefined)}
          done={() => {
            block(undefined);
            set([]);
          }}
        />
      )}
      {edit && (
        <SlotDialog
          turf={turf}
          slot={data[edit]}
          initial={
            edit === date ? (dayKeys.find((key) => !data[key]) ?? date) : edit
          }
          {...{ now, last, go }}
          close={() => open(undefined)}
        />
      )}
    </>
  );
}
