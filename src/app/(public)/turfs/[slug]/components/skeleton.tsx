import { Lines, Panel, Skeleton } from "@/components/skeleton";
import styles from "../details.module.css";

export default function TurfDetailsSkeleton() {
  return (
    <main
      className={styles.page}
      role="status"
      aria-label="Loading turf details"
    >
      <div className={styles.wrap}>
        <Skeleton className="mb-6 h-5 w-60 max-w-full" />
        <div className={styles.layout}>
          <div className="grid gap-4">
            <Skeleton className="aspect-[1.9] rounded-2xl" />
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((n) => (
                <Skeleton key={n} className="aspect-video" />
              ))}
            </div>
          </div>
          <aside className="grid gap-5">
            <Panel>
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-9 w-40" />
              <Skeleton className="h-12" />
            </Panel>
            <Panel>
              <div className="flex items-center gap-3">
                <Skeleton className="size-14 rounded-full" />
                <Lines />
              </div>
              <Lines />
            </Panel>
          </aside>
          <Panel>
            <Skeleton className="h-7 w-40" />
            <Lines />
            <Lines />
          </Panel>
        </div>
      </div>
    </main>
  );
}
