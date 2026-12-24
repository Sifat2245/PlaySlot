"use client";

import { useQuery } from "@tanstack/react-query";
import { getOverview } from "@/services/player/overview.service";

export function usePlayerOverview() {
  return useQuery({
    queryKey: ["player", "overview"],
    queryFn: ({ signal }) => getOverview(signal),
    refetchInterval: 30000,
    retry: 1,
  });
}
