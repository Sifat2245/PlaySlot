import { useState } from "react";
import { useForm } from "react-hook-form";
import { KeyRound } from "lucide-react";
import Modal from "../../components/modal";
import type { PasswordValues } from "@/types/player";

export default function PasswordDialog({ close }: { close: () => void }) {
  const [preview, setPreview] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordValues>();

  return (
    <Modal title="Change password" close={close}>
      <form
        method="post"
        className="dash-form"
        onChange={() => setPreview(false)}
        onSubmit={handleSubmit(() => {
          reset();
          setPreview(true);
        })}
      >
        <label>
          Current password
          <input
            type="password"
            required
            autoComplete="current-password"
            {...register("current")}
          />
        </label>
        <label>
          New password
          <input
            type="password"
            required
            minLength={8}
            placeholder="At least 8 characters"
            autoComplete="new-password"
            {...register("password", {
              validate: (v, f) =>
                v !== f.current || "Choose a different password.",
              deps: "confirm",
            })}
          />
          {errors.password && (
            <span role="alert">{errors.password.message}</span>
          )}
        </label>
        <label>
          Confirm password
          <input
            type="password"
            required
            autoComplete="new-password"
            {...register("confirm", {
              validate: (v, f) => v === f.password || "Passwords do not match.",
            })}
          />
          {errors.confirm && <span role="alert">{errors.confirm.message}</span>}
        </label>
        <button className="dash-button secondary" type="submit">
          <KeyRound size={17} />
          Change password
        </button>
        <p className="dash-help" role="status">
          {preview
            ? "Validation passed. No password was changed."
            : "Preview only. Use sample passwords."}
        </p>
      </form>
    </Modal>
  );
}
