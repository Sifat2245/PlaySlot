import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, CalendarDays, Clock3 } from "lucide-react";
import { displayDate, slotTime, startTime } from "@/lib/player";
import type { PlayerBooking } from "@/types/player";
import { Directions } from "../../components/common";

function Countdown({ game }: { game: PlayerBooking }) {
  const [seconds, setSeconds] = useState<number>();

  useEffect(() => {
    const tick = () =>
      setSeconds(Math.max(0, Math.ceil((startTime(game) - Date.now()) / 1000)));
    tick();
    const interval = setInterval(tick, 1000);

    return () => clearInterval(interval);
  }, [game]);

  if (seconds === undefined) return null;

  return (
    <div className="game-clock" role="timer" aria-label="Kickoff countdown">
      {[
        [Math.floor(seconds / 86400), "Days"],
        [Math.floor(seconds / 3600) % 24, "Hrs"],
        [Math.floor(seconds / 60) % 60, "Min"],
        [seconds % 60, "Sec"],
      ].map(([value, label]) => (
        <span key={label}>
          <b>{String(value).padStart(2, "0")}</b>
          {label}
        </span>
      ))}
    </div>
  );
}

export default function NextGame({
  game,
  onView,
}: {
  game?: PlayerBooking;
  onView: (b: PlayerBooking) => void;
}) {
  return (
    <section className="next-game">
      <Image
        unoptimized
        src={game?.image || "/banner/banner-bg.jpg"}
        fill
        sizes="(max-width: 950px) 100vw, 64vw"
        alt=""
        priority
      />
      <div className="game-inner">
        <div className="game-top">
          <h2>Upcoming game</h2>
          {game && <Countdown game={game} />}
        </div>
        {game ? (
          <>
            <div>
              <span className="game-sport">{game.sport}</span>
              <h3>{game.venue}</h3>
              <p>
                <MapPin size={16} />
                {game.address}
              </p>
              <div className="game-time">
                <p>
                  <CalendarDays size={16} />
                  {displayDate(game.date)}
                </p>
                <p>
                  <Clock3 size={16} />
                  {slotTime(game.start, game.duration)}
                </p>
              </div>
            </div>
            <div className="dash-actions">
              <button className="dash-button" onClick={() => onView(game)}>
                View booking
              </button>
              <Directions b={game} />
            </div>
          </>
        ) : (
          <>
            <h3>No upcoming games</h3>
            <Link href="/turfs" className="dash-button">
              Explore turfs
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
