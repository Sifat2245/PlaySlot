import type { UseFormRegisterReturn } from "react-hook-form";

export type LoginValues = { email: string; password: string };
export type ForgotPasswordValues = Pick<LoginValues, "email">;
export type ResetPasswordValues = { password: string; confirmPassword: string };

export type SignupValues = LoginValues &
  ResetPasswordValues & {
    name: string;
    role: "player" | "owner";
  };

export type FieldProps = {
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  placeholder: string;
  autoComplete: "name" | "email" | "current-password" | "new-password";
  hint?: string;
};

export type GoogleRolePrompt = { requiresRole: true; email: string };

export type GoogleLoginValues = {
  credential: string;
  role?: SignupValues["role"];
};

export type AuthUser = {
  provider: "GOOGLE" | "EMAIL";
  id: string;
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
  sports: string[];
  business: string | null;
  businessPhone: string | null;
  businessAddress: string | null;
  images: { id: string; kind: "AVATAR" | "LOGO" }[];
  role: "PLAYER" | "OWNER" | "ADMIN";
  status: "ACTIVE" | "BLOCKED" | "DELETED";
  createdAt: string;
};

export type AuthResponse = {
  success: boolean;
  message: string;
  data: AuthUser;
};

export type ProfileUpdate = {
  name: string;
  phone: string;
  address: string;
  avatar?: string;
  sports?: string[];
  business?: string;
  businessPhone?: string;
  businessAddress?: string;
  logo?: string;
};

export type ChangePasswordValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

export type DeleteAccountValues = {
  currentPassword?: string;
  credential?: string;
  confirmDelete: boolean;
};
