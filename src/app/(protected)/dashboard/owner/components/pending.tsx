import { useSelectedLayoutSegments } from "next/navigation";
import Overview from "./skeleton";
import Turfs from "../turfs/components/skeleton";
import Slots from "../turfs/[slug]/components/skeleton";
import Editor from "../turfs/create/components/skeleton";
import Bookings from "../bookings/components/skeleton";
import Payments from "../payments/components/skeleton";

export function OwnerPending() {
  return <OwnerPlaceholder segments={useSelectedLayoutSegments()} />;
}

export function OwnerPlaceholder({ segments }: { segments: string[] }) {
  const [section, turf, action] = segments;
  if (section === "payments") return <Payments />;
  if (section === "bookings") return <Bookings />;
  if (section !== "turfs") return <Overview />;
  if (turf === "create" || action === "edit") return <Editor />;
  return turf ? <Slots /> : <Turfs />;
}
