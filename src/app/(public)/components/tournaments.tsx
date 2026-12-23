import Image from "next/image";

export type Tournament = {
  id: string;
  name: string;
  area: string;
  players: number;
  teams: number;
  format: string;
  minutes: number;
  image: string;
};
export default function Tournaments({
  tournaments,
}: {
  tournaments: Tournament[];
}) {
  return (
    <section id="tournaments" className="wrap block-space">
      <small>Upcoming events · Demo</small>
      <h2>
        Compete <span>&amp;</span> conquer
      </h2>
      <div className="cards">
        {tournaments.map((event) => (
          <article className="card" key={event.id}>
            <Image src={event.image} width={480} height={270} alt="" />
            <h3>{event.name}</h3>
            <p>
              {event.area} · {event.players}-a-side
            </p>
            <details>
              <summary>Tournament details</summary>
              <p>
                {event.teams} teams · {event.format} · {event.minutes} minute
                matches
              </p>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
