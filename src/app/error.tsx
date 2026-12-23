"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="p-12 text-center">
      <h1>Something went wrong</h1>
      <button className="mt-4 bg-primary px-4 py-3" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
