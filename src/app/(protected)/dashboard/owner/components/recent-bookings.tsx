import Image from "next/image";
import { shortDate } from "@/lib/owner/time";
import { Badge } from "../../components/common";
import { useOwner } from "./owner-provider";

export default function RecentBookings() {
  const { recent, inspect } = useOwner();

  return (
    <div className="owner-recent">
      {recent.length ? (
        recent.map((b) => (
          <div key={b.id}>
            <button className="owner-person" onClick={() => inspect(b)}>
              {b.player.photo && (
                <Image src={b.player.photo} width={40} height={40} alt="" />
              )}
              <span>
                <strong>{b.player.name}</strong>
                <small>
                  {b.venue} · {shortDate(b.date)}, {b.start}
                </small>
              </span>
            </button>
            <Badge value={b.status} />
          </div>
        ))
      ) : (
        <p className="dash-empty">No bookings yet.</p>
      )}
    </div>
  );
}
