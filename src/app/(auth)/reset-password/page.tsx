import Link from "next/link";
import ResetPasswordForm from "./components/reset-password-form";

export const metadata = { title: "Reset password | PlaySlot" };

export default function Page() {
  return (
    <>
      <h1>Reset password</h1>
      <p>Choose a new password for your PlaySlot account.</p>
      <ResetPasswordForm />
      <p>
        {" "}
        <Link href="/login">Back to login</Link>
      </p>
    </>
  );
}
