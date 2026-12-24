import AccessHistory from "./access-history";
import { useState } from "react";
import { displayDate } from "@/lib/player";
import type { Account, UserUpdate } from "@/types/admin";
import { Avatar } from "../../components/dashboard-shell";
import Modal from "../../components/modal";
import { Badge } from "../../components/common";
import Facts from "../components/facts";
import { useUpdateUser } from "@/hooks/api/admin/users";
import { authError } from "@/services/auth.service";

export default function UserDetails({
  user: u,
  self,
  initial,
  close,
}: {
  user: Account;
  self: boolean;
  initial?: UserUpdate["action"];
  close: () => void;
}) {
  const [action, set] = useState(initial);
  const change = useUpdateUser();
  const status = u.block ? "Blocked" : "Active";

  const title =
    action === "role"
      ? "Change role"
      : action === "block"
        ? "Block user"
        : action === "unblock"
          ? "Unblock user"
          : "User details";

  return (
    <Modal title={title} drawer={!action} close={close}>
      <div className="admin-identity">
        <Avatar profile={u} />
        <div>
          <strong>
            {u.name}
            {self ? " (you)" : ""}
          </strong>
          <small>{u.email}</small>
        </div>
      </div>
      {action ? (
        <form
          className="dash-form"
          onSubmit={(e) => {
            e.preventDefault();
            const form = new FormData(e.currentTarget);
            const id = u.id;

            if (action === "role") {
              change.mutate(
                { id, action, role: String(form.get("role")) },
                { onSuccess: close },
              );
            } else if (action === "block") {
              change.mutate(
                {
                  id,
                  action,
                  reason: String(form.get("reason") ?? ""),
                  notes: String(form.get("notes") ?? ""),
                },
                { onSuccess: close },
              );
            } else {
              change.mutate({ id, action }, { onSuccess: close });
            }
          }}
        >
          {action === "role" ? (
            <>
              <p>Current role · {u.role}</p>
              <label>
                New role
                <select required name="role" defaultValue="">
                  <option value="" disabled>
                    Select a role
                  </option>
                  {["Player", "Turf Owner", "Admin"]
                    .filter((r) => r !== u.role)
                    .map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                </select>
              </label>
            </>
          ) : action === "block" ? (
            <>
              <label>
                Blocking reason
                <input
                  name="reason"
                  required
                  maxLength={160}
                  placeholder="Why is this account being blocked?"
                />
              </label>
              <label>
                Additional notes
                <textarea name="notes" rows={3} maxLength={600} />
              </label>
            </>
          ) : (
            <p>Restore access? The user will need to sign in again.</p>
          )}
          {action !== "unblock" && (
            <p className="dash-help">
              {action === "block"
                ? "This signs the user out on every device and prevents login until you unblock them."
                : "This signs the user out on every device. Their new role applies at the next login."}
            </p>
          )}
          {change.error && <p role="alert">{authError(change.error)}</p>}
          <div className="dash-actions">
            <button
              className={"dash-button " + (action === "block" ? "danger" : "")}
              disabled={change.isPending}
            >
              Confirm {action === "role" ? "role change" : action}
            </button>
            <button
              type="button"
              className="dash-button secondary"
              onClick={() => {
                change.reset();
                set(undefined);
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <Facts
            items={{
              Role: u.role,
              Phone: u.phone || "—",
              Address: u.address || "—",
              "Sign-in method": u.provider,
              Registered: displayDate(u.memberSince),
              Status: <Badge value={status} />,
              ...(u.block && { Reason: u.block.reason, Notes: u.block.notes }),
            }}
          />
          {u.role === "Turf Owner" && (
            <>
              <h2>Business activity</h2>
              <Facts items={u.stats} />
            </>
          )}
          <AccessHistory entries={u.accessHistory} />
          {!self && (
            <div className="dash-actions">
              <button className="dash-button" onClick={() => set("role")}>
                Change role
              </button>
              <button
                className={"dash-button " + (u.block ? "secondary" : "danger")}
                onClick={() => set(u.block ? "unblock" : "block")}
              >
                {u.block ? "Unblock" : "Block"} user
              </button>
            </div>
          )}
        </>
      )}
    </Modal>
  );
}
