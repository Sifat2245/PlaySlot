import Image from "next/image";

type Team = { name: string; goals: number; logo: string };
export type MatchResult = { id: string; home: Team; away: Team };
export default function MatchResults({ matches }: { matches: MatchResult[] }) {
  return (
    <section id="results" className="scores dark-band">
      <div className="wrap block-space">
        <small>Match results · Demo</small>
        <h2>
          Match <span>stats &amp;</span> performance
        </h2>
        {matches.map(({ id, home, away }) => (
          <div className="result" key={id}>
            {home.name}
            <Image src={home.logo} width={56} height={56} alt="" />
            <strong>
              {String(home.goals).padStart(2, "0")} –{" "}
              {String(away.goals).padStart(2, "0")}
            </strong>
            <Image src={away.logo} width={56} height={56} alt="" />
            <span>{away.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
