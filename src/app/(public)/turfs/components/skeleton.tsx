import { Skeleton, VenueSkeletons } from "@/components/skeleton";
import styles from "../turfs.module.css";

export function TurfFiltersSkeleton() {
  return (
    <div className={styles.filters} role="status" aria-label="Loading filters">
      <Skeleton className="h-6 w-24" />
      {[1, 2, 3].map((n) => (
        <div key={n} className="mt-6 grid gap-3">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-11" />
        </div>
      ))}
      {["size", "surface"].map((group) => (
        <div key={group} className="mt-6 grid gap-4">
          <Skeleton className="h-4 w-28" />
          {[1, 2, 3].map((n) => (
            <Skeleton key={n} className="h-4 w-2/3" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function DirectorySkeleton() {
  return (
    <div className={`${styles.wrap} ${styles.directory}`}>
      <div className={styles.toolbar}>
        <Skeleton className="h-12 w-1/2" />
        <Skeleton className="h-12 w-1/4" />
      </div>
      <div className={styles.layout}>
        <aside>
          <TurfFiltersSkeleton />
        </aside>
        <div className="grid content-start gap-5">
          <Skeleton className="h-9 w-44" />
          <VenueSkeletons />
        </div>
      </div>
    </div>
  );
}

export default function TurfsSkeleton() {
  return (
    <main className={styles.page}>
      <div className={styles.banner}>
        <div className={styles.wrap}>
          <Skeleton className="mb-4 h-4 w-32 opacity-30" />
          <Skeleton className="h-14 w-64 max-w-full opacity-30" />
        </div>
      </div>
      <DirectorySkeleton />
    </main>
  );
}
