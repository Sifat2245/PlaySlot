"use client";

import type { Filters } from "@/types/admin";
import { keepPreviousData } from "@tanstack/react-query";
import { useQuery } from "@tanstack/react-query";
import { getBookings } from "@/services/admin/bookings.service";
export function useAdminBookings(filters: Filters) {
  return useQuery({
    placeholderData: keepPreviousData,
    retry: 1,
    refetchInterval: 60000,
    queryKey: ["admin", "bookings", filters],
    queryFn: ({ signal }) => getBookings(filters, signal),
  });
}
