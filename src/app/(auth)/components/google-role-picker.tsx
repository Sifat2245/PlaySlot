import { useState } from "react";
import { Store, UserRound } from "lucide-react";
import type { SignupValues } from "@/types/auth";
import { Submit } from "./fields";

type Role = SignupValues["role"];

const choices = [
  {
    role: "player",
    name: "Player",
    icon: UserRound,
    detail: "Find turfs, book slots and track your games.",
  },
  {
    role: "owner",
    name: "Turf Owner",
    icon: Store,
    detail: "List your turfs and manage slots and bookings.",
  },
] as const;

type Props = {
  email: string;
  busy: boolean;
  error?: string;
  onConfirm: (role: Role) => void;
  onCancel: () => void;
  cancelLabel?: string;
};

export default function GoogleRolePicker({
  email,
  busy,
  error,
  onConfirm,
  onCancel,
  cancelLabel = "Back to sign-in options",
}: Props) {
  const [role, setRole] = useState<Role>();

  return (
    <>
      <h1>Choose your role</h1>
      <p>
        Finish setting up PlaySlot for{" "}
        <strong className="break-all text-navy">{email}</strong>.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (role && !busy) onConfirm(role);
        }}
      >
        <fieldset className="grid gap-3" disabled={busy}>
          <legend className="sr-only">How will you use PlaySlot?</legend>
          {choices.map(({ role: value, name, icon: Icon, detail }) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 transition-colors hover:border-olive has-checked:border-olive has-checked:bg-lime-50 focus-within:ring-2 focus-within:ring-olive"
            >
              <Icon className="shrink-0 text-olive" aria-hidden />
              <span className="flex-1">
                <strong className="block text-navy">{name}</strong>
                <span className="block text-sm text-slate-600">{detail}</span>
              </span>
              <input
                className="size-4 accent-olive"
                type="radio"
                name="role"
                value={value}
                required
                checked={role === value}
                onChange={() => setRole(value)}
              />
            </label>
          ))}
        </fieldset>
        {error && (
          <p role="alert" className="text-sm text-red-800">
            {error}
          </p>
        )}
        <Submit disabled={!role || busy}>
          {busy ? "Creating account…" : "Create account"}
        </Submit>
        <button
          type="button"
          disabled={busy}
          onClick={onCancel}
          className="text-sm font-medium text-slate-600 hover:underline"
        >
          {cancelLabel}
        </button>
      </form>
    </>
  );
}
