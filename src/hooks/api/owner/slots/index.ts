"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getSlots, updateSlots } from "@/services/owner/slots.service";

export function useSlots(id: string, date: string) {
  return useQuery({
    queryKey: ["owner", "slots", id, date],
    queryFn: ({ signal }) => getSlots(id, date, signal),
    retry: 1,
    refetchInterval: 60000,
  });
}

export function useUpdateSlots(done: (message: string) => void) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: updateSlots,
    onSuccess: async (message) => {
      await client.invalidateQueries({ queryKey: ["owner"] });
      done(message);
    },
  });
}
