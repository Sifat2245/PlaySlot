"use client";

import AdminSkeleton from "./components/skeleton";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LoadError } from "../components/common";
import { useAdminOverview } from "@/hooks/api/admin/overview";
import Metrics from "./components/metrics";
import Charts from "./components/charts";
import Recent from "./components/recent";

export default function AdminPage() {
  const { data, isError, refetch } = useAdminOverview();

  if (!data) return isError ? <LoadError retry={refetch} /> : <AdminSkeleton />;

  return (
    <>
      <div className="dash-heading">
        <h1>Platform overview</h1>
        <p>Users, games and payments across PlaySlot.</p>
      </div>
      <Metrics metrics={data.metrics} />
      <Charts charts={data.charts} />
      <section className="dash-box admin-quick">
        <h2>Quick actions</h2>
        {Object.entries({
          "Manage users": "users",
          "Review turfs": "turfs",
          "Pending bookings": "bookings?status=Pending",
          "Pending refunds": "payments?payment=Refund+pending",
        }).map(([label, href]) => (
          <Link key={href} href={"/dashboard/admin/" + href}>
            {label}
            <ArrowUpRight size={16} />
          </Link>
        ))}
      </section>
      <Recent data={data} />
    </>
  );
}
