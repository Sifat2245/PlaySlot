import { useState, useRef } from "react";
import Image from "next/image";
import { Camera, Store } from "lucide-react";
import { Avatar, useProfile } from "../../components/dashboard-shell";

type Props = {
  value?: string;
  logo?: boolean;
  disabled: boolean;
  onBusy: (busy: boolean) => void;
  onChange: (image: string) => void;
};

export default function PhotoField({
  value,
  logo,
  onChange,
  onBusy,
  disabled,
}: Props) {
  const { profile } = useProfile();
  const picker = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  async function upload(file?: File) {
    if (!file) return;

    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 1048576
    ) {
      setMessage("Choose a JPG, PNG or WebP image up to 1 MB.");
      return;
    }

    onBusy(true);

    try {
      const image = new window.Image();
      const url = URL.createObjectURL(file);
      image.src = url;

      try {
        await image.decode();
      } finally {
        URL.revokeObjectURL(url);
      }

      const reader = new FileReader();
      reader.onload = () => {
        onChange(String(reader.result));
        setMessage("");
      };
      reader.onerror = () => setMessage("Unable to read that image.");
      reader.onloadend = () => onBusy(false);
      reader.readAsDataURL(file);
    } catch {
      onBusy(false);
      setMessage("Invalid image. Choose another file.");
    }
  }

  return (
    <>
      <div className="profile-photo">
        {logo ? (
          value ? (
            <Image
              className="size-16 rounded-lg object-contain"
              width={64}
              height={64}
              src={value}
              unoptimized
              alt="Business logo"
            />
          ) : (
            <Store size={40} />
          )
        ) : (
          <Avatar profile={{ ...profile, avatar: value ?? "" }} />
        )}
        <div>
          <input
            ref={picker}
            type="file"
            hidden
            aria-label={logo ? "Business logo" : "Profile picture"}
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => {
              void upload(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          <button
            type="button"
            className="dash-button secondary"
            disabled={disabled}
            onClick={() => picker.current?.click()}
          >
            <Camera size={17} />
            {value ? "Change" : "Upload"} {logo ? "logo" : "photo"}
          </button>
          <p>JPG, PNG or WebP up to 1 MB</p>
        </div>
      </div>
      {message && <p role="alert">{message}</p>}
    </>
  );
}
