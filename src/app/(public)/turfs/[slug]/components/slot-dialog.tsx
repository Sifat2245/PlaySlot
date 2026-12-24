"use client";

import { usePublicTurf } from "@/hooks/api/public/turfs";
import { useEffect, useRef, useState } from "react";
import { CalendarDays, X } from "lucide-react";
import type { TurfProps } from "@/types/turfs";
import PlayerBooking from "./player-booking";
import styles from "../details.module.css";
import action from "@/components/ui/action.module.css";

export default function SlotDialog({ turf }: TurfProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  const [open, setOpen] = useState(false);
  const availability = usePublicTurf(turf.slug, open);

  function show() {
    dialog.current?.showModal();
    setOpen(true);
  }

  useEffect(() => {
    if (window.location.hash !== "#slots") return;
    const frame = requestAnimationFrame(show);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <button
        type="button"
        className={`${action.action} w-full justify-between font-heading text-lg`}
        aria-haspopup="dialog"
        onClick={show}
      >
        Available slots <CalendarDays aria-hidden size={36} />
      </button>
      <dialog
        ref={dialog}
        onClose={() => setOpen(false)}
        className={styles.dialog}
        aria-labelledby="slot-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className={styles.dialogBar}>
          <span>{turf.name}</span>
          <button
            type="button"
            aria-label="Close slots"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
        </div>
        {availability.isError ? (
          <p role="alert" className="p-5">
            Couldn’t refresh slots.{" "}
            <button onClick={() => availability.refetch()}>Try again</button>
          </p>
        ) : availability.data === null ? (
          <p className="p-5">This turf is no longer available.</p>
        ) : availability.data && open ? (
          <PlayerBooking turf={availability.data} />
        ) : (
          <p className="p-5" role="status">
            Loading slots…
          </p>
        )}
      </dialog>
    </>
  );
}
