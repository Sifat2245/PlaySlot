"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getMyTurfs,
  getTurf,
  createTurf,
  editTurf,
  requestDeactivation,
  deleteTurf,
} from "@/services/owner/turfs.service";
export function useTurf(id: string) {
  return useQuery({
    queryKey: ["owner", "turfs", id],
    queryFn: ({ signal }) => getTurf(id, signal),
    retry: 1,
  });
}
export function useMyTurfs() {
  return useQuery({
    queryKey: ["owner", "turfs"],
    queryFn: ({ signal }) => getMyTurfs(signal),
    retry: 1,
    refetchInterval: 60000,
  });
}

export function useCreateTurf() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: createTurf,
    onSuccess: () => client.invalidateQueries({ queryKey: ["owner"] }),
  });
}

export function useEditTurf() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: editTurf,
    onSuccess: () => client.invalidateQueries({ queryKey: ["owner"] }),
  });
}

export function useRequestDeactivation() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: requestDeactivation,
    onSuccess: () => client.invalidateQueries({ queryKey: ["owner"] }),
  });
}

export function useDeleteTurf() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: deleteTurf,
    onSuccess: () => client.invalidateQueries({ queryKey: ["owner"] }),
  });
}
