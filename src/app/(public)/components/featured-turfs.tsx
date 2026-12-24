import { Suspense } from "react";
import { publicDirectory } from "@/lib/public-turfs";
import TurfCard from "../turfs/components/turf-card";
import Action from "./action";

async function TurfList() {
  const turfs = await publicDirectory().catch(() => null);
  if (!turfs)
    return <p>Couldn’t load featured turfs. Please try again later.</p>;

  if (!turfs.length) return <p>No turfs are listed yet.</p>;

  return (
    <div className="grid gap-5">
      {turfs.slice(0, 3).map((turf) => (
        <TurfCard key={turf.id} turf={turf} />
      ))}
    </div>
  );
}

export default function FeaturedTurfs() {
  return (
    <section className="wrap block-space" id="turfs">
      <small>Find your pitch</small>
      <h2>
        Featured <span>turfs</span>
      </h2>
      <Suspense fallback={<p role="status">Loading turfs…</p>}>
        <TurfList />
      </Suspense>
      <div className="mt-8 flex justify-center">
        <Action href="/turfs">View all turfs</Action>
      </div>
    </section>
  );
}
