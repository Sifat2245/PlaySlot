import axiosSecure from "@/hooks/axiosSecure";
import type { Filters, Report, UserUpdate } from "@/types/admin";
export async function getAllUsers(params: Filters, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: Report }>("/admin/users", {
    params,
    signal,
  });

  return data.data;
}

export async function updateUser({ id, ...body }: UserUpdate) {
  await axiosSecure.patch(`/admin/users/${id}`, body);
}
