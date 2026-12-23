import Link from "next/link";
import SignupForm from "./components/signup-form";

export const metadata = { title: "Sign up | PlaySlot" };

export default function Page() {
  return (
    <>
      <h1>Create account</h1>
      <p>Choose how you want to use PlaySlot.</p>
      <SignupForm />
      <p>
        Already have an account? <Link href="/login">Log in</Link>
      </p>
    </>
  );
}
