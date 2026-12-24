"use client";

import type { Filters } from "@/types/admin";
import { keepPreviousData } from "@tanstack/react-query";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllTurfs, updateTurf } from "@/services/admin/turfs.service";
export function useAllTurfs(filters: Filters) {
  return useQuery({
    placeholderData: keepPreviousData,
    retry: 1,
    refetchInterval: 60000,
    queryKey: ["admin", "turfs", filters],
    queryFn: ({ signal }) => getAllTurfs(filters, signal),
  });
}

export function useUpdateTurf() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: updateTurf,
    onSuccess: () => client.invalidateQueries({ queryKey: ["admin"] }),
  });
}
