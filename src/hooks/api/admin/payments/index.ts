"use client";

import type { Filters } from "@/types/admin";
import { keepPreviousData } from "@tanstack/react-query";
import { useQuery } from "@tanstack/react-query";
import { getPayments } from "@/services/admin/payments.service";
export function useAdminPayments(filters: Filters) {
  return useQuery({
    placeholderData: keepPreviousData,
    retry: 1,
    refetchInterval: 60000,
    queryKey: ["admin", "payments", filters],
    queryFn: ({ signal }) => getPayments(filters, signal),
  });
}
