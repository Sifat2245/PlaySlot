import { Plus } from "lucide-react";
import Link from "next/link";
import styles from "../about.module.css";

export default function AboutFaq() {
  return (
    <section className={`${styles.wrap} ${styles.faq}`}>
      <div>
        <p className={styles.eyebrow}>Common questions</p>
        <h2>Before kick-off</h2>
      </div>
      <div>
        <details>
          <summary>
            How do I find a turf near me?
            <Plus aria-hidden />
          </summary>
          <p>
            Open the <Link href="/turfs">turf directory</Link> and choose your
            area in Dhaka. You can also filter by hourly price, surface and
            amenities such as floodlights or parking.
          </p>
        </details>
        <details>
          <summary>
            Can I compare times and prices?
            <Plus aria-hidden />
          </summary>
          <p>
            Each listing shows the hourly rate. Open a turf and select
            “Available slots” to see slot durations in Dhaka time. Choose a date
            and time to preview the total.
          </p>
        </details>
        <details>
          <summary>
            Can I reserve a pitch today?
            <Plus aria-hidden />
          </summary>
          <p>
            Sign in as a player and hold a future slot. Complete payment within
            the hold window. Your booking is confirmed automatically once
            payment is verified.
          </p>
        </details>
        <details>
          <summary>
            How can I join as a turf owner?
            <Plus aria-hidden />
          </summary>
          <p>
            Go to <Link href="/signup">Create account</Link> and select Turf
            Owner. Add your turf in the owner dashboard and submit it for
            approval.
          </p>
        </details>
      </div>
    </section>
  );
}
