"use client";

import { dashboardHome } from "@/lib/dashboard";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getMe,
  login,
  logout,
  register,
  updateProfile,
} from "@/services/auth.service";
import type { AuthUser } from "@/types/auth";

const sessionKey = ["auth", "me"] as const;

export function useSession(initialData?: AuthUser) {
  return useQuery({
    queryKey: sessionKey,
    queryFn: ({ signal }) => getMe(signal),
    initialData,
    staleTime: 30000,
    retry: false,
    refetchOnWindowFocus: "always",
    refetchInterval: initialData ? 60000 : false,
  });
}

export function useRegister() {
  return useMutation({
    mutationFn: register,
    onSuccess: () => window.location.replace("/login?registered=1"),
  });
}

export function useLogin() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess(user) {
      client.clear();
      window.location.replace(dashboardHome[user.role]);
    },
  });
}

export function useUpdateProfile() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,
    async onSuccess(user) {
      await client.cancelQueries({ queryKey: sessionKey });
      client.setQueryData(sessionKey, user);
    },
  });
}

export function useLogout() {
  const client = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess() {
      client.clear();
      window.location.replace("/login");
    },
  });
}
