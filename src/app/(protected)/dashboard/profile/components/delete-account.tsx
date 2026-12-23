import { useMutation } from "@tanstack/react-query";
import { demoAccount } from "@/lib/demo-account";
import Modal from "../../components/modal";
import { useProfile } from "../../components/dashboard-shell";
export default function DeleteAccount({ close }: { close: () => void }) {
  const { profile, role } = useProfile();
  const owner = role === "Owner";
  const remove = useMutation({
    mutationFn: () =>
      demoAccount({ action: "delete", role: owner ? "owner" : "player" }),
  });
  return (
    <Modal title="Delete account?" close={close}>
      <p>
        Delete the {role.toLowerCase()} demo profile for{" "}
        <strong>{profile.name}</strong>?
      </p>
      <p className="my-4 text-sm text-slate-600">
        This removes your saved profile and{" "}
        {owner
          ? "demo turfs, uploads, slot changes and booking decisions"
          : "demo booking and payment changes"}{" "}
        from this browser session. You’ll be logged out. This can’t be undone.
      </p>
      {remove.error && <p role="alert">{remove.error.message}</p>}
      <div className="dash-actions">
        <button
          disabled={remove.isPending}
          className="dash-button secondary"
          onClick={close}
        >
          Cancel
        </button>
        <button
          className="dash-button danger"
          disabled={remove.isPending}
          onClick={() => remove.mutate()}
        >
          Confirm deletion
        </button>
      </div>
    </Modal>
  );
}
