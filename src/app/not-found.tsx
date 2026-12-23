import Link from "next/link";
export default function NotFound() {
  return (
    <main className="p-12 text-center">
      <h1>Page not found</h1>
      <Link className="underline" href="/">
        Return to PlaySlot
      </Link>
    </main>
  );
}
