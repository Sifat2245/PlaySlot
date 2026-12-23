import { useState } from "react";
import { displayDate } from "@/lib/player";
import type { Account } from "@/types/admin";
import { Avatar } from "../../components/dashboard-shell";
import Modal from "../../components/modal";
import { Badge } from "../../components/common";
import Facts from "../components/facts";
import { useDecision } from "../components/api";

export default function UserDetails({
  user: u,
  self,
  initial,
  close,
}: {
  user: Account;
  self: boolean;
  initial?: string;
  close: () => void;
}) {
  const [action, set] = useState(initial);
  const change = useDecision(false, close);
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
            change.mutate({
              id: u.id,
              action,
              ...Object.fromEntries(new FormData(e.currentTarget)),
            });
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
              {self && (
                <p className="dash-help">
                  Changing your own role ends this session.
                </p>
              )}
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
            <p>Restore access to this account?</p>
          )}
          {change.error && <p role="alert">{change.error.message}</p>}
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
              Phone: u.phone,
              Address: u.address,
              "Sign-in method": u.provider,
              Registered: displayDate(u.memberSince),
              Status: <Badge value={status} />,
              ...(u.block && { Reason: u.block.reason, Notes: u.block.notes }),
            }}
          />
          {u.role !== "Admin" && (
            <>
              <h2>
                {u.role === "Player" ? "Player activity" : "Business activity"}
              </h2>
              <Facts items={u.stats} />
            </>
          )}
          <div className="dash-actions">
            <button className="dash-button" onClick={() => set("role")}>
              Change role
            </button>
            {!self && (
              <button
                className={"dash-button " + (u.block ? "secondary" : "danger")}
                onClick={() => set(u.block ? "unblock" : "block")}
              >
                {u.block ? "Unblock" : "Block"} user
              </button>
            )}
          </div>
        </>
      )}
    </Modal>
  );
}
