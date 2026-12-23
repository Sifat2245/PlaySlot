import Image from "next/image";
import { Action, Brand } from "./hero";
const services = [
  [
    "Premium court booking",
    "Compare surfaces and hourly rates, then choose a time that works for the squad.",
  ],
  [
    "Tournaments",
    "Find the right format for your team, from five-a-side cups to full-pitch leagues.",
  ],
  [
    "Pro coaches",
    "Work on your first touch, finishing and positioning with a specialist coach.",
  ],
];
const articles = [
  [
    "How to choose a pitch for your next match",
    "Start with your squad size. A compact pitch gives ten players plenty of touches, while larger teams need space to stretch the defence. Check the surface before choosing boots.",
  ],
  [
    "Organising a football tournament",
    "Set the format and match length first. Leave room between fixtures for warm-ups, share the draw with captains and agree on a tie-break rule before kick-off.",
  ],
  [
    "Keeping a weekly game going",
    "Pick a regular evening, rotate captains and keep a short list of substitutes. Confirm the numbers a day ahead so everyone knows whether the match is on.",
  ],
];
export function Services() {
  return (
    <section className="dark-band offers">
      <div className="wrap block-space">
        <small>What we offer</small>
        <h2>
          Built for the <span>beautiful</span> game
        </h2>
        <div className="cards">
          {services.map(([title, text], i) => (
            <article key={title}>
              <Image
                src={"/icons/offer-icon-" + (i + 1) + ".svg"}
                width={40}
                height={40}
                alt=""
              />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Events() {
  return (
    <>
      <section id="tournaments" className="wrap block-space">
        <small>Upcoming events · Demo</small>
        <h2>
          Compete <span>&amp;</span> conquer
        </h2>
        <div className="cards">
          {["Winter Championship", "Kickoff Cup", "Nightfall Classic"].map(
            (event, i) => (
              <article className="card" key={event}>
                <Image
                  src={"/events/event-0" + (7 + i) + ".jpg"}
                  width={480}
                  height={270}
                  alt=""
                />
                <h3>{event}</h3>
                <p>
                  {["Mirpur", "Banani", "Uttara"][i]} · {[5, 7, 11][i]}-a-side
                </p>
                <details>
                  <summary>Tournament details</summary>
                  <p>
                    {[8, 16, 12][i]} teams ·{" "}
                    {["Knockout", "Group stage and playoffs", "Round robin"][i]}{" "}
                    · {[20, 30, 45][i]} minute matches
                  </p>
                </details>
              </article>
            ),
          )}
        </div>
      </section>
      <section className="feature">
        <div className="wrap">
          <h2>
            One <span>team.</span>
            <br />
            One pitch.
          </h2>
          <Action light href="#turfs">
            Find a turf
          </Action>
        </div>
      </section>
      <section id="about" className="wrap block-space">
        <small>About PlaySlot</small>
        <h2>
          From weekly kickabouts to local leagues, <span>find a pitch</span>{" "}
          that suits your team.
        </h2>
        <div className="about-grid">
          <div>
            <p>
              Compare football turfs across Dhaka by neighbourhood, surface and
              team size. Pick a one-hour slot and check the total before you
              book.
            </p>
            <Action href="#turfs">Explore turfs</Action>
          </div>
          {[1, 2].map((i) => (
            <Image
              key={i}
              src={"/aboutus/about-" + i + ".jpg"}
              alt="Football on a turf pitch"
              width={480}
              height={460}
            />
          ))}
        </div>
      </section>
    </>
  );
}
export function Community() {
  return (
    <>
      <section className="scores dark-band">
        <div className="wrap block-space">
          <small>Match results · Demo</small>
          <h2>
            Match <span>stats &amp;</span> performance
          </h2>
          {[
            ["Titan Warriors", "05 – 02", "Green Eagles"],
            ["Crimson Knights", "03 – 01", "Ivory Phoenix"],
            ["Nova Strikers", "03 – 03", "Steel Giants"],
            ["Golden Lions", "03 – 01", "Green Eagles"],
          ].map(([a, score, b], i) => (
            <div className="result" key={a}>
              {a}
              <Image
                src={"/icons/team-icon-" + (i * 2 + 1) + ".svg"}
                width={56}
                height={56}
                alt=""
              />
              <strong>{score}</strong>
              <Image
                src={
                  "/icons/team-icon-" +
                  (i === 3 ? 2 : i * 2 + 2) +
                  ".svg"
                }
                width={56}
                height={56}
                alt=""
              />
              <span>{b}</span>
            </div>
          ))}
        </div>
      </section>
      <section id="coaches" className="wrap block-space">
        <small>Coaching · Demo profiles</small>
        <h2>
          Train with <span>the best</span>
        </h2>
        <div className="cards coaches">
          {[
            "Diego Silva",
            "Emma Johnson",
            "Liam Martinez",
            "Sophia Williams",
          ].map((name, i) => (
            <article key={name}>
              <Image
                src={"/team/team-img-" + (i + 1) + ".png"}
                width={300}
                height={300}
                alt=""
              />
              <h3>{name}</h3>
              <p>
                {
                  [
                    "Strength and conditioning",
                    "Youth development",
                    "Ball control and finishing",
                    "Team tactics",
                  ][i]
                }
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="wrap ready">
        <h2>Ready to play?</h2>
        <Action light href="#turfs">
          Book a turf
        </Action>
      </section>
      <section className="wrap block-space" id="blog">
        <small>Latest articles</small>
        <h2>
          Articles &amp; <span>blogs</span>
        </h2>
        {articles.map(([title, text], i) => (
          <article className="post" key={title}>
            <h3>{title}</h3>
            <Image
              src={
                "/blog/blog-" + String(i + 8).padStart(2, "0") + ".jpg"
              }
              alt=""
              width={400}
              height={180}
            />
            <p>{text}</p>
          </article>
        ))}
      </section>
      <footer className="dark-band">
        <div className="wrap">
          <Brand />
          <a href="#turfs">Book a turf</a>
          <a href="#about">About PlaySlot</a>
          <a href="#home">Back to top ↑</a>
        </div>
        <p>
          Design preview · All venues, statistics, events and profiles are
          examples.
        </p>
      </footer>
    </>
  );
}
