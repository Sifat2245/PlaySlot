"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getBookings,
  bookForPlayer,
  updateBooking,
} from "@/services/owner/bookings.service";
import type { BookingFilters } from "@/types/owner";

export function useOwnerBookings(filters: Partial<BookingFilters>) {
  return useQuery({
    queryKey: ["owner", "bookings", filters],
    queryFn: ({ signal }) => getBookings(filters, signal),
    retry: 1,
    refetchInterval: 60000,
  });
}

export function useBookForPlayer(done: (message: string) => void) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: bookForPlayer,
    onSuccess: async (message) => {
      await client.invalidateQueries({ queryKey: ["owner"] });
      done(message);
    },
  });
}

export function useUpdateBooking(done: (message: string) => void) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: updateBooking,
    onSuccess: async (message) => {
      await client.invalidateQueries({ queryKey: ["owner"] });
      done(message);
    },
  });
}
