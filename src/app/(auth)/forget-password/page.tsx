import Link from "next/link";
import ForgotPasswordForm from "./components/forgot-password-form";

export const metadata = { title: "Forgot password | PlaySlot" };

export default function Page() {
  return (
    <>
      <h1>Forgot password?</h1>
      <p>
        Enter the email address linked to your account to request a reset link.
      </p>
      <ForgotPasswordForm />
      <p>
        Remember your password? <Link href="/login">Log in</Link>
      </p>
    </>
  );
}
