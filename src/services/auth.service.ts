import { isAxiosError } from "axios";
import axiosSecure from "@/hooks/axiosSecure";
import type {
  AuthResponse,
  ChangePasswordValues,
  DeleteAccountValues,
  LoginValues,
  GoogleLoginValues,
  GoogleRolePrompt,
  AuthUser,
  ProfileUpdate,
  SignupValues,
} from "@/types/auth";

export async function register(values: SignupValues) {
  const { data } = await axiosSecure.post<AuthResponse>(
    "/auth/register",
    values,
  );

  return data.data;
}

export async function login(values: LoginValues) {
  const { data } = await axiosSecure.post<AuthResponse>("/auth/login", values);

  return data.data;
}

export async function googleLogin(values: GoogleLoginValues) {
  const { data } = await axiosSecure.post<{
    data: AuthUser | GoogleRolePrompt;
  }>("/auth/google", values);
  return data.data;
}

export async function getMe(signal?: AbortSignal, cookie?: string) {
  const { data, status } = await axiosSecure.get<AuthResponse>("/auth/me", {
    signal,
    headers: cookie ? { Cookie: cookie } : undefined,
    validateStatus: (code) => code === 200 || code === 401 || code === 403,
  });

  return status === 200 ? data.data : null;
}

export async function updateProfile(values: ProfileUpdate) {
  const { data } = await axiosSecure.patch<AuthResponse>("/auth/me", values);

  return data.data;
}

export async function changePassword(values: ChangePasswordValues) {
  await axiosSecure.patch("/auth/change-password", values);
}

export async function deleteAccount(values: DeleteAccountValues) {
  await axiosSecure.delete("/auth/me", { data: values });
}

export async function logout() {
  await axiosSecure.post("/auth/logout");
}

export function authError(error: unknown) {
  if (isAxiosError(error)) {
    const message = error.response?.data?.message;

    if (typeof message === "string") return message;
  }

  return "Could not reach PlaySlot. Please try again.";
}
