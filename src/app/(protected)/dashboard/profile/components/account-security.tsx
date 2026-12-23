"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { KeyRound } from "lucide-react";
import { displayDate } from "@/lib/player";
import { Badge } from "../../components/common";
import { useProfile } from "../../components/dashboard-shell";
import type { PasswordValues } from "@/types/player";

export default function AccountSecurity() {
  const { profile } = useProfile();
  const [preview, setPreview] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PasswordValues>();
  return (
    <div className="account-stack">
      <section className="dash-box profile-panel">
        <h2>Account information</h2>
        <dl className="dash-details">
          <div>
            <dt>Account role</dt>
            <dd>Player</dd>
          </div>
          <div>
            <dt>Member since</dt>
            <dd>{displayDate(profile.memberSince)}</dd>
          </div>
          <div>
            <dt>Account status</dt>
            <dd>
              <Badge value="Active" />
            </dd>
          </div>
        </dl>
      </section>
      <section className="dash-box profile-panel">
        <h2>Account security</h2>
        <p className="dash-help">Sign-in provider · {profile.provider}</p>
        {profile.provider === "Email" ? (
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
                  validate: (v, f) =>
                    v === f.password || "Passwords do not match.",
                })}
              />
              {errors.confirm && (
                <span role="alert">{errors.confirm.message}</span>
              )}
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
        ) : (
          <p>Manage your password through Google.</p>
        )}
      </section>
    </div>
  );
}
