import Image from "next/image";
import { ArrowUp, MapPin } from "lucide-react";
import Action from "./action";
import Brand from "./brand";
import styles from "./footer.module.css";

const menus = [
  {
    title: "Quick links",
    links: [
      ["Home", "/"],
      ["About PlaySlot", "/#about"],
      ["Services", "/#services"],
      ["Articles", "/#blog"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["Turfs", "/turfs"],
      ["Coaches", "/#coaches"],
      ["Tournaments", "/#tournaments"],
      ["Match results", "/#results"],
    ],
  },
];

export default function Footer({ turfs }: { turfs: { area: string }[] }) {
  const areas = [...new Set(turfs.map((turf) => turf.area))];

  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.columns}`}>
        <div className={styles.intro}>
          <Brand />
          <p>
            Find a football turf in Dhaka, check available slots and pick a time
            that works for your team.
          </p>
          <Action href="/turfs">Book a turf</Action>
        </div>
        {menus.map(({ title, links }) => (
          <div key={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {areas.length > 0 && (
          <div className={styles.locations}>
            <h2>Locations</h2>
            <p>
              <MapPin size={18} aria-hidden />
              Dhaka, Bangladesh
            </p>
            <ul>
              {areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className={styles.divider}>
        <div className={`wrap ${styles.bottom}`}>
          <span>© 2026 PlaySlot</span>
          <span>
            Design preview · All venues, statistics, events and profiles are
            examples.
          </span>
          <a href="#home">
            Back to top <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
      <div className={styles.pitch} aria-hidden="true">
        <Image
          className={styles.ball}
          src="/icons/football.svg"
          width={98}
          height={98}
          alt=""
        />
      </div>
    </footer>
  );
}
