"use client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePreviewForm } from "../../components/use-preview-form";
import type { LoginValues } from "@/types/auth";
import { Field, Submit, emailRules } from "../../components/fields";

export default function LoginForm() {
  const router = useRouter();
  const { register, errors, submit, isReady } = usePreviewForm<LoginValues>(
    () => router.push("/dashboard/player"),
  );
  return (
    <form method="post" noValidate onSubmit={submit}>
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
      <Submit disabled={!isReady}>Log in</Submit>
      <p className="text-center text-sm text-slate-500">
        Demo login only. Use a sample email and password.
      </p>
    </form>
  );
}
