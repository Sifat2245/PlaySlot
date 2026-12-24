import axiosSecure from "@/hooks/axiosSecure";
import type { Filters, Report } from "@/types/admin";
export async function getPayments(params: Filters, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: Report }>("/owner/payments", {
    params,
    signal,
  });
  return data.data;
}
