import { slotTime } from "@/lib/player";
import { Badge } from "../../components/common";
import { useOwner } from "./owner-provider";

export default function Schedule() {
  const { schedule, inspect } = useOwner();

  return (
    <div className="owner-schedule">
      {schedule.length ? (
        schedule.map((b) => (
          <button key={b.id} onClick={() => inspect(b)}>
            <span>{slotTime(b.start, b.duration)}</span>
            <div>
              <strong>{b.venue}</strong>
              <small>{b.player.name}</small>
            </div>
            <Badge value={b.status} />
          </button>
        ))
      ) : (
        <p className="dash-empty">No games scheduled today.</p>
      )}
    </div>
  );
}
