import axiosSecure from "@/hooks/axiosSecure";
import type { Filters, Report } from "@/types/admin";
export async function getBookings(params: Filters, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: Report }>("/admin/bookings", {
    params,
    signal,
  });
  return data.data;
}
