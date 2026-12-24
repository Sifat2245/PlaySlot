"use client";

import type { Filters } from "@/types/admin";
import { keepPreviousData } from "@tanstack/react-query";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAllUsers, updateUser } from "@/services/admin/users.service";
export function useAllUsers(filters: Filters) {
  return useQuery({
    placeholderData: keepPreviousData,
    retry: 1,
    refetchInterval: 60000,
    queryKey: ["admin", "users", filters],
    queryFn: ({ signal }) => getAllUsers(filters, signal),
  });
}

export function useUpdateUser() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: updateUser,
    onSuccess: () => client.invalidateQueries({ queryKey: ["admin"] }),
  });
}
