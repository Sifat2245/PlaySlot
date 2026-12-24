"use client";

import OwnerSkeleton from "./skeleton";
import Link from "next/link";
import { CalendarDays, Clock3, Store } from "lucide-react";
import { displayDate } from "@/lib/player";
import { useOwnerOverview } from "@/hooks/api/owner/overview";
import { LoadError } from "../../components/common";
import { useOwner } from "./owner-provider";
import { Heading, NewTurf } from "./shared";
import Metrics from "./metrics";
import Revenue from "./revenue";
import Breakdown from "./breakdown";
import Schedule from "./schedule";
import RecentBookings from "./recent-bookings";

export default function Overview() {
  const { today } = useOwner();
  const { data, isError, refetch } = useOwnerOverview();

  if (!data) return isError ? <LoadError retry={refetch} /> : <OwnerSkeleton />;

  return (
    <>
      <Heading
        title="Business overview"
        subtitle={displayDate(today) + " · Dhaka time"}
      >
        <Link className="dash-button secondary" href="/dashboard/owner/turfs">
          <Store size={17} />
          View all turfs
        </Link>
        <NewTurf />
      </Heading>
      <Metrics summary={data} />
      <section className="dash-box flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 text-sm">
        <h2>Turf status</h2>
        <span className="text-emerald-700">{data.active} active</span>
        <span className="text-amber-800">{data.pending} pending approval</span>
        <span>{data.inactive} inactive</span>
        <span className="text-red-700">{data.suspended} suspended</span>
      </section>
      <div className="owner-charts">
        <Revenue />
        <Breakdown />
      </div>
      <div className="owner-bottom">
        <section className="dash-box">
          <div className="dash-section-head">
            <h2>Today’s schedule</h2>
            <Link href="/dashboard/owner/turfs">
              <Clock3 size={16} />
              Manage slots
            </Link>
          </div>
          <Schedule />
        </section>
        <section className="dash-box">
          <div className="dash-section-head">
            <h2>Recent bookings</h2>
            <Link href="/dashboard/owner/bookings">
              <CalendarDays size={16} />
              View bookings
            </Link>
          </div>
          <RecentBookings />
        </section>
      </div>
    </>
  );
}
