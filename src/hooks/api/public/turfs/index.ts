"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  getPublicTurf,
  getPublicTurfs,
  getTurfFilters,
} from "@/services/public/no-auth-turfs.service";

export function usePublicTurf(slug: string, enabled: boolean) {
  return useQuery({
    queryKey: ["public", "turfs", slug],
    queryFn: ({ signal }) => getPublicTurf(slug, signal),
    enabled,
    refetchInterval: enabled ? 30000 : false,
    retry: 1,
  });
}

export function useTurfFilters() {
  return useQuery({
    queryKey: ["public", "turfs", "filters"],
    queryFn: ({ signal }) => getTurfFilters(signal),
    staleTime: 60000,
    retry: 1,
  });
}

export function useTurfDirectory(query: string) {
  const [settled, setSettled] = useState(query);

  useEffect(() => {
    const timer = window.setTimeout(() => setSettled(query), 250);
    return () => window.clearTimeout(timer);
  }, [query]);

  const results = useQuery({
    queryKey: ["public", "turfs", "directory", settled],
    queryFn: ({ signal }) => getPublicTurfs(settled, signal),
    enabled: settled === query,
    staleTime: 15000,
    retry: 1,
  });

  return { results, loading: settled !== query || results.isPending };
}
