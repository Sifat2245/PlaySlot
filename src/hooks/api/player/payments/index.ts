"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  startCheckout,
  getPaymentStatus,
} from "@/services/player/payments.service";

export function useCheckout() {
  return useMutation({
    mutationFn: startCheckout,
    onSuccess: (url) => window.location.assign(url),
  });
}

export function usePaymentStatus(id: string) {
  return useQuery({
    queryKey: ["player", "payment", id],
    enabled: /^BK-[A-F0-9]{16}$/.test(id),
    queryFn: ({ signal }) => getPaymentStatus(id, signal),
    retry: 1,
  });
}
