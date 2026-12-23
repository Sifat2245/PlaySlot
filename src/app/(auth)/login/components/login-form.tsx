"use client";
import Link from "next/link";
import { usePreviewForm } from "../../components/use-preview-form";
import type { LoginValues } from "@/types/auth";
import { Field, Submit, Preview, emailRules } from "../../components/fields";

export default function LoginForm() {
  const { register, errors, preview, submit, isReady, clearPreview } =
    usePreviewForm<LoginValues>();
  return (
    <form method="post" noValidate onSubmit={submit} onChange={clearPreview}>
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
      {preview && (
        <Preview>
          Preview only. Sign-in is not connected yet.{" "}
          <Link href="/turfs">Browse turfs</Link>
        </Preview>
      )}
    </form>
  );
}
