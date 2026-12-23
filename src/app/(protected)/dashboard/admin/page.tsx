"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Analytics } from "@/types/admin";
import { LoadState } from "../components/common";
import { useRegistry } from "./components/api";
import Metrics from "./components/metrics";
import Charts from "./components/charts";
import Recent from "./components/recent";

export default function AdminPage() {
  const { data, isError, refetch } = useRegistry<Analytics>("overview");

  if (!data) return <LoadState failed={isError} retry={refetch} />;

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
