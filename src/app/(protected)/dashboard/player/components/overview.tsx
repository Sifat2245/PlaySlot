"use client";

import PlayerSkeleton from "./skeleton";
import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Map,
  CalendarDays,
  RotateCcw,
} from "lucide-react";
import { useProfile } from "../../components/dashboard-shell";
import { usePlayerOverview } from "@/hooks/api/player/overview";
import { Badge, Venue, LoadError } from "../../components/common";
import SummaryCards from "../../components/summary-cards";
import BookingDialog from "../bookings/components/booking-dialog";
import NextGame from "./next-game";
import type { PlayerBooking } from "@/types/player";
import { displayDate, slotTime, money } from "@/lib/player";

export default function Overview() {
  const { profile } = useProfile();
  const { data, isError, refetch } = usePlayerOverview();
  const [selected, select] = useState<PlayerBooking | null>(null);

  if (!data)
    return isError ? <LoadError retry={refetch} /> : <PlayerSkeleton />;

  const { summary, items } = data;

  return (
    <>
      <div className="dash-heading">
        <h1>Welcome back, {profile.name.split(" ")[0]}</h1>
        <p>Here’s your match schedule and booking activity.</p>
      </div>
      <SummaryCards summary={summary} />
      <div className="overview-split">
        <NextGame game={summary.next} onView={select} />
        <section className="dash-box quick-actions">
          <h2>Quick actions</h2>
          {[
            { label: "Explore turfs", href: "/turfs", icon: Map },
            {
              label: "Book again",
              href: summary.lastPlayed?.slug
                ? "/turfs/" + summary.lastPlayed.slug + "#slots"
                : "/turfs",
              icon: RotateCcw,
            },
            {
              label: "View all bookings",
              href: "/dashboard/player/bookings",
              icon: CalendarDays,
            },
          ].map(({ label, href, icon: Icon }) => (
            <Link key={label} href={href}>
              <Icon size={20} />
              {label}
              <ChevronRight size={16} />
            </Link>
          ))}
        </section>
      </div>
      <section className="dash-box">
        <div className="dash-section-head">
          <h2>Recent bookings</h2>
          <Link href="/dashboard/player/bookings">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        {!items.length && (
          <p className="dash-empty">You haven’t booked a turf yet.</p>
        )}
        <table hidden={!items.length} className="dash-table recent">
          <thead>
            <tr>
              {["Turf name", "Date", "Time", "Amount", "Status", ""].map(
                (label) => (
                  <th key={label}>{label}</th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {items.map((b) => (
              <tr key={b.id}>
                <td>
                  <Venue b={b} />
                </td>
                <td>{displayDate(b.date)}</td>
                <td>{slotTime(b.start, b.duration)}</td>
                <td>{money(b.amount)}</td>
                <td>
                  <Badge value={b.status} />
                </td>
                <td>
                  <button
                    className="dash-icon"
                    aria-label={"View booking " + b.id}
                    onClick={() => select(b)}
                  >
                    <ChevronRight size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {selected && (
        <BookingDialog booking={selected} close={() => select(null)} />
      )}
    </>
  );
}
