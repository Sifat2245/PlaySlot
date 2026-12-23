import { useState } from "react";
import { CalendarClock, Wallet } from "lucide-react";
import { money } from "@/lib/player";
import type { Listing } from "@/types/owner";
import OwnerVenueCard from "../../components/owner-venue-card";
import TurfActions from "./turf-actions";
import TurfDetails from "./turf-details";

export default function TurfCard({ turf }: { turf: Listing }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <OwnerVenueCard
        turf={turf}
        onDetails={() => setOpen(true)}
        metrics={[
          { label: "Slots", value: turf.slotCount, icon: CalendarClock },
          { label: "Revenue", value: money(turf.revenue), icon: Wallet },
        ]}
      >
        <TurfActions turf={turf} />
      </OwnerVenueCard>
      {open && <TurfDetails turf={turf} close={() => setOpen(false)} />}
    </>
  );
}
