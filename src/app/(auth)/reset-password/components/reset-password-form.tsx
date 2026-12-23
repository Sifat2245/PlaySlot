"use client";

import Link from "next/link";
import { usePreviewForm } from "../../components/use-preview-form";
import type { ResetPasswordValues } from "@/types/auth";
import {
  Field,
  Submit,
  Preview,
  newPasswordRules,
} from "../../components/fields";

export default function ResetPasswordForm() {
  const { register, errors, preview, submit, isReady, clearPreview } =
    usePreviewForm<ResetPasswordValues>();

  return (
    <form method="post" noValidate onSubmit={submit} onChange={clearPreview}>
      <Field
        label="New password"
        placeholder="At least 8 characters"
        autoComplete="new-password"
        registration={register("password", newPasswordRules)}
        error={errors.password?.message}
      />
      <Field
        label="Confirm new password"
        placeholder="Repeat your new password"
        autoComplete="new-password"
        registration={register("confirmPassword", {
          required: "Confirm your new password.",
          validate: (value, form) =>
            value === form.password || "Passwords do not match.",
        })}
        error={errors.confirmPassword?.message}
      />
      <Submit disabled={!isReady}>Reset password</Submit>
      {preview && (
        <Preview>
          Preview only. Your password was not changed.{" "}
          <Link href="/login">Go to login</Link>
        </Preview>
      )}
    </form>
  );
}
