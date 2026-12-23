import { Clock3, Ticket } from "lucide-react";
import type { ComponentProps } from "react";
import VenueCard, { Pill } from "@/components/venue-card";
import type { Venue } from "@/types/owner";
import { venueStatus } from "@/lib/owner/status";
import { money } from "@/lib/player";

type Props = Pick<
  ComponentProps<typeof VenueCard>,
  "metrics" | "children" | "onDetails"
> & {
  turf: Venue;
};

export default function OwnerVenueCard({
  turf,
  metrics,
  children,
  onDetails,
}: Props) {
  return (
    <VenueCard
      onDetails={onDetails}
      name={turf.name}
      photo={turf.photos[0]}
      location={turf.area + ", " + turf.city}
      details={
        <>
          <span>
            <Clock3 />
            {turf.open} – {turf.close}
          </span>
          <span>
            <Ticket />
            {money(turf.price)} / hour
          </span>
        </>
      }
      badges={
        <>
          <Pill>
            {turf.sport} · {turf.kind}
          </Pill>
          <Pill
            tone={turf.review ? "gold" : turf.active ? "positive" : "negative"}
          >
            {venueStatus(turf)}
          </Pill>
        </>
      }
      metrics={metrics}
    >
      {children}
    </VenueCard>
  );
}
