"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Command } from "@/types/owner";

export function useReport<T>(
  view: string,
  params: Record<string, string | number> = {},
) {
  return useQuery<T>({
    queryKey: ["owner", view, params],
    queryFn: async ({ signal }) => {
      const query = new URLSearchParams({ view });

      for (const [key, value] of Object.entries(params))
        if (value) query.set(key, String(value));

      const res = await fetch("/api/owner?" + query, {
        signal,
        cache: "no-store",
      });

      if (!res.ok) throw Error("Unable to load this report.");

      return res.json();
    },
    retry: 1,
    refetchInterval: 60000,
  });
}

export function useCommand(done?: (message: string) => void) {
  const client = useQueryClient();

  return useMutation({
    mutationFn: async (command: Command) => {
      const res = await fetch("/api/owner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(command),
      });

      const result = await res.json();

      if (!res.ok) throw Error(result.error || "Unable to make changes.");

      return result.message as string;
    },
    onSuccess: async (message) => {
      await client.invalidateQueries({ queryKey: ["owner"] });
      done?.(message);
    },
  });
}
