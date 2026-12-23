import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers, MapPin, Star, Users } from "lucide-react";
import type { TurfProps } from "@/types/turfs";
import styles from "../turfs.module.css";

export default function TurfCard({ turf }: TurfProps) {
  const available = turf.slots.some((slot) => slot.available);
  return (
    <Link href={`/turfs/${turf.slug}`} className={styles.card}>
      <div className={styles.photo}>
        <Image
          src={turf.image}
          alt=""
          fill
          sizes="(max-width: 639px) 95vw, (max-width: 1199px) 48vw, 320px"
        />
        <span className={styles.badge}>
          <Star fill="#ffba22" color="#ffba22" size={15} />
          {turf.rating.toFixed(1)}
        </span>
      </div>
      <div className="p-5">
        <p className="flex items-center gap-1 text-sm text-slate-600">
          <MapPin size={16} className="text-olive" />
          {turf.area}, Dhaka
        </p>
        <h2 className="font-heading text-2xl font-semibold mt-2">
          {turf.name}
        </h2>
        <div className={styles.specs}>
          <span>
            <Users size={16} />
            {turf.players}-a-side
          </span>
          <span>
            <Layers size={16} />
            {turf.surface}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-slate-200 pt-4 mt-5">
          <div>
            <b className="font-heading text-xl">
              ৳{turf.price.toLocaleString("en-US")}
            </b>{" "}
            <span className="text-sm text-slate-500">/ hour</span>
          </div>
          <span className={styles.link}>
            {available ? "View slots" : "Fully booked"}
            <ArrowUpRight size={17} />
          </span>
        </div>
      </div>
    </Link>
  );
}
