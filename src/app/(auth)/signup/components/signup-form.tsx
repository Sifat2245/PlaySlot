"use client";
import { Check, Store, UserRound } from "lucide-react";
import styles from "../../auth.module.css";
import Link from "next/link";
import { usePreviewForm } from "../../components/use-preview-form";
import type { SignupValues } from "@/types/auth";
import {
  Field,
  Submit,
  Preview,
  emailRules,
  newPasswordRules,
} from "../../components/fields";

const roles = [
  { value: "player", label: "Player", icon: UserRound },
  { value: "owner", label: "Turf Owner", icon: Store },
] satisfies {
  value: SignupValues["role"];
  label: string;
  icon: typeof Store;
}[];

export default function SignupForm() {
  const { register, errors, preview, submit, isReady, clearPreview } =
    usePreviewForm<SignupValues>();
  return (
    <form method="post" noValidate onSubmit={submit} onChange={clearPreview}>
      <fieldset className={styles.field}>
        <legend className="sr-only">Account type</legend>
        <div className={styles.roles}>
          {roles.map(({ value, label, icon: Icon }) => (
            <label key={value}>
              <input
                type="radio"
                value={value}
                required
                aria-describedby={errors.role ? "role-error" : undefined}
                {...register("role", {
                  required: "Choose Player or Turf Owner.",
                })}
              />
              <Icon size={19} aria-hidden />
              {label}
              <Check size={16} aria-hidden />
            </label>
          ))}
        </div>
        {errors.role && (
          <p id="role-error" role="alert" className={styles.error}>
            {errors.role.message}
          </p>
        )}
      </fieldset>
      <Field
        label="Full name"
        placeholder="Enter your full name"
        autoComplete="name"
        registration={register("name", {
          validate: (value) => !!value.trim() || "Enter your name.",
        })}
        error={errors.name?.message}
      />
      <Field
        label="Email address"
        placeholder="you@example.com"
        autoComplete="email"
        registration={register("email", emailRules)}
        error={errors.email?.message}
      />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-3">
        <Field
          label="Password"
          placeholder="8+ characters"
          autoComplete="new-password"
          registration={register("password", newPasswordRules)}
          error={errors.password?.message}
        />
        <Field
          label="Confirm password"
          placeholder="Re-enter"
          autoComplete="new-password"
          registration={register("confirmPassword", {
            required: "Confirm your password.",
            validate: (value, form) =>
              value === form.password || "Passwords do not match.",
          })}
          error={errors.confirmPassword?.message}
        />
      </div>
      <Submit disabled={!isReady}>Create account</Submit>
      {preview && (
        <Preview>
          Preview only. No account was created.{" "}
          <Link href="/login">Go to login</Link>
        </Preview>
      )}
    </form>
  );
}
