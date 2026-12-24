import { dismissDialog } from "@/lib/dialog";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export default function Modal({
  title,
  drawer,
  size,
  children,
  close,
}: {
  title: string;
  drawer?: boolean;
  size?: "large" | "wide";
  children: ReactNode;
  close: () => void;
}) {
  const heading = useId();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();

    return () => el.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="dash-dialog"
      data-drawer={drawer}
      data-size={size}
      aria-labelledby={heading}
      onCancel={(event) => {
        event.preventDefault();
        void dismissDialog(dialog.current, close);
      }}
      onClick={(e) => {
        if (
          e.target === e.currentTarget ||
          (e.target instanceof Element &&
            e.target.closest("[data-dialog-close]"))
        ) {
          void dismissDialog(dialog.current, close);
        }
      }}
    >
      <div>
        <div className="dash-section-head">
          <h2 id={heading}>{title}</h2>
          <button
            className="dash-icon"
            aria-label="Close dialog"
            data-dialog-close
          >
            <X size={20} />
          </button>
        </div>
        <div className="dialog-content">{children}</div>
      </div>
    </dialog>
  );
}
