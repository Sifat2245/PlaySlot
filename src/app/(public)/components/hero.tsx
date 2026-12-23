import Image from "next/image";
import Action from "./action";

export type HeroStat = { label: string; value: string };
export default function Hero({ stats }: { stats: HeroStat[] }) {
  return (
    <section className="stadium">
      <div className="wrap pitch">
        <div>
          <h1>
            Own <span>The</span> <em>Pitch</em>
          </h1>
          <p>
            Find a football turf,{" "}
            <strong>choose your time slot and get your team together</strong>{" "}
            for a five, seven or eleven-a-side match.
          </p>
        </div>
        <Image
          className="player"
          src="/banner/banner-1.png"
          alt="Footballer dribbling down the pitch"
          width={469}
          height={704}
          preload
          unoptimized
        />
        <div className="stats">
          <dl>
            {stats.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className="actions">
            <Action href="#turfs">Book a Turf</Action>
            <Action light href="#tournaments">
              View Tournaments
            </Action>
          </div>
        </div>
      </div>
    </section>
  );
}
