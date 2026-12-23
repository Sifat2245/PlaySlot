import Link from "next/link";
import LoginForm from "./components/login-form";

export const metadata = { title: "Log in | PlaySlot" };

export default function Page() {
  return (
    <>
      <h1>Welcome back</h1>
      <p>Log in to book a turf and manage your matches.</p>
      <LoginForm />
      <p>
        New to PlaySlot? <Link href="/signup">Create an account</Link>
      </p>
    </>
  );
}
