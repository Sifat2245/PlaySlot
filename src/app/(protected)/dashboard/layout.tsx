import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { findSession, sessionKey } from "@/lib/owner/session";
import DashboardShell from "./components/dashboard-shell";
import "./dashboard.css";

export const metadata = {
  title: { default: "Dashboard | PlaySlot", template: "%s | PlaySlot" },
};

async function Session({ children }: { children: React.ReactNode }) {
  const role = findSession((await cookies()).get(sessionKey)?.value)?.role;
  if (role === "signed-out") redirect("/login");
  return <DashboardShell sessionRole={role}>{children}</DashboardShell>;
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="p-5">Loading dashboard…</p>}>
      <Session>{children}</Session>
    </Suspense>
  );
}
