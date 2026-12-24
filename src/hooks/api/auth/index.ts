"use client";

import { useState } from "react";
import { afterLogin } from "@/lib/auth-redirect";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  authError,
  changePassword,
  deleteAccount,
  getMe,
  login,
  googleLogin,
  logout,
  register,
  updateProfile,
} from "@/services/auth.service";
import type { AuthUser, SignupValues } from "@/types/auth";

const sessionKey = ["auth", "me"] as const;

export function useSession({
  initialData,
  enabled = true,
}: { initialData?: AuthUser; enabled?: boolean } = {}) {
  return useQuery({
    queryKey: sessionKey,
    queryFn: ({ signal }) => getMe(signal),
    initialData,
    enabled: (query) => enabled && query.state.data !== null,
    staleTime: 30000,
    retry: false,
    refetchOnWindowFocus: "always",
    refetchInterval: initialData ? 60000 : false,
  });
}

function useSignInSuccess() {
  const client = useQueryClient();
  return (user: AuthUser) => {
    client.clear();
    const returnTo = new URLSearchParams(window.location.search).get(
      "returnTo",
    );
    const destination = afterLogin(user.role, returnTo);
    window.location.replace(destination);
  };
}

export function useRegister() {
  return useMutation({ mutationFn: register, onSuccess: useSignInSuccess() });
}

export function useLogin() {
  return useMutation({ mutationFn: login, onSuccess: useSignInSuccess() });
}

export function useGoogleLogin() {
  const signedIn = useSignInSuccess();
  const [pending, setPending] = useState<{
    email: string;
    credential: string;
  }>();
  const login = useMutation({
    mutationFn: googleLogin,
    gcTime: 0,
    onSuccess(result, { credential }) {
      if ("requiresRole" in result)
        setPending({ email: result.email, credential });
      else signedIn(result);
    },
  });

  const error = login.error ? authError(login.error) : undefined;

  function reset() {
    login.reset();
    setPending(undefined);
  }

  return {
    isPending: login.isPending,
    error,
    reset,
    signIn: (credential: string) => login.mutate({ credential }),
    rolePicker: pending && {
      email: pending.email,
      busy: login.isPending,
      error,
      onConfirm: (role: SignupValues["role"]) =>
        login.mutate({ credential: pending.credential, role }),
      onCancel: reset,
    },
  };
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

function useEndSession<T>(
  mutationFn: (values: T) => Promise<void>,
  destination: string,
) {
  const client = useQueryClient();

  return useMutation({
    mutationFn,
    retry: false,
    onSuccess() {
      client.clear();
      window.location.replace(destination);
    },
  });
}

export function useChangePassword() {
  return useEndSession(changePassword, "/login?passwordChanged=1");
}

export function useDeleteAccount() {
  return useEndSession(deleteAccount, "/login?deleted=1");
}

export function useLogout() {
  return useEndSession<void>(logout, "/login");
}
