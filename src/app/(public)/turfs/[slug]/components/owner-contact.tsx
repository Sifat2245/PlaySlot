import { Mail, Phone } from "lucide-react";
import type { TurfProps } from "@/types/turfs";
import styles from "../details.module.css";

export default function OwnerContact({ turf }: TurfProps) {
  const { owner } = turf;

  return (
    <section className={styles.owner}>
      <h2>Turf owner</h2>
      <div className="flex items-center gap-3 mb-4">
        <span
          aria-hidden
          className="grid place-items-center rounded-full size-12 bg-navy text-lime-brand font-heading font-semibold text-xl"
        >
          {owner.name
            .split(" ")
            .map((part) => part[0])
            .slice(0, 2)
            .join("")}
        </span>
        <div>
          <p className="font-semibold text-lg">{owner.name}</p>
          <p className="text-sm text-slate-600">{turf.name}</p>
        </div>
      </div>
      <address className="not-italic">
        <a href={`tel:${owner.phone.replace(/\s/g, "")}`}>
          <Phone size={18} />
          {owner.phone}
        </a>
        <a
          href={`mailto:${owner.email}?subject=${encodeURIComponent("Question about " + turf.name)}`}
        >
          <Mail size={18} />
          {owner.email}
        </a>
      </address>
      {owner.demo && (
        <p className="mt-3 text-sm text-slate-500">
          Sample contact details. Calls and emails won’t reach a venue.
        </p>
      )}
    </section>
  );
}
