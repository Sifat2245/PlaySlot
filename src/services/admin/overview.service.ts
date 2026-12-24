import axiosSecure from "@/hooks/axiosSecure";
import type { Analytics } from "@/types/admin";
export async function getAdminOverview(signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: Analytics }>(
    "/admin/overview",
    { signal },
  );
  return data.data;
}
