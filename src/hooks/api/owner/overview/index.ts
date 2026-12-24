"use client";

import { useQuery } from "@tanstack/react-query";
import {
  getOwnerOverview,
  getOwnerActivity,
} from "@/services/owner/overview.service";
export function useOwnerOverview() {
  return useQuery({
    queryKey: ["owner", "overview"],
    queryFn: ({ signal }) => getOwnerOverview(signal),
    retry: 1,
    refetchInterval: 60000,
  });
}

export function useOwnerActivity() {
  return useQuery({
    queryKey: ["owner", "activity"],
    queryFn: ({ signal }) => getOwnerActivity(signal),
    retry: 1,
    refetchInterval: 60000,
  });
}
