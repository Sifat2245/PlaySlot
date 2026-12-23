"use client";

import StatusPage from "@/components/status-page";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return <StatusPage retry={retry} />;
}
