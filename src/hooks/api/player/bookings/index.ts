"use client";

import type { ListFilters } from "@/types/player";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getBookings,
  getHold,
  createBooking,
  releaseHold,
} from "@/services/player/bookings.service";

export function useBookingHold(
  turfId: string,
  slug: string,
  playerId?: string,
) {
  const client = useQueryClient();
  const queryKey = ["player", "hold", playerId, turfId];

  const hold = useQuery({
    queryKey,
    enabled: !!playerId,
    queryFn: ({ signal }) => getHold(turfId, signal),
    retry: 1,
  });

  function refresh() {
    void client.invalidateQueries({ queryKey: ["public", "turfs", slug] });
    void client.invalidateQueries({ queryKey: ["player"] });
  }

  const create = useMutation({
    mutationFn: createBooking,
    onSuccess: (data) => client.setQueryData(queryKey, data),
    onSettled: refresh,
  });

  const release = useMutation({
    mutationFn: releaseHold,
    onSuccess: () => client.setQueryData(queryKey, null),
    onSettled: refresh,
  });

  return { hold, create, release, refresh };
}

export function usePlayerBookings(filters: ListFilters, enabled: boolean) {
  return useQuery({
    queryKey: ["player", "bookings", filters],
    enabled,
    queryFn: ({ signal }) => getBookings(filters, signal),
    retry: 1,
    refetchInterval: 30000,
  });
}

export function useReleaseHold() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: releaseHold,
    onSettled: () => {
      void client.invalidateQueries({ queryKey: ["player"] });
      void client.invalidateQueries({ queryKey: ["public", "turfs"] });
    },
  });
}
