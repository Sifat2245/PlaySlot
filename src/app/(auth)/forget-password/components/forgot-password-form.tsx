"use client";

import Link from "next/link";
import { usePreviewForm } from "../../components/use-preview-form";
import type { ForgotPasswordValues } from "@/types/auth";
import { Field, Submit, Preview, emailRules } from "../../components/fields";

export default function ForgotPasswordForm() {
  const { register, errors, preview, submit, isReady, clearPreview } =
    usePreviewForm<ForgotPasswordValues>();

  return (
    <form method="post" noValidate onSubmit={submit} onChange={clearPreview}>
      <Field
        label="Email address"
        placeholder="you@example.com"
        autoComplete="email"
        registration={register("email", emailRules)}
        error={errors.email?.message}
      />
      <Submit disabled={!isReady}>Send reset link</Submit>
      {preview && (
        <Preview>
          Preview only. No email was sent.{" "}
          <Link href="/reset-password">Open reset page</Link>
        </Preview>
      )}
    </form>
  );
}
