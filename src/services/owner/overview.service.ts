import axiosSecure from "@/hooks/axiosSecure";
import type { TurfSummary, OwnerActivity } from "@/types/owner";
export async function getOwnerActivity(signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: OwnerActivity }>(
    "/owner/activity",
    { signal },
  );
  return data.data;
}
export async function getOwnerOverview(signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: TurfSummary }>(
    "/owner/overview",
    { signal },
  );
  return data.data;
}
