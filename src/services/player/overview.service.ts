import axiosSecure from "@/hooks/axiosSecure";
import type { PlayerBooking, PlayerSummary } from "@/types/player";

export async function getOverview(signal: AbortSignal) {
  const { data } = await axiosSecure.get<{
    data: { items: PlayerBooking[]; summary: PlayerSummary };
  }>("/player/overview", { signal });
  return data.data;
}
