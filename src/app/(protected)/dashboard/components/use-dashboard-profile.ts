"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { authProfile } from "@/lib/auth-profile";
import type { AuthUser } from "@/types/auth";
import type { PlayerProfile } from "@/types/player";

export function useDashboardProfile(user: AuthUser, sessionRole: string) {
  const role =
    sessionRole === "admin"
      ? "Admin"
      : sessionRole === "owner"
        ? "Owner"
        : "Player";

  const fallback = authProfile(user);
  const key = "playslot-demo-" + user.id;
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

  return { profile: { ...profile, email: user.email }, save, role, ready };
}
