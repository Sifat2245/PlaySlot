import type { Venue } from "@/types/owner";

export function venueStatus(turf: Venue) {
  if (turf.suspended) return "Suspended";
  if (turf.review === "activation") return "Pending approval";
  if (turf.review === "deactivation") return "Deactivation requested";

  return turf.active ? "Active" : "Inactive";
}
