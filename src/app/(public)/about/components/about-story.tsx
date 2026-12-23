"use client";

import Image from "next/image";
import { useState } from "react";
import Action from "../../components/action";
import styles from "../about.module.css";

export default function AboutStory() {
  const [owner, setOwner] = useState(false);

  return (
    <section className={`${styles.wrap} ${styles.story}`}>
      <div className={styles.photo}>
        <Image
          src="/turfs/sprint-indoor-club.jpg"
          alt="Two football players competing for the ball on a small pitch"
          fill
          preload
          sizes="(max-width: 800px) 92vw, 48vw"
          className="object-cover"
        />
      </div>
      <div>
        <p className={styles.eyebrow}>Why PlaySlot</p>
        <h2>
          From the group chat <br />
          to the pitch.
        </h2>
        <p className={styles.copy}>
          Getting ten friends to agree on a time is hard enough. PlaySlot brings
          court sizes, hourly prices and open slots together so the team captain
          can settle the rest.
        </p>
        <div role="group" aria-label="Choose a role" className={styles.roles}>
          <button
            type="button"
            aria-pressed={!owner}
            onClick={() => setOwner(false)}
          >
            For players
          </button>
          <button
            type="button"
            aria-pressed={owner}
            onClick={() => setOwner(true)}
          >
            For turf owners
          </button>
        </div>
        <div aria-live="polite">
          <p className={styles.copy}>
            {owner
              ? "Give players the details they ask for before a match. A turf profile shows your pitch photos, facilities, rates, available hours and contact details."
              : "Search by neighbourhood, budget or team size. Check the surface and facilities, then share the turf link with your squad before you pick a slot."}
          </p>
          {owner ? (
            <Action href="/signup">Sign up as a turf owner</Action>
          ) : (
            <Action href="/turfs">Explore turfs</Action>
          )}
        </div>
      </div>
    </section>
  );
}
