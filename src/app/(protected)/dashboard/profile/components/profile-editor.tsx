"use client";
import { useState } from "react";
import Modal from "../../components/modal";
import BusinessFields from "./business-fields";
import PhotoField from "./photo-field";
import { Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { sports } from "@/dummy-data/player/profile";
import type { PlayerProfile } from "@/types/player";
import { useProfile } from "../../components/dashboard-shell";

export default function ProfileEditor({ close }: { close: () => void }) {
  const { profile, save, role } = useProfile();
  const [avatar, setAvatar] = useState(profile.avatar);
  const [logo, setLogo] = useState(profile.logo);
  const [message, setMessage] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PlayerProfile>({ defaultValues: profile });
  function update(values: PlayerProfile) {
    try {
      save({ ...profile, ...values, name: values.name.trim(), avatar, logo });
      close();
    } catch {
      setMessage("Couldn’t save to this browser. Check available storage.");
    }
  }
  return (
    <Modal title="Edit profile" close={close} size="large">
      <PhotoField value={avatar} onChange={setAvatar} />
      {message && <p role="alert">{message}</p>}
      <form className="dash-form edit-profile" onSubmit={handleSubmit(update)}>
        <label>
          Full name
          <input
            required
            maxLength={70}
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
            readOnly={role === "Admin"}
            autoComplete="email"
            {...register("email")}
          />
        </label>
        <label>
          Phone number
          <input
            type="tel"
            autoComplete="tel"
            required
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
            <PhotoField logo value={logo} onChange={setLogo} />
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
        <p className="dash-help">Changes are stored in this browser only.</p>
        <div className="dash-actions profile-buttons">
          <button className="dash-button" type="submit">
            <Check size={17} />
            Save changes
          </button>
          <button
            type="button"
            className="dash-button secondary"
            onClick={close}
          >
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
