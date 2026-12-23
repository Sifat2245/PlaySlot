"use client";
import { useState } from "react";
import styles from "../../auth.module.css";
import { Store, UserRound, Check, ShieldCheck } from "lucide-react";
import { demoAccount } from "@/lib/demo-account";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { usePreviewForm } from "../../components/use-preview-form";
import type { LoginValues } from "@/types/auth";
import { Field, Submit, emailRules } from "../../components/fields";

export default function LoginForm() {
  const [role, setRole] = useState<"player" | "owner" | "admin">("player");
  const session = useMutation({
    mutationFn: (email: string) =>
      demoAccount({ action: "login", role, email }),
  });
  const { register, errors, submit, isReady } = usePreviewForm<LoginValues>(
    (values) => session.mutate(values.email),
  );
  return (
    <form method="post" noValidate onSubmit={submit}>
      <fieldset className={styles.field}>
        <legend className="sr-only">Demo account type</legend>
        <div
          className={styles.roles}
          style={{ gridTemplateColumns: "repeat(3, minmax(0,1fr))" }}
        >
          {(
            [
              { id: "player", name: "Player", Icon: UserRound },
              { id: "owner", name: "Turf Owner", Icon: Store },
              { id: "admin", name: "Admin", Icon: ShieldCheck },
            ] as const
          ).map(({ id, name, Icon }) => (
            <label
              key={id}
              className="flex-col text-sm text-center"
              style={{ gap: 3, paddingBlock: 8 }}
            >
              <input
                type="radio"
                name="role"
                value={id}
                checked={role === id}
                onChange={() => setRole(id)}
              />
              <Icon size={19} />
              {name}
              <Check size={14} className="absolute top-2 right-2" />
            </label>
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
      <Submit disabled={!isReady || session.isPending}>Log in</Submit>
      {session.isError && <p role="alert">{session.error.message}</p>}
      <p className="text-center text-sm text-slate-500">
        Demo login only. Use a sample email and password.
      </p>
    </form>
  );
}
