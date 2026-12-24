import axiosSecure from "@/hooks/axiosSecure";
import type { Filters, Report, TurfUpdate } from "@/types/admin";
export async function getAllTurfs(params: Filters, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: Report }>("/admin/turfs", {
    params,
    signal,
  });

  return data.data;
}

export async function updateTurf({ id, action }: TurfUpdate) {
  await axiosSecure.patch(`/admin/turfs/${id}`, { action });
}
