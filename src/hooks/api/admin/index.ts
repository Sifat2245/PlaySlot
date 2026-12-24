"use client";

import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  getAdminOverview,
  getAllUsers,
  getAllTurfs,
  updateUser,
  updateTurf,
} from "@/services/admin.service";
import { getBookings, getPayments } from "@/services/report.service";
import type { Filters } from "@/types/admin";

const listOptions = {
  placeholderData: keepPreviousData,
  retry: 1,
  refetchInterval: 60000,
};

export function useAdminOverview() {
  return useQuery({
    queryKey: ["admin", "overview"],
    queryFn: ({ signal }) => getAdminOverview(signal),
    retry: 1,
    refetchInterval: 60000,
  });
}

export function useAllUsers(filters: Filters) {
  return useQuery({
    ...listOptions,
    queryKey: ["admin", "users", filters],
    queryFn: ({ signal }) => getAllUsers(filters, signal),
  });
}

export function useAllTurfs(filters: Filters) {
  return useQuery({
    ...listOptions,
    queryKey: ["admin", "turfs", filters],
    queryFn: ({ signal }) => getAllTurfs(filters, signal),
  });
}

export function useAdminBookings(filters: Filters) {
  return useQuery({
    ...listOptions,
    queryKey: ["admin", "bookings", filters],
    queryFn: ({ signal }) => getBookings(filters, signal),
  });
}

export function useAdminPayments(filters: Filters) {
  return useQuery({
    ...listOptions,
    queryKey: ["admin", "payments", filters],
    queryFn: ({ signal }) => getPayments("admin", filters, signal),
  });
}

export function useUpdateUser() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: updateUser,
    onSuccess: () => client.invalidateQueries({ queryKey: ["admin"] }),
  });
}

export function useUpdateTurf() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: updateTurf,
    onSuccess: () => client.invalidateQueries({ queryKey: ["admin"] }),
  });
}
