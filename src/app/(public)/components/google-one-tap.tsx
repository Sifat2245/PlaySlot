"use client";

import { dismissDialog } from "@/lib/dialog";
import { useEffect, useRef, useState } from "react";
import { GoogleOAuthProvider, useGoogleOneTapLogin } from "@react-oauth/google";
import { useGoogleLogin } from "@/hooks/api/auth";
import GoogleRolePicker from "@/app/(auth)/components/google-role-picker";
import styles from "@/app/(auth)/auth.module.css";

export default function GoogleOneTap() {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
  if (!clientId) return null;

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <Prompt />
    </GoogleOAuthProvider>
  );
}

function Prompt() {
  const login = useGoogleLogin();
  const [used, setUsed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const choosing = Boolean(login.rolePicker);

  useGoogleOneTapLogin({
    auto_select: false,
    use_fedcm_for_prompt: true,
    disabled: used,
    onSuccess({ credential }) {
      if (!credential) return;
      setUsed(true);
      login.signIn(credential);
    },
  });

  useEffect(() => {
    const element = dialog.current;
    if (!choosing || !element) return;
    element.showModal();
    return () => element.close();
  }, [choosing]);

  if (login.rolePicker) {
    return (
      <dialog
        ref={dialog}
        aria-label="Choose your PlaySlot role"
        className="m-auto w-[min(92vw,500px)] rounded-2xl bg-white p-6 text-navy backdrop:bg-navy/70 sm:p-8"
        onCancel={(event) => {
          event.preventDefault();
          if (!login.isPending) void dismissDialog(dialog.current, login.reset);
        }}
      >
        <div className={styles.inner}>
          <GoogleRolePicker
            {...login.rolePicker}
            cancelLabel="Cancel"
            onCancel={() => void dismissDialog(dialog.current, login.reset)}
          />
        </div>
      </dialog>
    );
  }

  if (!login.error && !login.isPending) return null;

  return (
    <div
      role="status"
      className="fixed right-4 top-24 z-[60] max-w-[min(90vw,360px)] rounded-xl bg-white p-4 text-navy shadow-lg"
    >
      {login.error ?? "Signing in…"}
      {login.error && (
        <button className="ml-3 underline" onClick={login.reset}>
          Dismiss
        </button>
      )}
    </div>
  );
}
