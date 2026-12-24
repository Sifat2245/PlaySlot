"use client";

import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { useEffect, useRef, useState } from "react";
import styles from "./google-button.module.css";

const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

export default function GoogleButton({
  onCredential,
  busy = false,
}: {
  onCredential: (credential: string) => void;
  busy?: boolean;
}) {
  const [error, setError] = useState("");

  const host = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (!host.current) return;

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.round(entry.contentRect.width));
    });
    observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  if (!clientId) return <p role="alert">Google sign-in is unavailable.</p>;

  function failed() {
    setError("Google sign-in failed. Please try again.");
  }

  return (
    <div className="grid w-full min-w-0 gap-2" aria-busy={busy} inert={busy}>
      <GoogleOAuthProvider
        clientId={clientId}
        onScriptLoadError={() =>
          setError("Google sign-in could not load. Refresh the page to retry.")
        }
      >
        <div className={styles.frame}>
          <div className={styles.host} ref={host}>
            {width > 0 && (
              <GoogleLogin
                width={width}
                size="large"
                theme="outline"
                shape="rectangular"
                logo_alignment="left"
                text="continue_with"
                onError={failed}
                onSuccess={({ credential }) => {
                  if (!credential) return failed();
                  setError("");
                  onCredential(credential);
                }}
              />
            )}
          </div>
        </div>
      </GoogleOAuthProvider>
      {error && (
        <p role="alert" className="text-sm text-red-800">
          {error}
        </p>
      )}
    </div>
  );
}
