"use client";

import GoogleButton from "@/components/google-button";
import { useGoogleLogin } from "@/hooks/api/auth";
import GoogleRolePicker from "./google-role-picker";

type Props = {
  title: string;
  description: string;
  children: React.ReactNode;
};

export default function GoogleSignIn({ title, description, children }: Props) {
  const login = useGoogleLogin();

  if (login.rolePicker) return <GoogleRolePicker {...login.rolePicker} />;

  return (
    <>
      <h1>{title}</h1>
      <p>{description}</p>
      {process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID && (
        <div className="mt-6 grid gap-3">
          <GoogleButton busy={login.isPending} onCredential={login.signIn} />
          {login.isPending && (
            <p role="status" className="text-center">
              Signing in…
            </p>
          )}
          {login.error && (
            <p role="alert" className="text-sm text-red-800">
              {login.error}
            </p>
          )}
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <span className="h-px flex-1 bg-slate-200" />
            or use email
            <span className="h-px flex-1 bg-slate-200" />
          </div>
        </div>
      )}
      {children}
    </>
  );
}
