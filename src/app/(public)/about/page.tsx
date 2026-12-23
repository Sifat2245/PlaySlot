import { ChevronRight } from "lucide-react";
import Link from "next/link";
import AboutStory from "./components/about-story";
import MatchFormats from "./components/match-formats";
import AboutFaq from "./components/about-faq";
import styles from "./about.module.css";

export const metadata = {
  title: "About PlaySlot | Football turfs in Dhaka",
  description:
    "Learn how PlaySlot helps football teams in Dhaka find pitches, compare hourly rates and check available slots.",
};

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-sm"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight size={14} />
            <span aria-current="page">About</span>
          </nav>
          <h1>
            About <span>PlaySlot</span>
          </h1>
          <p>
            Helping football teams across Dhaka find a pitch and a time that
            works for everyone.
          </p>
        </div>
      </section>
      <AboutStory />
      <MatchFormats />
      <AboutFaq />
    </main>
  );
}
