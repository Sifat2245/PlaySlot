import { useState } from "react";
import Image from "next/image";
import { ImagePlus, Star, X } from "lucide-react";
import { preparePhoto } from "@/lib/owner/photo";

type Props = {
  photos: string[];
  setPhotos: (photos: string[]) => void;
  busy: boolean;
  setBusy: (busy: boolean) => void;
};

export default function Photos({ photos, setPhotos, busy, setBusy }: Props) {
  const [error, setError] = useState("");

  async function upload(files: File[]) {
    if (!files.length) return;

    if (files.length + photos.length > 8) {
      setError("Choose up to 8 photos in total.");
      return;
    }

    setBusy(true);
    setError("");

    try {
      const next = [...photos];

      for (const file of files) {
        const src = await preparePhoto(file);

        if (!next.includes(src)) next.push(src);
      }

      setPhotos(next);
    } catch {
      setError(
        "Couldn’t read these images. Choose JPG, PNG or WebP files up to 10 MB each.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="dash-box owner-panel">
      <h2>Court photos</h2>
      <p className="dash-help">
        Add a cover and up to 7 gallery photos. Select a thumbnail to make it
        the cover.
      </p>
      {photos.length > 0 && (
        <>
          <div className="owner-cover">
            <Image
              unoptimized
              fill
              sizes="480px"
              src={photos[0]}
              alt="Turf cover"
            />
            <span>
              <Star size={14} />
              Cover
            </span>
          </div>
          <div className="owner-thumbs">
            {photos.map((src, i) => (
              <div key={src.slice(-80) + i}>
                <button
                  type="button"
                  disabled={busy}
                  aria-label={"Use photo " + (i + 1) + " as cover"}
                  aria-pressed={i === 0}
                  onClick={() =>
                    setPhotos([src, ...photos.filter((p) => p !== src)])
                  }
                >
                  <Image unoptimized fill sizes="128px" src={src} alt="" />
                </button>
                <button
                  type="button"
                  disabled={busy}
                  aria-label={"Remove photo " + (i + 1)}
                  onClick={() => setPhotos(photos.filter((p) => p !== src))}
                >
                  <X size={15} />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
      {photos.length < 8 && (
        <label className="upload-area">
          <ImagePlus size={26} />
          {busy
            ? "Preparing photos…"
            : photos.length
              ? "Add more photos"
              : "Upload court photos"}
          <small>JPG, PNG or WebP · Up to 10 MB each</small>
          <input
            disabled={busy}
            type="file"
            multiple
            accept="image/png,image/jpeg,image/webp"
            aria-label="Upload court photos"
            onChange={(e) => {
              void upload(Array.from(e.target.files ?? []));
              e.target.value = "";
            }}
          />
        </label>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
