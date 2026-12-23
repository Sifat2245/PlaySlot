"use client";
import { useRef, useState } from "react";
import { Camera, Check } from "lucide-react";
import { useForm } from "react-hook-form";
import { sports } from "@/dummy-data/player/profile";
import type { PlayerProfile } from "@/types/player";
import { useProfile, Avatar } from "../../components/dashboard-shell";

export default function ProfileEditor() {
  const { profile, save } = useProfile();
  const [avatar, setAvatar] = useState(profile.avatar);
  const picker = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");
  const [saved, setSaved] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PlayerProfile>({ defaultValues: profile });
  async function upload(file?: File) {
    if (!file) return;
    setSaved(false);
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 1048576
    ) {
      setMessage("Choose a JPG, PNG or WebP image up to 1 MB.");
      return;
    }
    try {
      const image = new Image();
      const url = URL.createObjectURL(file);
      image.src = url;
      try {
        await image.decode();
      } finally {
        URL.revokeObjectURL(url);
      }
      const reader = new FileReader();
      reader.onload = () => {
        setAvatar(String(reader.result));
        setMessage("");
      };
      reader.onerror = () => setMessage("Unable to read that image.");
      reader.readAsDataURL(file);
    } catch {
      setMessage("Invalid image. Choose another file.");
    }
  }
  function update(values: PlayerProfile) {
    try {
      save({ ...profile, ...values, name: values.name.trim(), avatar });
      setMessage("");
      setSaved(true);
    } catch {
      setMessage("Couldn’t save to this browser. Check available storage.");
    }
  }
  return (
    <section className="dash-box profile-panel">
      <h2>Personal information</h2>
      <div className="profile-photo">
        <Avatar profile={{ ...profile, avatar }} />
        <div>
          <input
            ref={picker}
            type="file"
            hidden
            aria-label="Profile picture"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              void upload(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <button
            className="dash-button secondary"
            onClick={() => picker.current?.click()}
          >
            <Camera size={17} />
            {avatar ? "Change photo" : "Upload photo"}
          </button>
          <p>JPG, PNG or WebP up to 1 MB</p>
        </div>
      </div>
      {message && <p role="alert">{message}</p>}
      <form
        className="dash-form"
        onChange={() => setSaved(false)}
        onSubmit={handleSubmit(update)}
      >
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
        <div>
          <button className="dash-button" type="submit">
            <Check size={17} />
            Update profile
          </button>
        </div>
        <p className="dash-help" role="status">
          {saved
            ? "Profile saved in this browser."
            : "Demo profile changes are stored in this browser only."}
        </p>
      </form>
    </section>
  );
}
