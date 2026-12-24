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
  const { register, handleSubmit } = useForm<DeleteAccountValues>();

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
        <label className="delete-confirm">
          <input type="checkbox" required {...register("confirmDelete")} />I
          understand this cannot be undone.
        </label>
        {remove.error && <p role="alert">{authError(remove.error)}</p>}
        <div className="dash-actions">
          <button
            className="dash-button secondary"
            type="button"
            onClick={close}
            disabled={remove.isPending}
          >
            Cancel
          </button>
          <button
            className="dash-button danger"
            type="submit"
            disabled={remove.isPending}
          >
            <Trash2 size={16} />
            {remove.isPending ? "Deleting…" : "Delete permanently"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
