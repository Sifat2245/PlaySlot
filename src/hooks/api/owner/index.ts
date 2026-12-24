"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getPayments } from "@/services/report.service";
import type { Filters } from "@/types/admin";

export function useOwnerPayments(filters: Filters) {
  return useQuery({
    queryKey: ["owner", "payments", filters],
    queryFn: ({ signal }) => getPayments("owner", filters, signal),
    placeholderData: keepPreviousData,
    retry: 1,
    refetchInterval: 60000,
  });
}
