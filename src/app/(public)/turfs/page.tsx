import { Suspense } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { publicDirectory } from "@/lib/owner/public";
import LoadingScreen from "@/components/loading-screen";
import TurfDirectory from "./components/turf-directory";
import styles from "./turfs.module.css";

export const metadata = { title: "Find a turf | PlaySlot" };

export default function TurfsPage() {
  return (
    <main className={styles.page}>
      <div className={styles.banner}>
        <div className={styles.wrap}>
          <div className="flex items-center gap-2 text-sm">
            <Link href="/">Home</Link>
            <ChevronRight size={14} />
            Turfs
          </div>
          <h1 className="font-heading font-bold uppercase text-5xl md:text-6xl mt-3">
            Find your <span className="text-lime-brand">turf</span>
          </h1>
        </div>
      </div>
      <Suspense fallback={<LoadingScreen />}>
        <Directory />
      </Suspense>
    </main>
  );
}

async function Directory() {
  return <TurfDirectory turfs={await publicDirectory()} />;
}
