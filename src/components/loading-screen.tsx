import styles from "./loading-screen.module.css";

export default function LoadingScreen({
  initial = false,
}: {
  initial?: boolean;
}) {
  return (
    <div
      className={initial ? `${styles.screen} ${styles.initial}` : styles.screen}
      role="status"
      aria-label="Loading PlaySlot"
    >
      <svg
        className={styles.shuttle}
        width="44"
        height="44"
        viewBox="0 0 48 48"
        fill="none"
        stroke="var(--color-navy)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <g transform="translate(29 29) rotate(-45) scale(.88) translate(-24 -24)">
          <path d="M16 36 4 9Q3 4 7 3Q11 2 13 7L21 36M21 36 19 5Q19 1 24 1Q29 1 29 5L27 36M27 36 35 7Q37 2 41 3Q45 4 44 9L32 36" />
          <path d="M12 25Q24 29 36 25M15 32Q24 35 33 32" />
          <path
            fill="var(--color-lime-brand)"
            d="M16 36Q24 39 32 36V39a8 8 0 0 1-16 0Z"
          />
        </g>
      </svg>
    </div>
  );
}
