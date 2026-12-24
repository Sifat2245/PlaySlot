import { useForm } from "react-hook-form";
import { KeyRound } from "lucide-react";
import { useChangePassword } from "@/hooks/api/auth";
import { authError } from "@/services/auth.service";
import type { ChangePasswordValues } from "@/types/auth";
import Modal from "../../components/modal";

export default function PasswordDialog({ close }: { close: () => void }) {
  const change = useChangePassword();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordValues>();

  return (
    <Modal title="Change password" close={close}>
      <form
        method="post"
        className="dash-form"
        onSubmit={handleSubmit((values) => change.mutate(values))}
      >
        <label>
          Current password
          <input
            type="password"
            required
            maxLength={128}
            autoComplete="current-password"
            {...register("currentPassword", { deps: "newPassword" })}
          />
        </label>
        <label>
          New password
          <input
            type="password"
            required
            minLength={8}
            maxLength={128}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            {...register("newPassword", {
              validate: (value, form) =>
                value !== form.currentPassword ||
                "Choose a different password.",
              deps: "confirmPassword",
            })}
          />
          {errors.newPassword && (
            <span role="alert">{errors.newPassword.message}</span>
          )}
        </label>
        <label>
          Confirm password
          <input
            type="password"
            required
            maxLength={128}
            autoComplete="new-password"
            {...register("confirmPassword", {
              validate: (value, form) =>
                value === form.newPassword || "Passwords do not match.",
            })}
          />
          {errors.confirmPassword && (
            <span role="alert">{errors.confirmPassword.message}</span>
          )}
        </label>
        <p className="dash-help">
          Changing your password signs you out on all devices.
        </p>
        {change.error && <p role="alert">{authError(change.error)}</p>}
        <div className="dash-actions">
          <button
            className="dash-button"
            type="submit"
            disabled={change.isPending}
          >
            <KeyRound size={17} />
            {change.isPending ? "Saving…" : "Change password"}
          </button>
          <button
            type="button"
            className="dash-button secondary"
            disabled={change.isPending}
            onClick={close}
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
