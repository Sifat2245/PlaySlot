"use client";
import { useEffect, useSyncExternalStore } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { owner } from "@/dummy-data/owner/profile";
import { player } from "@/dummy-data/player/profile";
import type { PlayerProfile } from "@/types/player";

const subscribe = () => () => {};
function readRole() {
  try {
    return sessionStorage.getItem("dashboard-role") === "owner";
  } catch {
    return false;
  }
}
export function useDashboardProfile(section: string, sessionRole?: string) {
  const savedRole = useSyncExternalStore(subscribe, readRole, () => false);
  const isOwner =
    section === "owner" ||
    (section === "profile" &&
      (sessionRole ? sessionRole === "owner" : savedRole));
  const role = isOwner ? "Owner" : "Player";
  useEffect(() => {
    if (section === "owner" || section === "player") {
      try {
        sessionStorage.setItem("dashboard-role", section);
      } catch {
        /* Storage disabled. */
      }
    }
  }, [section]);
  const key = "playslot-demo-" + role.toLowerCase();
  const fallback = isOwner ? owner : player;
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
