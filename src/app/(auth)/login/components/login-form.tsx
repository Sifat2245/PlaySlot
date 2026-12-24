"use client";

import Link from "next/link";
import { ShieldCheck, Store, UserRound } from "lucide-react";
import { useForm } from "react-hook-form";
import { useLogin } from "@/hooks/api/auth";
import { authError } from "@/services/auth.service";
import type { LoginValues } from "@/types/auth";
import { Field, Submit, emailRules, Preview } from "../../components/fields";

const demoAccounts = [
  { label: "Player", email: "player@playslot.example", icon: UserRound },
  { label: "Admin", email: "admin@playslot.example", icon: ShieldCheck },
  { label: "Owner", email: "owner@playslot.example", icon: Store },
];

export default function LoginForm({ notice }: { notice: string }) {
  const login = useLogin();

  const {
    register,
    reset,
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
      <fieldset disabled={!isReady || login.isPending}>
        <legend className="mb-2 text-sm font-medium">Fill demo credentials</legend>
        <div className="grid grid-cols-3 gap-2">
          {demoAccounts.map(({ label, email, icon: Icon }) => (
            <button
              key={email}
              type="button"
              className="flex min-h-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm font-medium text-navy transition-colors hover:border-lime-brand hover:bg-lime-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive disabled:opacity-60"
              onClick={() => {
                login.reset();
                reset({ email, password: "12345678" });
              }}
            >
              <Icon size={16} aria-hidden />
              {label}
            </button>
          ))}
        </div>
      </fieldset>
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
