"use client";

import { useQuery } from "@tanstack/react-query";
import { getAdminOverview } from "@/services/admin/overview.service";
export function useAdminOverview() {
  return useQuery({
    queryKey: ["admin", "overview"],
    queryFn: ({ signal }) => getAdminOverview(signal),
    retry: 1,
    refetchInterval: 60000,
  });
}
