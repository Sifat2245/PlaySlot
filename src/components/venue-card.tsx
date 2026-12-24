import Image from "next/image";
import { MapPin, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import styles from "./venue-card.module.css";

type Metric = { icon: LucideIcon; label: string; value: ReactNode };

type Props = {
  name: string;
  photo: string;
  location: string;
  details: ReactNode;
  badges: ReactNode;
  metrics: Metric[];
  children: ReactNode;
  onDetails?: () => void;
};

export function Pill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "positive" | "negative" | "neutral" | "gold";
}) {
  return (
    <span className={styles.pill} data-tone={tone}>
      {children}
    </span>
  );
}

export default function VenueCard({
  name,
  photo,
  location,
  details,
  badges,
  metrics,
  children,
  onDetails,
}: Props) {
  const cover = (
    <Image
      unoptimized={photo.startsWith("/backend/")}
      src={photo}
      alt=""
      width={60}
      height={60}
      className={styles.cover}
    />
  );

  return (
    <article className={styles.card} aria-label={name}>
      <div className={styles.header}>
        {onDetails ? (
          <button
            type="button"
            aria-label={"View details for " + name}
            aria-haspopup="dialog"
            onClick={onDetails}
          >
            {cover}
          </button>
        ) : (
          cover
        )}
        <div className={styles.identity}>
          <h2>
            {onDetails ? (
              <button type="button" aria-haspopup="dialog" onClick={onDetails}>
                {name}
              </button>
            ) : (
              name
            )}
          </h2>
          <div className={styles.details}>
            <span>
              <MapPin />
              {location}
            </span>
            {details}
          </div>
        </div>
        <div className={styles.badges}>{badges}</div>
      </div>
      <dl className={styles.metrics}>
        {metrics.map(({ icon: Icon, label, value }) => (
          <div key={label}>
            <dt>
              <Icon aria-hidden />
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className={styles.actions}>{children}</div>
    </article>
  );
}
