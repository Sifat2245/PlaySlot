import GoogleButton from "@/components/google-button";
import { Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useDeleteAccount } from "@/hooks/api/auth";
import { authError } from "@/services/auth.service";
import type { DeleteAccountValues } from "@/types/auth";
import { useProfile } from "../../components/dashboard-shell";
import Modal from "../../components/modal";

export default function DeleteAccountDialog({ close }: { close: () => void }) {
  const { profile } = useProfile();
  const remove = useDeleteAccount();
  const google = profile.provider === "Google";
  const {
    register,
    handleSubmit,
    setValue,
    formState: { isValid },
  } = useForm<DeleteAccountValues>({ mode: "onChange" });

  return (
    <Modal title="Delete account?" close={close}>
      <form
        method="post"
        className="dash-form"
        onSubmit={handleSubmit((values) => remove.mutate(values))}
      >
        <p>
          This permanently deletes the account for{" "}
          <strong className="break-all">{profile.email}</strong>, including your
          profile and uploaded images. You’ll be signed out on all devices.
        </p>
        {google ? (
          <>
            <p>Verify your Google account before deleting your profile.</p>
            <input
              type="hidden"
              {...register("credential", { required: true })}
            />
            <GoogleButton
              onCredential={(credential) =>
                setValue("credential", credential, { shouldValidate: true })
              }
            />
          </>
        ) : (
          <label>
            Current password
            <input
              type="password"
              required
              maxLength={128}
              autoComplete="current-password"
              {...register("currentPassword")}
            />
          </label>
        )}
        <label className="delete-confirm">
          <input
            type="checkbox"
            required
            {...register("confirmDelete", { required: true })}
          />
          I understand this cannot be undone.
        </label>
        {remove.error && <p role="alert">{authError(remove.error)}</p>}
        <div className="dash-actions">
          <button
            className="dash-button secondary"
            type="button"
            data-dialog-close
            disabled={remove.isPending}
          >
            Cancel
          </button>
          <button
            className="dash-button danger"
            type="submit"
            disabled={remove.isPending || (google && !isValid)}
          >
            <Trash2 size={16} />
            {remove.isPending ? "Deleting…" : "Delete permanently"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
