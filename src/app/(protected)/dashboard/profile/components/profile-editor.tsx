"use client";

import { useState } from "react";
import Modal from "../../components/modal";
import BusinessFields from "./business-fields";
import PhotoField from "./photo-field";
import { Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { sports } from "@/lib/owner/options";
import { useUpdateProfile } from "@/hooks/api/auth";
import { authError } from "@/services/auth.service";
import type { ProfileUpdate } from "@/types/auth";
import type { PlayerProfile } from "@/types/player";
import { useProfile } from "../../components/dashboard-shell";

export default function ProfileEditor({ close }: { close: () => void }) {
  const { profile, role } = useProfile();
  const [avatar, setAvatar] = useState(profile.avatar);
  const [logo, setLogo] = useState(profile.logo);
  const mutation = useUpdateProfile();
  const [uploading, setUploading] = useState(false);
  const busy = mutation.isPending || uploading;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PlayerProfile>({ defaultValues: profile });

  function update(values: PlayerProfile) {
    if (busy) return;

    const changes: ProfileUpdate = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      address: values.address.trim(),
    };

    if (avatar !== profile.avatar) changes.avatar = avatar;

    if (role === "Player") changes.sports = values.sports;

    if (role === "Owner") {
      changes.business = values.business;
      changes.businessPhone = values.businessPhone;
      changes.businessAddress = values.businessAddress;

      if (logo !== profile.logo) changes.logo = logo;
    }

    mutation.mutate(changes, { onSuccess: close });
  }

  return (
    <Modal title="Edit profile" close={close} size="large">
      <PhotoField
        value={avatar}
        onChange={setAvatar}
        disabled={busy}
        onBusy={setUploading}
      />
      <form className="dash-form edit-profile" onSubmit={handleSubmit(update)}>
        <label>
          Full name
          <input
            required
            maxLength={100}
            autoComplete="name"
            {...register("name", {
              validate: (v) => !!v.trim() || "Enter your name.",
            })}
          />
          {errors.name && <span role="alert">{errors.name.message}</span>}
        </label>
        <label>
          Email address
          <input
            required
            type="email"
            readOnly
            autoComplete="email"
            {...register("email")}
          />
        </label>
        <label>
          Phone number
          <input
            type="tel"
            autoComplete="tel"
            maxLength={25}
            {...register("phone")}
          />
        </label>
        <label>
          Address
          <input
            autoComplete="street-address"
            maxLength={160}
            {...register("address")}
          />
        </label>
        {role === "Owner" ? (
          <BusinessFields register={register}>
            <PhotoField
              logo
              value={logo}
              onChange={setLogo}
              disabled={busy}
              onBusy={setUploading}
            />
          </BusinessFields>
        ) : (
          role === "Player" && (
            <fieldset>
              <legend>Preferred sports</legend>
              <div className="sport-options">
                {sports.map((s) => (
                  <label key={s}>
                    <input type="checkbox" {...register("sports")} value={s} />
                    {s}
                  </label>
                ))}
              </div>
            </fieldset>
          )
        )}
        {mutation.error && <p role="alert">{authError(mutation.error)}</p>}
        <div className="dash-actions profile-buttons">
          <button className="dash-button" type="submit" disabled={busy}>
            <Check size={17} />
            {mutation.isPending ? "Saving…" : "Save changes"}
          </button>
          <button
            type="button"
            className="dash-button secondary"
            data-dialog-close
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
