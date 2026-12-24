"use client";

import { useState } from "react";
import { KeyRound, LogOut, Trash2 } from "lucide-react";
import { useLogout } from "@/hooks/api/auth";
import { authError } from "@/services/auth.service";
import { useProfile } from "../../components/dashboard-shell";
import DeleteAccountDialog from "./delete-account-dialog";
import PasswordDialog from "./password-dialog";

export default function AccountSecurity() {
  const { profile } = useProfile();
  const [dialog, setDialog] = useState<"password" | "delete">();
  const close = () => setDialog(undefined);

  const logout = useLogout();

  return (
    <section className="dash-box profile-panel account-security">
      <h2>Account security</h2>
      <div className="security-row">
        <div>
          <strong>Sign-in method</strong>
          <p>
            {profile.provider === "Email"
              ? "Email and password"
              : "Manage your password through Google."}
          </p>
        </div>
        {profile.provider === "Email" && (
          <button
            className="dash-button secondary"
            onClick={() => setDialog("password")}
          >
            <KeyRound size={16} />
            Change password
          </button>
        )}
      </div>
      <div className="security-row">
        <div>
          <strong>Current session</strong>
          <p>Sign out of PlaySlot on this browser.</p>
        </div>
        <button
          className="dash-button secondary"
          disabled={logout.isPending}
          onClick={() => logout.mutate()}
        >
          <LogOut size={16} />
          Log out
        </button>
      </div>
      {logout.error && <p role="alert">{authError(logout.error)}</p>}
      <div className="security-row">
        <div>
          <strong>Delete account</strong>
          <p>Permanently remove your profile and sign out on all devices.</p>
        </div>
        <button
          className="dash-button danger"
          onClick={() => setDialog("delete")}
        >
          <Trash2 size={16} />
          Delete account
        </button>
      </div>

      {dialog === "password" && <PasswordDialog close={close} />}
      {dialog === "delete" && <DeleteAccountDialog close={close} />}
    </section>
  );
}
