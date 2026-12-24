"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { useLogin } from "@/hooks/api/auth";
import { authError } from "@/services/auth.service";
import type { LoginValues } from "@/types/auth";
import { Field, Submit, emailRules, Preview } from "../../components/fields";

export default function LoginForm({ notice }: { notice: string }) {
  const login = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors, isReady },
  } = useForm<LoginValues>();

  return (
    <form
      method="post"
      noValidate
      onSubmit={handleSubmit((values) => login.mutate(values))}
    >
      {notice && <Preview>{notice}</Preview>}
      <Field
        label="Email address"
        placeholder="you@example.com"
        autoComplete="email"
        registration={register("email", emailRules)}
        error={errors.email?.message}
      />
      <Field
        label="Password"
        placeholder="Enter your password"
        autoComplete="current-password"
        registration={register("password", {
          required: "Enter your password.",
        })}
        error={errors.password?.message}
      />
      <Link className="self-end -mt-2 text-sm" href="/forget-password">
        Forgot password?
      </Link>
      <Submit disabled={!isReady || login.isPending}>
        {login.isPending ? "Logging in…" : "Log in"}
      </Submit>
      {login.isError && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {authError(login.error)}
        </p>
      )}
    </form>
  );
}
