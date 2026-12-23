import Image from "next/image";
import Action from "./action";

export default function About() {
  return (
    <section id="about" className="wrap block-space">
      <small>About PlaySlot</small>
      <h2>
        From weekly kickabouts to local leagues, <span>find a pitch</span> that
        suits your team.
      </h2>
      <div className="about-grid">
        <div>
          <p>
            Compare football turfs across Dhaka by neighbourhood, surface and
            team size. Pick a one-hour slot and check the total before you book.
          </p>
            <Action href="/about">About PlaySlot</Action>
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
  );
}
