import type { UseFormRegisterReturn } from "react-hook-form";

export type LoginValues = { email: string; password: string };
export type ForgotPasswordValues = Pick<LoginValues, "email">;
export type ResetPasswordValues = { password: string; confirmPassword: string };
export type SignupValues = LoginValues & ResetPasswordValues & {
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
