"use client";

import { useQuery } from "@tanstack/react-query";
import type { ListFilters, PlayerResponse, PlayerView } from "@/types/player";

export function usePlayer(view: PlayerView, filters?: ListFilters) {
  return useQuery<PlayerResponse>({
    queryKey: ["player", view, filters],
    queryFn: async ({ signal }) => {
      const params = new URLSearchParams({ view });

      for (const [key, value] of Object.entries(filters ?? {}))
        if (value) params.set(key, String(value));

      const response = await fetch("/api/player?" + params, {
        signal,
        cache: "no-store",
      });

      if (!response.ok) throw new Error("Unable to load player data");

      return response.json();
    },
    retry: 1,
    refetchInterval: 60000,
  });
}
