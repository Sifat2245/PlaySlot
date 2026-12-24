import DashboardSkeleton from "./components/dashboard-skeleton";
import { Suspense } from "react";
import { getSessionUser } from "@/lib/session";
import { redirect } from "next/navigation";
import DashboardShell from "./components/dashboard-shell";
import "./dashboard.css";

export const metadata = {
  title: { default: "Dashboard | PlaySlot", template: "%s | PlaySlot" },
};

async function Session({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();

  if (!user) redirect("/login");

  return <DashboardShell user={user}>{children}</DashboardShell>;
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Session>{children}</Session>
    </Suspense>
  );
}
