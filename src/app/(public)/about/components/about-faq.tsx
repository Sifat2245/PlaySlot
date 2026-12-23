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
            “Available slots” to see one-hour sessions in Dhaka time. Choose a
            date and time to preview the total.
          </p>
        </details>
        <details>
          <summary>
            Can I reserve a pitch today?
            <Plus aria-hidden />
          </summary>
          <p>
            PlaySlot is currently a demo. You can try the booking flow with
            sample venues and schedules. Previewing a slot does not reserve a
            pitch or charge you.
          </p>
        </details>
        <details>
          <summary>
            How can I join as a turf owner?
            <Plus aria-hidden />
          </summary>
          <p>
            Go to <Link href="/signup">Create account</Link> and select Turf
            Owner. You can preview registration while we prepare to accept live
            listings.
          </p>
        </details>
      </div>
    </section>
  );
}
