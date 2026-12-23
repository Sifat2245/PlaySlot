import Link from "next/link";
import { CalendarDays, Eye, Layers, Star, Users, Wallet } from "lucide-react";
import VenueCard, { Pill } from "@/components/venue-card";
import { money } from "@/lib/player";
import type { Turf } from "@/types/turfs";

type Props = { turf: Turf; selected?: boolean; onSelect?: () => void };

export default function TurfCard({ turf, selected, onSelect }: Props) {
  const available = turf.slots.some((s) => s.available);
  const href = "/turfs/" + turf.slug;

  return (
    <VenueCard
      name={turf.name}
      photo={turf.image}
      selected={selected}
      location={turf.area + ", " + (turf.city ?? "Dhaka")}
      details={
        <span>
          <Layers />
          {turf.sport && turf.sport + " · "}
          {turf.surface}
        </span>
      }
      badges={
        <>
          <Pill tone="gold">
            <Star fill="currentColor" />
            {turf.rating ? turf.rating.toFixed(1) : "New"}
          </Pill>
          <Pill tone={available ? "positive" : "negative"}>
            {available ? "Available" : "Fully booked"}
          </Pill>
        </>
      }
      metrics={[
        {
          label: turf.sport ? "Players" : "Players per side",
          value: turf.players,
          icon: Users,
        },
        { label: "Hourly price", value: money(turf.price), icon: Wallet },
      ]}
    >
      <Link href={href}>
        <Eye />
        View details
      </Link>
      {onSelect ? (
        <button
          type="button"
          data-primary={selected}
          aria-pressed={selected}
          onClick={onSelect}
        >
          <CalendarDays />
          {selected ? "Selected" : "Select turf"}
        </button>
      ) : (
        <Link data-primary={available} href={href + "#slots"}>
          <CalendarDays />
          {available ? "View slots" : "Check dates"}
        </Link>
      )}
    </VenueCard>
  );
}
