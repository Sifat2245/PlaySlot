"use client";

import { useId, useState } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import type { FieldProps } from "@/types/auth";
import styles from "../auth.module.css";
import action from "@/components/ui/action.module.css";

export const emailRules = {
  required: "Enter your email address.",
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Enter a valid email address.",
  },
};

export const newPasswordRules = {
  required: "Enter a password.",
  minLength: { value: 8, message: "Use at least 8 characters." },
  deps: "confirmPassword" as const,
};

export function Field({
  label,
  registration,
  error,
  placeholder,
  autoComplete,
  hint,
}: FieldProps) {
  const [visible, toggle] = useState(false);
  const id = useId();
  const password = autoComplete.endsWith("password");

  const Icon = password
    ? LockKeyhole
    : autoComplete === "email"
      ? Mail
      : UserRound;

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.input}>
        <Icon size={19} aria-hidden />
        <input
          id={id}
          type={
            password && !visible
              ? "password"
              : autoComplete === "email"
                ? "email"
                : "text"
          }
          autoComplete={autoComplete}
          placeholder={placeholder}
          required
          {...registration}
          aria-invalid={!!error}
          aria-describedby={error || hint ? id + "-note" : undefined}
        />
        {password && (
          <button
            type="button"
            aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
            onClick={() => toggle(!visible)}
          >
            {visible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>
      {error ? (
        <p className={styles.error} id={id + "-note"} role="alert">
          {error}
        </p>
      ) : (
        hint && <p id={id + "-note"}>{hint}</p>
      )}
    </div>
  );
}

export function Submit({
  children,
  disabled,
}: {
  children: React.ReactNode;
  disabled: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`${action.action} ${styles.submit}`}
    >
      {children}
      <ArrowRight size={36} aria-hidden />
    </button>
  );
}

export function Preview({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.notice} role="status">
      {children}
    </div>
  );
}
