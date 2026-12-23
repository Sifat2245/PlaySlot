"use client";

import { useEffect, useRef } from "react";
import { CalendarDays, X } from "lucide-react";
import type { TurfProps } from "@/types/turfs";
import SlotPicker from "./slot-picker";
import styles from "../details.module.css";
import action from "@/components/ui/action.module.css";

export default function SlotDialog({ turf }: TurfProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (window.location.hash === "#slots") dialog.current?.showModal();
  }, []);

  return (
    <>
      <button
        type="button"
        className={`${action.action} w-full justify-between font-heading text-lg`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Available slots <CalendarDays aria-hidden size={36} />
      </button>
      <dialog
        ref={dialog}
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
        <SlotPicker turf={turf} />
      </dialog>
    </>
  );
}
