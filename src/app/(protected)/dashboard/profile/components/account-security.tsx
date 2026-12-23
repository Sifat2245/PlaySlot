"use client";

import { useState } from "react";
import { KeyRound, LogOut } from "lucide-react";
import { useLogout } from "@/hooks/api/auth";
import { authError } from "@/services/auth.service";
import { useProfile } from "../../components/dashboard-shell";
import PasswordDialog from "./password-dialog";

export default function AccountSecurity() {
  const { profile } = useProfile();
  const [showPassword, setShowPassword] = useState(false);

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
            onClick={() => setShowPassword(true)}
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
      {showPassword && <PasswordDialog close={() => setShowPassword(false)} />}
    </section>
  );
}
