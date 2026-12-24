import { hasSessionCookie } from "@/lib/session";
import { publicVenue } from "@/lib/public-turfs";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import VenueOverview from "./components/venue-overview";
import SlotDialog from "./components/slot-dialog";
import VenueGallery from "./components/venue-gallery";
import OwnerContact from "./components/owner-contact";
import styles from "./details.module.css";

async function getTurf(params: PageProps<"/turfs/[slug]">["params"]) {
  const { slug } = await params;
  const turf = await publicVenue(slug);

  if (!turf) notFound();

  return turf;
}

export async function generateMetadata({ params }: PageProps<"/turfs/[slug]">) {
  const turf = await getTurf(params);

  return { title: `${turf.name}, ${turf.area} | PlaySlot` };
}

export default async function TurfPage({ params }: PageProps<"/turfs/[slug]">) {
  const turf = await getTurf(params);

  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-sm text-slate-600 mb-6"
        >
          <Link href="/">Home</Link>
          <ChevronRight size={14} />
          <Link href="/turfs">Turfs</Link>
          <ChevronRight size={14} />
          <span aria-current="page" className="text-navy truncate">
            {turf.name}
          </span>
        </nav>
        <div className={styles.layout}>
          <VenueGallery key={turf.slug} turf={turf} />
          <aside className={styles.sidebar}>
            <div className={styles.booking}>
              <p className="text-slate-600 text-sm">Court rental</p>
              <p className="mb-5">
                <strong className="font-heading text-4xl">
                  ৳{turf.price.toLocaleString("en-US")}
                </strong>{" "}
                / hour
              </p>
              {turf.active === false ? (
                <p role="status">This turf is currently inactive.</p>
              ) : (
                <SlotDialog
                  key={turf.slug}
                  turf={turf}
                  hasSession={await hasSessionCookie()}
                />
              )}
              <p className="text-sm text-center text-slate-600 mt-3">
                {turf.duration ?? 60}-minute slots · Dhaka time
              </p>
            </div>
            <OwnerContact turf={turf} />
          </aside>
          <VenueOverview turf={turf} />
        </div>
      </div>
    </main>
  );
}
