"use client";

import type { Filters } from "@/types/admin";
import { keepPreviousData } from "@tanstack/react-query";
import { useQuery } from "@tanstack/react-query";
import { getPayments } from "@/services/owner/payments.service";
export function useOwnerPayments(filters: Filters) {
  return useQuery({
    queryKey: ["owner", "payments", filters],
    queryFn: ({ signal }) => getPayments(filters, signal),
    placeholderData: keepPreviousData,
    retry: 1,
    refetchInterval: 60000,
  });
}
