"use client";

import { useSelectedLayoutSegments } from "next/navigation";
import { Skeleton } from "@/components/skeleton";
import { OwnerPlaceholder } from "../owner/components/pending";
import Admin from "../admin/components/skeleton";
import Users from "../admin/users/components/skeleton";
import Turfs from "../admin/turfs/components/skeleton";
import AdminBookings from "../admin/bookings/components/skeleton";
import AdminPayments from "../admin/payments/components/skeleton";
import Player from "../player/components/skeleton";
import Bookings from "../player/bookings/components/skeleton";
import Payments from "../player/payments/components/skeleton";
import Profile from "../profile/components/skeleton";

export function PageSkeleton() {
  const [role, section, ...rest] = useSelectedLayoutSegments();
  if (role === "profile") return <Profile />;
  if (role === "owner")
    return <OwnerPlaceholder segments={[section, ...rest]} />;
  if (role === "admin") {
    if (section === "users") return <Users />;
    if (section === "turfs") return <Turfs />;
    if (section === "bookings") return <AdminBookings />;
    if (section === "payments") return <AdminPayments />;
    return <Admin />;
  }
  if (section === "bookings") return <Bookings />;
  if (section === "payments") return <Payments />;
  return <Player />;
}

export default function DashboardSkeleton() {
  return (
    <div className="player-dashboard">
      <aside className="dash-side" aria-hidden>
        <div className="grid gap-6 pt-6 opacity-20">
          <Skeleton className="mb-10 h-9 w-4/5" />
          {[1, 2, 3, 4].map((n) => (
            <Skeleton key={n} className="h-9" />
          ))}
        </div>
      </aside>
      <div className="dash-work">
        <div className="dash-top">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="size-10 rounded-full" />
        </div>
        <div className="dash-main">
          <PageSkeleton />
        </div>
      </div>
    </div>
  );
}
