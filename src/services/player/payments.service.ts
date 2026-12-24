import type { ListFilters, PlayerResponse } from "@/types/player";
import axiosSecure from "@/hooks/axiosSecure";
import type { PaymentResult } from "@/types/player/payment";

export async function startCheckout(id: string) {
  const { data } = await axiosSecure.post<{ data: { url: string } }>(
    "/player/payments/" + encodeURIComponent(id) + "/checkout",
  );
  return data.data.url;
}

export async function getPaymentStatus(id: string, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: PaymentResult }>(
    "/player/payments/" + encodeURIComponent(id),
    { signal },
  );
  return data.data;
}

export async function getPayments(params: ListFilters, signal: AbortSignal) {
  const { data } = await axiosSecure.get<{ data: PlayerResponse }>(
    "/player/payments",
    { params, signal },
  );
  return data.data;
}
