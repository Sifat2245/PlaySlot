"use client";

import Link from "next/link";
import { CalendarDays, Clock3, Store } from "lucide-react";
import { displayDate } from "@/lib/player";
import { useOwner } from "./owner-provider";
import { Heading, NewTurf } from "./shared";
import Metrics from "./metrics";
import Revenue from "./revenue";
import Breakdown from "./breakdown";
import Schedule from "./schedule";
import Requests from "./requests";

export default function Overview() {
  const { today } = useOwner();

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
      <Metrics />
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
            <h2>Recent requests</h2>
            <Link href="/dashboard/owner/bookings">
              <CalendarDays size={16} />
              View bookings
            </Link>
          </div>
          <Requests />
        </section>
      </div>
    </>
  );
}
