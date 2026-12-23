import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "../about.module.css";

const formats = [
  { size: 5, image: "/turfs/indoor-arena-d1.jpg" },
  { size: 7, image: "/turfs/stadium-court-b3.jpg" },
  { size: 11, image: "/turfs/elite-pitch-c2.jpg" },
];

export default function MatchFormats() {
  return (
    <section className={styles.formats}>
      <div className={styles.wrap}>
        <p className={styles.eyebrow}>Match formats</p>
        <h2>How many are playing?</h2>
        <div className={styles.grid}>
          {formats.map(({ size, image }) => (
            <Link key={size} href={`/turfs?size=${size}`}>
              <Image
                src={image}
                alt=""
                fill
                sizes="(max-width: 680px) 92vw, 32vw"
                className="object-cover"
              />
              <div>
                <h3>{size}-a-side</h3>
                <p>{size * 2} players</p>
              </div>
              <ArrowUpRight size={44} aria-hidden />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
