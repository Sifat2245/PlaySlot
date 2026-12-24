"use client";

import { useQuery } from "@tanstack/react-query";
import { getPublicTurf } from "@/services/public/no-auth-turfs.service";

export function usePublicTurf(slug: string, enabled: boolean) {
  return useQuery({
    queryKey: ["public", "turfs", slug],
    queryFn: ({ signal }) => getPublicTurf(slug, signal),
    enabled,
    refetchInterval: enabled ? 30000 : false,
    retry: 1,
  });
}
