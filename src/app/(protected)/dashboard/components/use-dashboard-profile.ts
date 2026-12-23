"use client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { PlayerProfile } from "@/types/player";

export function useDashboardProfile(
  fallback: PlayerProfile & { id: string },
  sessionRole: string,
) {
  const role =
    sessionRole === "admin"
      ? "Admin"
      : sessionRole === "owner"
        ? "Owner"
        : "Player";
  const key = "playslot-demo-" + fallback.id;
  const client = useQueryClient();
  const { data: profile = fallback, isSuccess: ready } =
    useQuery<PlayerProfile>({
      queryKey: [key],
      staleTime: Infinity,
      queryFn: () => {
        try {
          const saved = localStorage.getItem(key);
          if (saved) return { ...fallback, ...JSON.parse(saved) };
        } catch {
          /* Storage disabled. */
        }
        return fallback;
      },
    });
  function save(next: PlayerProfile) {
    localStorage.setItem(key, JSON.stringify(next));
    client.setQueryData([key], next);
  }
  return { profile, save, role, ready };
}
