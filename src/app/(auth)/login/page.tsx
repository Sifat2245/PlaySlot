import { Suspense } from "react";
import Link from "next/link";
import LoginForm from "./components/login-form";

export const metadata = { title: "Log in | PlaySlot" };

async function Form({ searchParams }: PageProps<"/login">) {
  const { registered } = await searchParams;

  return <LoginForm registered={registered === "1"} />;
}

export default function Page(props: PageProps<"/login">) {
  return (
    <>
      <h1>Welcome back</h1>
      <p>Log in to book a turf and manage your matches.</p>
      <Suspense fallback={<p>Loading…</p>}>
        <Form {...props} />
      </Suspense>
      <p>
        New to PlaySlot? <Link href="/signup">Create an account</Link>
      </p>
    </>
  );
}
