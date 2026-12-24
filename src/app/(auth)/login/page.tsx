import GoogleSignIn from "../components/google-sign-in";
import { Suspense } from "react";
import AuthLink from "../components/auth-link";
import LoginForm from "./components/login-form";

export const metadata = { title: "Log in | PlaySlot" };

async function Form({ searchParams }: PageProps<"/login">) {
  const { passwordChanged, deleted } = await searchParams;

  let notice = "";

  if (passwordChanged === "1")
    notice = "Password changed. Log in with your new password.";
  if (deleted === "1") notice = "Your account has been permanently deleted.";

  return <LoginForm notice={notice} />;
}

export default function Page(props: PageProps<"/login">) {
  return (
    <GoogleSignIn
      title="Welcome back"
      description="Log in to book a turf and manage your matches."
    >
      <Suspense fallback={<p>Loading…</p>}>
        <Form {...props} />
      </Suspense>
      <p>
        New to PlaySlot? <AuthLink href="/signup">Create an account</AuthLink>
      </p>
    </GoogleSignIn>
  );
}
