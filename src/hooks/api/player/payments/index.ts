"use client";

import type { ListFilters } from "@/types/player";

import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getPayments,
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


export function usePlayerPayments(filters: ListFilters, enabled: boolean) {
  return useQuery({
    queryKey: ["player", "payments", filters],
    enabled,
    queryFn: ({ signal }) => getPayments(filters, signal),
    retry: 1,
    refetchInterval: 30000,
  });
}
